---
title: "Use the model in a Chrome extension"
seoTitle: "Run an NSFW image classifier in a Chrome extension (Manifest V3)"
breadcrumb: "Chrome extension"
subtitle: "Classify page images in a Manifest V3 extension. The weights ship inside the extension, and images never leave the device."
description: "A complete Manifest V3 Chrome extension that runs explicit-image-classifier with @nsfwfilter/classifier in an offscreen document, on WebGL with a WASM fallback. No remote requests."
type: "page"
toc: true
---

The [browser guide](/docs/node-browser/) runs in a web page. A Manifest V3 extension needs three changes, and without them the model fails quietly:

- The default extension CSP blocks WebAssembly. TensorFlow.js then falls back to plain JavaScript, about 8 times slower than WASM, and only logs a warning.
- `@tensorflow/tfjs` has no WASM backend. You add `@tensorflow/tfjs-backend-wasm` and ship its `.wasm` files.
- The service worker has no DOM, so the model runs in an offscreen document. There, `img.decode()` never settles. Use `onload`.

This page is a complete extension that handles all three. It hides every image until the model says it's not explicit. We ran it in Chrome 150 on software WebGL and on WASM, and every code block here is copied from that build.

## How it fits together

- The **content script** finds images on the page and sends their URLs to the service worker.
- The **service worker** opens an offscreen document and passes each URL on.
- The **offscreen document** loads the model from the extension package, loads the image and returns the verdict.

The model can't run in the content script because a page's canvas won't give up pixels from other sites. It can't run in the service worker because there's no DOM or WebGL there. NSFW Filter, our own extension, uses the same layout.

## Set up the project

```bash
npm install @nsfwfilter/classifier @tensorflow/tfjs @tensorflow/tfjs-backend-wasm esbuild
```

Keep the extension files in `extension/` and the offscreen source in `src/`:

```text
extension/
  manifest.json
  hide.css
  content.js
  background.js
  offscreen.html
src/
  offscreen.js
build.sh
```

The build adds `offscreen.js`, `nsfw-model/` and `wasm/` to `extension/`. Load `extension/` as an unpacked extension.

A company that ships the weights needs a [commercial license](/licensing/).

## Write the manifest

`extension/manifest.json`:

```json
{
  "manifest_version": 3,
  "name": "Explicit image blocker",
  "version": "1.0.0",
  "permissions": ["offscreen"],
  "host_permissions": ["<all_urls>"],
  "background": { "service_worker": "background.js" },
  "content_scripts": [
    {
      "matches": ["<all_urls>"],
      "css": ["hide.css"],
      "js": ["content.js"]
    }
  ],
  "content_security_policy": {
    "extension_pages": "script-src 'self' 'wasm-unsafe-eval'; object-src 'self'"
  }
}
```

- `'wasm-unsafe-eval'` lets the WASM backend compile. It's the only CSP change, and the Chrome Web Store allows it.
- `offscreen` lets the service worker open the offscreen document.
- `host_permissions` lets the offscreen document read pixels from any site. Without host access to an image's site, Chrome blocks the image by CORS.

## Hide images until they're checked

`extension/hide.css` hides every image that hasn't been marked safe. Chrome injects it before the page renders, so nothing shows while the model works:

```css
img:not([data-nsfw="safe"]) {
  visibility: hidden !important;
}
```

`extension/content.js` asks for a verdict on each image once it loads. If the image's source changes, it hides the image again and asks for a new one:

