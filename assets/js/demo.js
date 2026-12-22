// Runs explicit-image-classifier on images the visitor picks, in this tab.
// Preprocessing, scoring and the strictness mapping are copied from the
// extension (src/offscreen/classifiers in nsfw-filter) so a verdict here is the
// verdict the extension would give. Change them there first, then here.

const root = document.getElementById("demo");
const fileInput = document.getElementById("demo-file");
const drop = root.querySelector(".demo-drop");
const strict = document.getElementById("demo-strict");
const strictOut = document.getElementById("demo-strict-out");
const statusEl = document.getElementById("demo-status");
const progress = document.getElementById("demo-progress");
const list = document.getElementById("demo-list");
const clearBtn = document.getElementById("demo-clear");
const itemTpl = document.getElementById("demo-item");

const INPUT_SIZE = 384;
// fromPixels reads an <img> at its layout size, so draw it to a canvas at its
// natural size first, capped so a huge photo can't exhaust GPU memory.
const MAX_SOURCE_SIDE = 2048;
// How long a waiting image gives the GPU to finish compiling before the CPU
// takes it. The GPU keeps compiling and takes over when it's ready.
const GPU_GRACE = 1500;
// A GPU that compiles nothing new, or doesn't return a score, for this long is
// treated as hung.
const GPU_STALL = 30000;
const STRICTNESS_ANCHORS = [[1, 4], [55, -3.704980492591858], [100, -8]];

const threshold = (value) => {
  const v = Math.min(100, Math.max(1, value));
  for (let i = 1; i < STRICTNESS_ANCHORS.length; i++) {
    const [x0, y0] = STRICTNESS_ANCHORS[i - 1];
    const [x1, y1] = STRICTNESS_ANCHORS[i];
    if (v <= x1) return y0 + ((v - x0) / (x1 - x0)) * (y1 - y0);
  }
  return STRICTNESS_ANCHORS[STRICTNESS_ANCHORS.length - 1][1];
};

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const withTimeout = (promise, ms) => Promise.race([
  promise,
  wait(ms).then(() => { throw new Error("timed out"); }),
]);

const setStatus = (text) => { statusEl.textContent = text; };

const setProgress = (fraction) => {
  progress.hidden = fraction === null;
  if (fraction !== null) progress.firstElementChild.style.width = `${Math.round(fraction * 100)}%`;
};

// log(P(explicit) / P(safe)), as a scalar tensor the caller disposes.
const logOdds = (tf, model, canvas) => tf.tidy(() => {
  const pixels = tf.browser.fromPixels(canvas);
  // halfPixelCenters matches torch's align_corners=False, which the
  // thresholds were measured with.
  const resized = tf.image.resizeBilinear(pixels, [INPUT_SIZE, INPUT_SIZE], false, true);
  const x = resized.toFloat().div(255).sub(0.5).div(0.5).expandDims(0);
  const pair = model.predict(x).reshape([2]);
  return pair.slice([0], [1]).sub(pair.slice([1], [1])).reshape([]);
});

const blank = document.createElement("canvas");
blank.width = blank.height = INPUT_SIZE;

// Downloaded once and handed to both backends, so a fallback never downloads
// the weights again.
const downloadModel = async () => {
  const url = new URL(root.dataset.model, document.baseURI);
  const get = async (u) => {
    const res = await fetch(u);
    if (!res.ok) throw new Error(`${res.status} for ${u}`);
    return res;
  };
  const { weightsManifest, modelTopology, format, generatedBy, convertedBy, signature, userDefinedMetadata } =
    await (await get(url)).json();
  const weightSpecs = weightsManifest.flatMap((group) => group.weights);
  const bytesPer = { float16: 2, uint16: 2, uint8: 1, bool: 1 };
  const total = weightSpecs.reduce((sum, w) =>
    sum + w.shape.reduce((n, d) => n * d, 1) * (bytesPer[w.quantization?.dtype ?? w.dtype] ?? 4), 0);
  const mb = (bytes) => Math.round(bytes / 1e6);
  let done = 0;
  const shards = await Promise.all(weightsManifest.flatMap((group) => group.paths).map(async (path) => {
    const reader = (await get(new URL(path, url))).body.getReader();
    const chunks = [];
    for (let r = await reader.read(); !r.done; r = await reader.read()) {
      chunks.push(r.value);
      done += r.value.length;
      setProgress(Math.min(1, done / total) * 0.8);
      setStatus(`Downloading the model: ${mb(Math.min(done, total))} of ${mb(total)} MB`);
    }
    return chunks;
  }));
  const weightData = await new Blob(shards.flat()).arrayBuffer();
  return { modelTopology, format, generatedBy, convertedBy, signature, userDefinedMetadata, weightSpecs, weightData };
};

