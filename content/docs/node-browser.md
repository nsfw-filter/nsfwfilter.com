---
title: "Use the model in Node and browsers"
seoTitle: "Run an NSFW image classifier in Node.js and the browser"
breadcrumb: "Node and browser"
subtitle: "Classify images with the npm package, ONNX Runtime or Transformers.js. The weights ship with your app, and images stay on the device."
description: "Run explicit-image-classifier in a browser tab and in Node.js with @nsfwfilter/classifier, onnxruntime-node or Transformers.js. No third-party requests, no server."
type: "page"
toc: true
---

There are three ways in:

- **`@nsfwfilter/classifier`** is our npm package, built on TensorFlow.js. It bundles the v6 weights and resizes images the way the model was trained. Use it in the browser.
- **ONNX Runtime with `preprocess.mjs`** is the fast path in Node. Use it on a server.
- **Transformers.js** is Hugging Face's runtime. Use it in the browser if your app already runs other transformers models.

## Install the package

```bash
npm install @nsfwfilter/classifier @tensorflow/tfjs
```

`@tensorflow/tfjs` is a peer dependency, so you pick the version and backend. The package imports only `@tensorflow/tfjs`.

The package is free for personal projects, research and nonprofits under PolyForm Noncommercial 1.0.0. A company needs a [commercial license](/licensing/). It covers the same v6 weights the package ships. There's no key and no separate download: the license is a contract, and the files don't check for it.

## Run it in a browser

In a Chrome extension, follow [Use it in a Chrome extension](/docs/chrome-extension/) instead. Manifest V3's CSP blocks the WASM backend unless you allow it, and the model has to run in an offscreen document.

Copy the package's `model/` folder into your static files:

```bash
cp -r node_modules/@nsfwfilter/classifier/model public/nsfw-model
```

Then pass the URL of `model.json`:

```js
import * as tf from '@tensorflow/tfjs'
import { load } from '@nsfwfilter/classifier'

await tf.ready()
const model = await load('/nsfw-model/model.json')

const img = document.querySelector('img')
await img.decode()
const { explicit } = await model.score(img)
if (explicit) img.style.filter = 'blur(24px)'
```

For a safe screenshot, `score()` returned `{ explicit: false, z: -10.116862297058105, threshold: -3.704980492591858 }` in headless Chrome on WebGL.

`z` is the model's raw score. Higher means more likely explicit. `explicit` is `z >= threshold`.

The package never fetches weights from a URL you didn't give it. Serve the folder from your own origin, and the page makes no third-party request.

`score()` takes an `<img>`, canvas, video, `ImageData`, `ImageBitmap`, a 3D tensor or `{ data, width, height }`. For an `<img>`, it reads the natural size, and shrinks anything over 2048 px on its long side first. Wait for the image to load before you score it.

The package's Node-only code imports `node:fs/promises` and `node:url` at runtime. webpack skips them. With esbuild, add `'--external:node:*'` to your browser build. Keep the quotes, or zsh tries to expand the `*`.

## Get labels

`classify()` returns the shape of a transformers pipeline:

```js
await model.classify(img)
// [{ label: 'not_explicit', score: 0.99... }, { label: 'explicit', score: 0.00... }]
```

`score` is `sigmoid(z - threshold)`. The top label blocks exactly what `score().explicit` blocks. It isn't a calibrated probability.

## Set a threshold

The default is -3.70 (exactly -3.704980492591858). Lower blocks more:

```js
const strict = await load('/nsfw-model/model.json', { threshold: -5 })
await model.score(img, { threshold: 0 }) // for one call
```

[Choose a threshold](/docs/threshold/) shows what each threshold blocks on our test set.

## Run it in Node

On a server, use the ONNX file with `onnxruntime-node`, and prepare images with `preprocess.mjs` from the model repo. It resizes them the way v6 was trained:

```bash
hf download nsfw-filter/explicit-image-classifier onnx/model.onnx preprocess.mjs --revision v6 --local-dir v6
npm install onnxruntime-node sharp
```

```js
import * as ort from 'onnxruntime-node'
import sharp from 'sharp'
import { fromSharp, SIZE } from './v6/preprocess.mjs'

const session = await ort.InferenceSession.create('./v6/onnx/model.onnx')

const pixels = await fromSharp(sharp, 'photo.jpg') // a file path or a Buffer
const { logits } = await session.run({ pixel_values: new ort.Tensor('float32', pixels, [1, 3, SIZE, SIZE]) })
const [notExplicit, explicit] = logits.data
if (explicit >= notExplicit) console.log('blocked')
```

