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
const WARMUP_TIMEOUT = 8000;
const STRICTNESS_ANCHORS = [[1, 4], [55, -3], [100, -8]];

const threshold = (value) => {
  const v = Math.min(100, Math.max(1, value));
  for (let i = 1; i < STRICTNESS_ANCHORS.length; i++) {
    const [x0, y0] = STRICTNESS_ANCHORS[i - 1];
    const [x1, y1] = STRICTNESS_ANCHORS[i];
    if (v <= x1) return y0 + ((v - x0) / (x1 - x0)) * (y1 - y0);
  }
  return STRICTNESS_ANCHORS[STRICTNESS_ANCHORS.length - 1][1];
};

const withTimeout = (promise, ms) => Promise.race([
  promise,
  new Promise((_, reject) => setTimeout(() => reject(new Error("timed out")), ms)),
]);

const setStatus = (text) => { statusEl.textContent = text; };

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

let engine = null;

// WebGL first; if the full graph can't run there, single-threaded WASM, the
// same fallback the extension makes. The warm-up run is the real test: a GPU
// can pass a small probe and then hang on the model.
const boot = () => engine ??= (async () => {
  setStatus("Loading TensorFlow.js…");
  const tf = await import(root.dataset.tf);
  tf.setWasmPaths(root.dataset.wasm);
  progress.hidden = false;
  const bar = progress.firstElementChild;
  const blank = document.createElement("canvas");
  blank.width = blank.height = INPUT_SIZE;

  for (const backend of ["webgl", "wasm"]) {
    let model = null;
    try {
      if (!(await tf.setBackend(backend))) continue;
      await tf.ready();
      model = await tf.loadGraphModel(root.dataset.model, {
        onProgress: (f) => {
          bar.style.width = `${Math.round(f * 100)}%`;
          setStatus(`Downloading the model: ${Math.round(f * 11)} of 11 MB`);
        },
      });
      setStatus("Starting the model…");
      const z = logOdds(tf, model, blank);
      try { await withTimeout(z.data(), WARMUP_TIMEOUT); } finally { z.dispose(); }
      progress.hidden = true;
      return { tf, model, backend };
    } catch (err) {
      console.warn(`demo: ${backend} failed`, err);
      model?.dispose();
    }
  }
  progress.hidden = true;
  throw new Error("no backend could run the model");
})();

const backendName = (b) => (b === "webgl" ? "your GPU (WebGL)" : "your CPU (WebAssembly)");

const formatProb = (z) => {
  const p = 1 / (1 + Math.exp(-z));
  if (p < 0.001) return "under 0.1%";
  if (p > 0.999) return "over 99.9%";
  return `${(p * 100).toFixed(p < 0.1 || p > 0.9 ? 1 : 0)}%`;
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
  strict.setAttribute("aria-valuetext", `${v}, blocks at log-odds ${t} and above`);
};

let queue = Promise.resolve();
const canvas = document.createElement("canvas");

const check = async (file, li) => {
  const img = li.querySelector("img");
  try {
    await img.decode();
  } catch {
    li.classList.replace("is-checking", "is-error");
    li.querySelector(".demo-verdict").textContent = "Can't open";
    li.querySelector(".demo-detail").textContent = "This browser can't read that file as an image.";
    return;
  }
  let eng;
  try {
    eng = await boot();
  } catch {
    // Stays rejected: retrying would download the 11 MB model again for every
    // queued image, and a browser that can't run it now won't on the next try.
    li.classList.replace("is-checking", "is-error");
    li.querySelector(".demo-verdict").textContent = "Not checked";
    setStatus("The model couldn't start in this browser. Try a recent Chrome, Edge, Firefox or Safari.");
    return;
  }
  const { tf, model, backend } = eng;
  const scale = Math.min(1, MAX_SOURCE_SIDE / Math.max(img.naturalWidth, img.naturalHeight, 1));
  canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
  const ctx = canvas.getContext("2d", { willReadFrequently: false });
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  const t0 = performance.now();
  const zt = logOdds(tf, model, canvas);
  let z;
  try { [z] = await zt.data(); } finally { zt.dispose(); }
  const ms = Math.round(performance.now() - t0);

  li.dataset.z = String(z);
  li.querySelector(".demo-prob").textContent = `Explicit probability ${formatProb(z)}`;
  li.querySelector(".demo-detail").textContent = `log-odds ${z.toFixed(2).replace("-", "−")} · ${ms} ms`;
  render(li);
  setStatus(`Checked on ${backendName(backend)}. Nothing was uploaded.`);
};

const add = (files) => {
  const images = [...files].filter((f) => f.type.startsWith("image/") || f.type === "");
  if (!images.length) return;
  for (const file of images) {
    const li = itemTpl.content.firstElementChild.cloneNode(true);
    const img = li.querySelector("img");
    img.src = URL.createObjectURL(file);
    img.alt = file.name || "Pasted image";
    li.querySelector(".demo-reveal").addEventListener("click", () => {
      li.dataset.shown = li.dataset.shown === "1" ? "0" : "1";
      render(li);
    });
    list.prepend(li);
    queue = queue.then(() => check(file, li));
  }
  clearBtn.hidden = false;
};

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

// Start the 11 MB download as soon as someone shows intent, not on page load.
const warm = () => { boot().catch(() => {}); };
drop.addEventListener("pointerenter", warm, { once: true });
fileInput.addEventListener("focus", warm, { once: true });

updateStrictLabel();