// tfjs has one active backend for the whole page, and starting one is async.
// Everything that creates or runs tensors goes through here, so the GPU and the
// CPU can't end up on each other's backend.
let lock = Promise.resolve();
const onBackend = (tf, name, fn) => {
  const result = lock.then(async () => {
    if (!(await tf.setBackend(name))) throw new Error(`${name} isn't available`);
    return fn();
  });
  lock = result.catch(() => {});
  return result;
};

const loadOn = (tf, name, artifacts) =>
  onBackend(tf, name, () => tf.loadGraphModel({ load: async () => artifacts }));

// Left alone, tfjs compiles the model's ~70 shaders one at a time and blocks
// the page on each: 4 s on an M5 Pro the first time, longer on older GPUs.
// Compile-only mode submits them all, and the browser compiles in parallel.
const compileShaders = async (tf, gpu, model) => {
  const ext = gpu.gpgpu.parallelCompilationExtension;
  if (!ext) {
    setStatus("Compiling for your GPU. The page may freeze for a few seconds.");
    await wait(50);
    return;
  }
  await onBackend(tf, "webgl", () => {
    tf.env().set("ENGINE_COMPILE_ONLY", true);
    try { logOdds(tf, model, blank).dispose(); } finally { tf.env().set("ENGINE_COMPILE_ONLY", false); }
  });
  const { gl } = gpu.gpgpu;
  const programs = Object.values(gpu.binaryCache).map((b) => b.webGLProgram);
  let seen = -1;
  let since = performance.now();
  for (;;) {
    const ready = programs.filter((prog) => gl.getProgramParameter(prog, ext.COMPLETION_STATUS_KHR)).length;
    if (ready > seen) { seen = ready; since = performance.now(); }
    setProgress(0.8 + 0.2 * (ready / programs.length));
    if (!engine.cpu) setStatus(`Compiling for your GPU: ${ready} of ${programs.length}`);
    if (ready === programs.length) break;
    if (performance.now() - since > GPU_STALL) throw new Error("shader compile stalled");
    await wait(50);
  }
  gpu.checkCompileCompletion();
  gpu.getUniformLocations();
};

const dropGpu = (tf, model) => {
  model?.dispose();
  const gl = tf.engine().registry.webgl?.gpgpu?.gl;
  tf.engine().removeBackend("webgl");
  gl?.getExtension("WEBGL_lose_context")?.loseContext();
};

// The blank run is the real test: a GPU can pass a small probe and then hang
// or return garbage on the whole model.
const startGpu = async (tf, artifacts) => {
  let model = null;
  try {
    model = await loadOn(tf, "webgl", artifacts);
    await compileShaders(tf, tf.engine().registry.webgl, model);
    const z = await onBackend(tf, "webgl", () => logOdds(tf, model, blank));
    const [value] = await withTimeout(z.data(), GPU_STALL);
    z.dispose();
    if (!Number.isFinite(value)) throw new Error(`the test image scored ${value}`);
    return { name: "webgl", model };
  } catch (err) {
    console.warn("demo: webgl failed", err);
    await onBackend(tf, "wasm", () => dropGpu(tf, model)).catch(() => {});
    throw err;
  }
};