```js
const checked = new WeakMap() // image -> the URL its verdict is for

// The page's blob: URLs don't open in the offscreen document, so send the bytes.
async function portable (url) {
  if (!url.startsWith('blob:')) return url
  const blob = await (await fetch(url)).blob()
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(blob)
  })
}

function reset (img) {
  checked.delete(img)
  delete img.dataset.nsfw
  delete img.dataset.nsfwZ
}

async function check (img) {
  const url = img.currentSrc || img.src
  if (!url || checked.get(img) === url) return
  reset(img)
  checked.set(img, url)
  const r = await portable(url)
    .then((url) => chrome.runtime.sendMessage({ type: 'classify', url }))
    .catch(() => null)
  if (checked.get(img) !== url) return // the image changed while we waited
  // Anything but a clear "not explicit" stays hidden, errors included.
  img.dataset.nsfw = r?.explicit === false ? 'safe' : 'blocked'
  img.dataset.nsfwZ = r?.z
}

const checkLoaded = (img) => { if (img.complete) check(img) }

// load doesn't bubble, so listen in the capture phase. It also covers a late or changed src.
document.addEventListener('load', (e) => {
  if (e.target instanceof HTMLImageElement) check(e.target)
}, true)

new MutationObserver((records) => {
  for (const { type, target, addedNodes } of records) {
    if (type === 'attributes') {
      // A new source: hide the image again until its load event brings a new verdict.
      const img = target instanceof HTMLImageElement ? target : target.parentElement?.querySelector('img')
      if (img) reset(img)
      continue
    }
    for (const node of addedNodes) {
      if (node instanceof HTMLImageElement) checkLoaded(node)
      else if (node.querySelectorAll) node.querySelectorAll('img').forEach(checkLoaded)
    }
  }
}).observe(document, { childList: true, subtree: true, attributes: true, attributeFilter: ['src', 'srcset'] })

for (const img of document.images) checkLoaded(img)
```

An error, or a reply without a verdict, leaves the image hidden. For a school filter, failing closed is usually what you want. `data-nsfw-z` keeps the score on the element, so you can read it in DevTools while you tune.

To blur blocked images instead of hiding them, add this to the end of `hide.css`. Images still waiting for a verdict stay hidden:

```css
img[data-nsfw="blocked"] {
  visibility: visible !important;
  filter: blur(30px) !important;
}
```

## Route requests in the service worker

`extension/background.js` opens the offscreen document on the first request and forwards each URL to it:

```js
let creating

async function ensureOffscreen () {
  if (await chrome.offscreen.hasDocument()) return
  creating ??= chrome.offscreen.createDocument({
    url: 'offscreen.html',
    reasons: ['DOM_SCRAPING'],
    justification: 'Classify images on the page'
  }).finally(() => { creating = null })
  await creating
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type !== 'classify') return
  ensureOffscreen()
    .then(() => chrome.runtime.sendMessage({ type: 'offscreen-classify', url: msg.url }))
    .then(sendResponse, (e) => sendResponse({ error: String(e) }))
  return true
})
```

The offscreen document stays open when the service worker sleeps, so the model loads once. `hasDocument()` catches a document that an earlier service worker opened.

## Run the model in the offscreen document

`extension/offscreen.html`:

```html
<!doctype html>
<script src="offscreen.js"></script>
```

`src/offscreen.js`:

```js
import * as tf from '@tensorflow/tfjs'
import { setWasmPaths } from '@tensorflow/tfjs-backend-wasm'
import { load } from '@nsfwfilter/classifier'

// The threaded WASM build starts workers from blob: URLs, which the extension CSP blocks.
tf.env().set('WASM_HAS_MULTITHREAD_SUPPORT', false)
setWasmPaths(chrome.runtime.getURL('wasm/'))

async function start () {
  for (const backend of ['webgl', 'wasm']) {
    try {
      if (!(await tf.setBackend(backend))) continue
      const model = await load(chrome.runtime.getURL('nsfw-model/model.json'))
      // A warm-up run on a blank canvas: a GPU that can't run the model fails here, not on a page image.
      await model.score(document.createElement('canvas'))
      console.log('classifier ready on', backend)
      return model
    } catch (e) {
      console.warn(backend, 'failed:', e)
    }
  }
  // Otherwise tfjs quietly drops to its plain-JS backend, about 8 s per image.
  throw new Error('Neither WebGL nor WASM is available')
}

const ready = start()
let queue = Promise.resolve()

function loadImage (url) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.crossOrigin = 'anonymous' // a CORS load, which host_permissions let through for any site
    img.onload = () => resolve(img) // img.decode() never settles in an offscreen document
    img.onerror = () => reject(new Error(`Can't load ${url}`))
    img.src = url
  })
}