`hf` comes with the `huggingface_hub` Python package. You can also download the two files from the [model page](https://huggingface.co/nsfw-filter/explicit-image-classifier/tree/v6).

The logits have the default threshold built in. To use another threshold, get `z` back first:

```js
const z = explicit - notExplicit - 3.704980492591858
if (z >= -5) console.log('blocked at -5')
```

### Use the npm package in Node

The npm package runs in Node too, but TensorFlow.js's default Node backend is slow: expect seconds per image. In Node, `load()` with no URL reads the bundled weights from disk. Pass the image as RGBA pixels:

```bash
npm install @nsfwfilter/classifier @tensorflow/tfjs pngjs
```

```js
import { readFileSync } from 'node:fs'
import { PNG } from 'pngjs'
import { load } from '@nsfwfilter/classifier'

function pixels (file) {
  const png = PNG.sync.read(readFileSync(file))
  const data = new Uint8Array(png.width * png.height * 4)
  for (let i = 0; i < data.length; i += 4) {
    const a = png.data[i + 3] / 255
    for (let c = 0; c < 3; c++) data[i + c] = Math.round(png.data[i + c] * a + 255 * (1 - a))
    data[i + 3] = 255
  }
  return { data, width: png.width, height: png.height }
}

const model = await load()
const result = await model.score(pixels('photo.png'))
console.log(result) // { explicit: false, z: -10.116859436035156, threshold: -3.704980492591858 }
model.dispose()
```

The `pixels` helper composites transparent pixels on white, as a browser would show them. Any decoder works if it gives you `{ data, width, height }` in RGBA order.

## Use Transformers.js

Use it in the browser. In Node it resizes images differently, so use [ONNX Runtime](#run-it-in-node) there instead.

Install the package:

```bash
npm install @huggingface/transformers
```

By default, Transformers.js downloads models from the Hugging Face Hub and its WASM files from a CDN. To stop both, point it at files you serve:

```js
import { pipeline, env } from '@huggingface/transformers'

env.allowRemoteModels = false
env.allowLocalModels = true
env.localModelPath = '/models/'
env.backends.onnx.wasm.wasmPaths = '/wasm/'

const classify = await pipeline('image-classification', 'explicit-image-classifier')

const result = await classify('photo.jpg')
if (result[0].label === 'explicit') console.log('blocked')
```

Put three files from the model repo under `/models/explicit-image-classifier/`:

```bash
hf download nsfw-filter/explicit-image-classifier config.json preprocessor_config.json onnx/model.onnx \
  --revision v6 --local-dir public/models/explicit-image-classifier
```

Then copy the ONNX Runtime files to `/wasm/`. Transformers.js loads both a `.wasm` and an `.mjs` file from there:

```bash
mkdir -p public/wasm
cp node_modules/onnxruntime-web/dist/ort-wasm-*.wasm node_modules/onnxruntime-web/dist/ort-wasm-*.mjs public/wasm/
```

The pipeline also asks for `tokenizer_config.json`. The model has none, and a 404 there is harmless.

The labels and scores match the [Python pipeline](/docs/python/#use-a-transformers-pipeline). The default decision is the top label.

## Compare runtimes

Runtimes round and resize a little differently, so a few images near the threshold can flip. Here's what we measured against PyTorch with the training resize, at the default threshold. None of these used the test set.

- **Stock pipelines**, on 10,000 development images of 384 px or less: decisions changed for 1 image in Transformers for Python, 84 in Transformers.js in Node and 11 in Transformers.js in Chrome. On 497 photos over 1,000 px they changed 15, 9 and 2. The [model card](https://huggingface.co/nsfw-filter/explicit-image-classifier#results-by-runtime) has the full table.
- **This npm package (TensorFlow.js, WASM backend)**: 0 changed on 10,000 development thumbnails, and 0 on 6,248 full-size development photos.
- **The ONNX file, resized as in the [Python example](/docs/python/#use-onnx-runtime)**: 0 changed on 10,000 development thumbnails and 6,248 full-size development photos.
- **NSFW Filter 3.3.0**: 0 of 52 changed on WebGL and on WASM, in a small check set of explicit and safe photos and drawings.

If your images differ from ours, tune the threshold in the runtime you ship.

## Limits

The model sees the whole image shrunk to 384 x 384. A small explicit area in a large image can be missed. It doesn't detect violence or gore.

## Next steps

- [Choose a threshold](/docs/threshold/) for your content.
- [Use it in Python](/docs/python/) for batch jobs.
- [Use it in a Chrome extension](/docs/chrome-extension/).