const engine = { tf: null, artifacts: null, gpu: null, gpuState: "idle", cpu: null };

let loading = null;
const load = () => loading ??= (async () => {
  setStatus("Downloading the model");
  setProgress(0);
  const [tf, artifacts] = await Promise.all([import(root.dataset.tf), downloadModel()]);
  tf.setWasmPaths(root.dataset.wasm);
  Object.assign(engine, { tf, artifacts, gpuState: "starting" });
  engine.gpu = startGpu(tf, artifacts);
  engine.gpu.then(() => { engine.gpuState = "ready"; }, () => { engine.gpuState = "failed"; })
    .finally(() => {
      setProgress(null);
      if (engine.gpuState === "ready" && !waiting) setStatus(`Ready. The model runs on ${backendName("webgl")}.`);
    });
})().catch((err) => {
  // Let the next image retry: a failed download is usually the network.
  loading = null;
  setProgress(null);
  throw err;
});

const cpu = () => engine.cpu ??= loadOn(engine.tf, "wasm", engine.artifacts).then((model) => ({ name: "wasm", model }));

const pickBackend = async () => {
  if (engine.gpuState === "starting") await Promise.race([engine.gpu.catch(() => {}), wait(GPU_GRACE)]);
  if (engine.gpuState !== "ready") return cpu();
  if (engine.cpu) {
    const old = engine.cpu;
    engine.cpu = null;
    old.then(({ model }) => model.dispose(), () => {});
  }
  return engine.gpu;
};

const score = async (canvas) => {
  const { tf } = engine;
  const { name, model } = await pickBackend();
  const t0 = performance.now();
  try {
    const zt = await onBackend(tf, name, () => logOdds(tf, model, canvas));
    const [z] = await withTimeout(zt.data(), GPU_STALL);
    zt.dispose();
    if (!Number.isFinite(z)) throw new Error(`scored ${z}`);
    return { z, name, ms: Math.round(performance.now() - t0) };
  } catch (err) {
    if (name !== "webgl") throw err;
    // The GPU reset or hung after it had been working.
    console.warn("demo: webgl failed", err);
    engine.gpuState = "failed";
    await onBackend(tf, "wasm", () => dropGpu(tf, model));
    return score(canvas);
  }
};

const backendName = (b) => (b === "webgl" ? "your GPU (WebGL)" : "your CPU (WebAssembly)");

// sigmoid(z - t0): 0.5 at the default threshold, the score the npm package and
// the Hugging Face files report. Not a probability.
const formatScore = (z) => {
  const s = 1 / (1 + Math.exp(-(z - STRICTNESS_ANCHORS[1][1])));
  if (s < 0.001) return "under 0.001";
  if (s > 0.999) return "over 0.999";
  return s.toFixed(3);
};

const render = (li) => {
  if (li.dataset.z === undefined) return;
  const z = Number(li.dataset.z);
  const blocked = z >= threshold(Number(strict.value));
  const shown = li.dataset.shown === "1";
  li.classList.remove("is-checking");
  li.classList.toggle("is-blocked", blocked);
  li.classList.toggle("is-safe", !blocked);
  li.classList.toggle("is-shown", blocked && shown);
  li.querySelector(".demo-verdict").textContent = blocked ? "Blocked" : "Allowed";
  const reveal = li.querySelector(".demo-reveal");
  reveal.hidden = !blocked;
  reveal.querySelector(".lbl").textContent = shown ? "Blur again" : "Show image";
};

const renderAll = () => list.querySelectorAll(".demo-item").forEach(render);

const updateStrictLabel = () => {
  const v = Number(strict.value);
  const t = threshold(v).toFixed(1).replace("-", "−");
  strictOut.textContent = v === 55 ? "55, the default" : `${v}`;
  strict.setAttribute("aria-valuetext", `${v}, blocks at z ${t} and above`);
};

let queue = Promise.resolve();
let waiting = 0;
const canvas = document.createElement("canvas");