async function classify (url) {
  const [img, model] = await Promise.all([loadImage(url), ready])
  // Images load in parallel, but the model runs one at a time, so a page with hundreds of images
  // queues its work instead of holding hundreds of inputs in GPU memory.
  const result = queue.then(() => model.score(img))
  queue = result.catch(() => {})
  return result
}

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type !== 'offscreen-classify') return
  classify(msg.url).then(sendResponse, (e) => sendResponse({ error: String(e) }))
  return true
})
```

- **WebGL first, then WASM.** The warm-up run is the real test. Some GPUs start WebGL and then fail on the model, so a backend only counts once it has scored an image.
- **No silent fallback.** If both backends fail, every request gets an error and images stay hidden, instead of running at plain-JS speed.
- **Single-threaded WASM.** The threaded build fails under the extension CSP.
- **Local files only.** `chrome.runtime.getURL()` points at the model and `.wasm` files inside the package, so the extension makes no request outside itself.
- **One prediction at a time.** Images still load in parallel while the model works.

## Build it

`build.sh` bundles the offscreen script and copies the model and WASM files into the extension:

```bash
npx esbuild src/offscreen.js --bundle --minify --outfile=extension/offscreen.js
rm -rf extension/nsfw-model extension/wasm
cp -r node_modules/@nsfwfilter/classifier/model extension/nsfw-model
mkdir extension/wasm
cp node_modules/@tensorflow/tfjs-backend-wasm/dist/tfjs-backend-wasm{,-simd}.wasm extension/wasm/
```

Use `@nsfwfilter/classifier` 0.2.0 or later. 0.1.0 also needs `'--external:node:*'` on the esbuild call. With SIMD, Chrome loads `tfjs-backend-wasm-simd.wasm`. Without it, `tfjs-backend-wasm.wasm`. The threaded build isn't needed.

Run `bash build.sh`, then load `extension/` from `chrome://extensions` with Developer mode on.

## Read the result

`model.score()` returns `{ explicit, z, threshold }`. `z` is the model's raw score, and higher means more likely explicit. `explicit` is `z >= threshold`, and the default threshold is -3.70 (exactly -3.704980492591858).

On a safe image, a screenshot of our extension's popup, this extension returned `z` = -10.116862297058105 on WebGL and -10.116870880126953 on WASM. Both are far below -3.70, so the image was shown.

To block more, lower the threshold where the model loads:

```js
const model = await load(chrome.runtime.getURL('nsfw-model/model.json'), { threshold: -5 })
```

[Choose a threshold](/docs/threshold/) shows what each threshold blocks on our test set.

## Check it works

Open `chrome://extensions`, find the extension and click **offscreen.html** under **Inspect views**. The offscreen document opens on the first page with images. Its console logs `classifier ready on webgl`, or `classifier ready on wasm` on a machine without WebGL.

If it logs `violates the following Content Security policy directive` and every image stays hidden, the manifest is missing `'wasm-unsafe-eval'`.

The **Network** tab of the offscreen console should list only `chrome-extension://` files and the images themselves.

## Plan for speed

Each image is a full 384 x 384 pass through the model, on one thread for WASM. From 0.2.0 the package runs attention one head at a time on WASM, which made our own extension about 3 times faster there. In Chrome on an Apple M5 Pro, an image took 21 to 75 ms on WebGL and 440 to 720 ms on WASM. With the CPU slowed down 4 times, WASM took about 2.2 seconds. We haven't measured on a Chromebook. Time it on the slowest one you support, and check that it logs `classifier ready on webgl`.

Predictions run in the order images finish loading, so on a long page the last images wait their turn. If that matters, send images as they near the viewport.

## Limits

- The request for the image is a CORS request without cookies, so images that need the site's login may not load. They stay hidden.
- The content script checks `<img>` elements. It doesn't check CSS backgrounds, video or images inside a shadow root, so those stay visible.
- It runs in the top frame only. Add `"all_frames": true` to the content script to cover iframes.
- The model sees the whole image shrunk to 384 x 384. A small explicit area in a large image can be missed.

## Next steps

- [Choose a threshold](/docs/threshold/) for your content.
- [Use it in Node and browsers](/docs/node-browser/) for web pages and servers.
