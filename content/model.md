---
title: "The NSFW Filter model"
seoTitle: "NSFW filter model: an 11 MB on-device image classifier"
breadcrumb: "Model"
subtitle: "explicit-image-classifier is an 11 MB NSFW image classifier that runs in the browser. Free for personal use and research. A commercial version is in training."
description: "The NSFW detection model inside NSFW Filter: 11 MB, for TensorFlow.js, ONNX and PyTorch. Free for personal use and research."
type: "page"
toc: true
draft: false
og_image: "images/model/cover.jpg"
outputs: ["HTML", "markdown"]
---

explicit-image-classifier is the NSFW detection model inside NSFW Filter. It flags sexually explicit photos and drawings. On our [benchmark](#accuracy), it blocks {{< bench "explicit_web" >}} of explicit web images and {{< bench "safe_web" >}} of safe ones at the default threshold. {{< bench "caveat" >}}

We trained it for [NSFW Filter](https://github.com/nsfw-filter/nsfw-filter), and it's the extension's only model since [v3.2.0](/news/v3.2.0/). The weights are on [Hugging Face](https://huggingface.co/nsfw-filter/explicit-image-classifier). You can [try it on your own images](/demo/) in your browser.

<div class="cta-row">
{{< btn href="https://huggingface.co/nsfw-filter/explicit-image-classifier" label="Get the weights" icon="download" kind="primary" class="plausible-event-name=Model+download+click plausible-event-placement=model" >}}
{{< btn href="/demo/" label="Try the demo" icon="image-up" >}}
{{< btn href="/licensing/" label="Licensing" icon="badge-check" class="plausible-event-name=License+page+click plausible-event-placement=model" >}}
</div>

## Model details

| Spec | Value |
|---|---|
| Task | Binary image classification (explicit or not) |
| Architecture | ViT-Tiny/16 (`vit_tiny_patch16_384`), fine-tuned from [Marqo/nsfw-image-detection-384](https://huggingface.co/Marqo/nsfw-image-detection-384) |
| Parameters | 5.6M |
| Input | 384 x 384 RGB |
| Output | One logit `z`, higher means more likely explicit |
| Formats | PyTorch (timm) and ONNX at 22 MB in fp32, TensorFlow.js at 11 MB in fp16 |
| Speed | 29.5 ms per image on one CPU thread, 15.7 ms on four (ONNX Runtime 1.32, Apple M5 Pro) |
| Version | v4b, December 2026 |

## What counts as explicit

Genitals, female nipples, an anus or sexual activity. Drawings, anime and 3D renders follow the same rule as photos.

Lingerie, bikinis, cleavage, covered nudity and non-explicit ecchi are suggestive. The model lets them through, along with ordinary anime, art and beach photos. To block suggestive images too, lower the [threshold](#thresholds).

## Accuracy

These results come from a benchmark of {{< bench "images" >}} images. At the default threshold, the model blocked:

{{% bench-table "default" %}}

{{% bench-table "notes" %}}

### Other models

Each model has a different default cutoff. To compare them, we adjusted each threshold on the same benchmark to block about 1% of safe web images:

{{% bench-table "matched" %}}

At that setting, explicit-image-classifier also blocked {{< bench "matched_general_drawings" >}} of general drawings. FocalNet NSFW was part of the teacher during training, so that comparison isn't independent.

## Thresholds

Block an image when `z` is at or above your threshold. NSFW Filter's default is -3 (a probability of about 0.05). Its strictness slider runs from +4 to -8. Percent blocked at each threshold:

{{% bench-table "thresholds" %}}

These come from the same [benchmark](#accuracy).

## Use it with TensorFlow.js

The `tfjs/` folder on Hugging Face has the fp16 graph model NSFW Filter ships. It takes NHWC input and outputs `[z, 0]`. The second value is always 0. Read the first:

```js
import * as tf from "@tensorflow/tfjs";

const model = await tf.loadGraphModel(
  "https://huggingface.co/nsfw-filter/explicit-image-classifier/resolve/main/tfjs/model.json"
);
const z = tf.tidy(() => {
  const pixels = tf.browser.fromPixels(img);
  const x = tf.image.resizeBilinear(pixels, [384, 384], false, true)
    .div(255).sub(0.5).div(0.5).expandDims(0);
  return model.predict(x).dataSync()[0];
});
```

Block the image if `z >= -3`, or use a threshold from the table above.

Preprocess exactly like this:

- Resize the whole image to 384 x 384, bilinear, no antialiasing.
- Don't crop.
- Scale each pixel with `(x / 255 - 0.5) / 0.5`.

To avoid fetching anything at runtime, bundle the `tfjs/` files with your app, as NSFW Filter does. The model card has timm and ONNX Runtime examples.

## Where it fits

Use it where images shouldn't leave the device or there's no GPU: a browser extension, a mobile app, or the first pass of an upload pipeline.

Don't use it for:

- illegal content. Use a dedicated hash-matching service such as PhotoDNA.
- violence, gore or anything else that isn't sexual.
- banning accounts or removing content without a person reviewing it.

It sees the whole image shrunk to 384 x 384. A small explicit area in a large image can be missed. It's also stricter on borderline drawings than on suggestive web images. At the default it blocks {{< bench "questionable_drawings" >}} of Danbooru drawings rated "questionable" and {{< bench "sensitive_drawings" >}} of those rated "sensitive". It blocks {{< bench "suggestive_web" >}} of suggestive web images.

## How it was trained

We started from Marqo's weights and replaced the two-class head with a single logit. Then we distilled it from a larger teacher: a probe on [SigLIP 2](https://huggingface.co/google/siglip2-so400m-patch16-256) embeddings combined with FocalNet NSFW.

The training set had 678,716 images:

| Source | Images |
|---|---|
| Re-LAION web images | 358,959 |
| Danbooru drawings | 116,984 |
| COCO | 104,275 |
| CC3M | 57,625 |
| RedCaps | 37,583 |
| Fashion photos | 3,290 |

The full recipe is on the model card.

## License

The weights are under the [PolyForm Noncommercial License 1.0.0](https://huggingface.co/nsfw-filter/explicit-image-classifier/blob/main/LICENSE). Personal use, noncommercial research, charities, schools and public bodies use them for free.

A commercial version is in training. See [Licensing](/licensing/), or email [contact@nsfwfilter.com](mailto:contact@nsfwfilter.com) with what you're building and roughly how many images you'll check.

The base model, Marqo/nsfw-image-detection-384, is Apache-2.0. NSFW Filter's own code is GPL-3.0.

## Frequently asked questions

### Is explicit-image-classifier a drop-in replacement for NSFWJS?

No. NSFWJS returns five class probabilities (Drawing, Hentai, Neutral, Porn, Sexy) from a 224 x 224 input. This model returns one logit from a 384 x 384 input. To switch, change the preprocessing and replace your class logic with one threshold.

### Can I use explicit-image-classifier in a commercial product?

Not this version. The PolyForm Noncommercial License 1.0.0 covers personal use, noncommercial research, charities, schools and public bodies. A commercial version is in training. To hear when it's ready, email contact@nsfwfilter.com with what you're building and roughly how many images you'll check.

### Does it need a GPU?

No. It takes 29.5 ms per image on one CPU thread and 15.7 ms on four (ONNX Runtime, Apple M5 Pro). NSFW Filter runs it on the GPU through WebGL and falls back to WebAssembly on the CPU.

### Does it detect violence, gore or illegal content?

No. It only detects sexually explicit content. It's not built for detecting illegal content. Use a dedicated hash-matching service such as PhotoDNA. For violence or gore, use a separate model.

## Try it

The [demo](/demo/) runs this model on images you pick, in your browser, with the extension's thresholds. NSFW Filter runs it on every image you see while you browse. [How on-device NSFW image filtering works](/news/how-on-device-nsfw-image-filtering-works/) walks through the full path from page to prediction.

{{< chrome-cta >}}