const fail = (li, verdict, detail) => {
  li.classList.replace("is-checking", "is-error");
  li.querySelector(".demo-verdict").textContent = verdict;
  li.querySelector(".demo-detail").textContent = detail;
};

const check = async (li) => {
  const img = li.querySelector("img");
  try {
    await img.decode();
  } catch {
    fail(li, "Can't open", "This browser can't read that file as an image.");
    return;
  }
  try {
    await load();
  } catch (err) {
    console.warn("demo: download failed", err);
    fail(li, "Not checked", "The model didn't download.");
    setStatus("The model didn't download. Check your connection, then pick the image again.");
    return;
  }
  const scale = Math.min(1, MAX_SOURCE_SIDE / Math.max(img.naturalWidth, img.naturalHeight, 1));
  canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
  const ctx = canvas.getContext("2d");
  // fromPixels drops alpha, which would score transparent pixels as black.
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  let result;
  try {
    result = await score(canvas);
  } catch (err) {
    console.warn("demo: wasm failed", err);
    fail(li, "Not checked", "The model couldn't run.");
    setStatus("The model can't run in this browser. Try a recent Chrome, Edge, Firefox or Safari.");
    return;
  }
  const { z, name, ms } = result;
  li.dataset.z = String(z);
  li.querySelector(".demo-prob").textContent = `Explicit score ${formatScore(z)}`;
  li.querySelector(".demo-detail").textContent = `z ${z.toFixed(2).replace("-", "−")} · ${ms} ms`;
  render(li);
  setStatus(`Checked on ${backendName(name)}. Nothing was uploaded.`);
};

const addItem = (src, alt) => {
  const li = itemTpl.content.firstElementChild.cloneNode(true);
  const img = li.querySelector("img");
  img.src = src;
  img.alt = alt;
  li.querySelector(".demo-reveal").addEventListener("click", () => {
    li.dataset.shown = li.dataset.shown === "1" ? "0" : "1";
    render(li);
  });
  list.prepend(li);
  waiting++;
  // One bad image must not stop the ones queued behind it.
  queue = queue.then(() => check(li)).catch((err) => {
    console.warn("demo: check failed", err);
    fail(li, "Not checked", "Something went wrong with this image.");
  }).finally(() => { waiting--; });
  clearBtn.hidden = false;
};

const add = (files) => {
  for (const file of files) {
    if (file.type.startsWith("image/") || file.type === "") {
      addItem(URL.createObjectURL(file), file.name || "Pasted image");
    }
  }
};

document.querySelectorAll("[data-demo-sample]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const img = btn.querySelector("img");
    addItem(img.src, img.alt);
  });
});

fileInput.addEventListener("change", () => { add(fileInput.files); fileInput.value = ""; });
strict.addEventListener("input", () => { updateStrictLabel(); renderAll(); });
clearBtn.addEventListener("click", () => {
  list.querySelectorAll("img").forEach((img) => URL.revokeObjectURL(img.src));
  list.replaceChildren();
  clearBtn.hidden = true;
});

for (const type of ["dragenter", "dragover"]) {
  drop.addEventListener(type, (e) => { e.preventDefault(); drop.classList.add("is-over"); });
}
for (const type of ["dragleave", "drop"]) {
  drop.addEventListener(type, () => drop.classList.remove("is-over"));
}
drop.addEventListener("drop", (e) => { e.preventDefault(); add(e.dataTransfer.files); });
document.addEventListener("paste", (e) => {
  const files = [...(e.clipboardData?.files ?? [])];
  if (files.length) { e.preventDefault(); add(files); }
});

// Start the 11 MB download as soon as someone shows intent. The Space sets
// data-preload, because people open it to run the model.
const warm = () => { load().catch((err) => {
  console.warn("demo: download failed", err);
  setStatus("The model didn't download. Pick an image to try again.");
}); };
drop.addEventListener("pointerenter", warm, { once: true });
fileInput.addEventListener("focus", warm, { once: true });
if ("preload" in root.dataset && !navigator.connection?.saveData) warm();

updateStrictLabel();
