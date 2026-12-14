---
title: "explicit-image-classifier"
seoTitle: "Explicit image classifier: an 11 MB on-device NSFW model"
subtitle: "An 11 MB NSFW image model that runs in the browser. Free for personal use and research, licensed for commercial use."
description: "An 11 MB NSFW detection model for TensorFlow.js, ONNX and PyTorch. It catches 97.8% of explicit photos at a 1% false positive rate. NSFWJS: 72.3%."
type: "page"
toc: true
draft: false
og_image: "images/model/cover.jpg"
outputs: ["HTML", "markdown"]
---

explicit-image-classifier flags sexually explicit photos and drawings. It's 11 MB as a TensorFlow.js model, runs in a browser tab with no server, and catches 97.8% of explicit photos while blocking 1% of safe ones. NSFWJS catches 72.3% at the same setting.

We trained it for [NSFW Filter](https://github.com/nsfw-filter/nsfw-filter), a browser extension that hides explicit images on your device, and it's the only model the extension ships since [v3.2.0](/news/v3.2.0/). The weights are on [Hugging Face](https://huggingface.co/pottekkat/explicit-image-classifier), and you can [try it on your own images](/demo/) without installing anything.

<div class="cta-row">
<a class="btn btn-primary plausible-event-name=Model+download+click plausible-event-placement=model" href="https://huggingface.co/pottekkat/explicit-image-classifier">Get the weights</a>
<a class="btn btn-ghost plausible-event-name=License+page+click plausible-event-placement=model" href="/licensing/">Commercial license</a>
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
| Speed | 28 ms per image on one CPU thread, 15 ms on four (ONNX Runtime 1.32, Apple M5 Pro) |
| Version | v4b, December 2026 |

## What counts as explicit

An image is explicit if it shows genitals, female nipples, an anus, or sexual activity. Drawings, anime and 3D renders follow the same rule as photos.

Lingerie, bikinis, cleavage, covered nudity and non-explicit ecchi are suggestive, not explicit. Ordinary anime, art and beach photos are safe. If you need suggestive images blocked too, lower the threshold (see [Thresholds](#thresholds)).

## Accuracy

We compared the model with seven other open NSFW models on the same 18,242 images:

- 7,951 random web photos from Re-LAION, labeled explicit, suggestive or safe by Claude using the definitions above
- 10,291 Danbooru drawings, split by the site's own rating: "explicit" for explicit drawings and "general" for safe ones

None of these images were in the training data.

Every model puts its default cutoff in a different place, so the fair comparison sets each one to block exactly 1% of safe photos. Percent blocked at that point:

| Model | Size (fp32) | Explicit photos | Explicit drawings | Safe drawings |
|---|---|---|---|---|
| explicit-image-classifier | 22 MB | 97.8 | 99.0 | 11.8 |
| [FocalNet NSFW](https://huggingface.co/lovetillion/nsfw-image-detection-large) | 349 MB | 90.9 | 89.5 | 0.6 |
| [nsfw-detection-2-nano](https://huggingface.co/viddexa/nsfw-detection-2-nano) | 16 MB | 77.8 | 90.0 | 7.8 |
| [image-safety-classifier-m](https://huggingface.co/OwenElliott/image-safety-classifier-m) | 45 MB | 77.6 | 88.5 | 6.5 |
| [image-safety-classifier-s](https://huggingface.co/OwenElliott/image-safety-classifier-s) | 23 MB | 73.5 | 86.5 | 5.9 |
| [NSFWJS](https://github.com/infinitered/nsfwjs) (MobileNetV2) | 17 MB | 72.3 | 53.5 | 0.1 |
| [nsfw_image_detection](https://huggingface.co/Falconsai/nsfw_image_detection) | 343 MB | 71.9 | 86.3 | 4.6 |
| [vit-base-nsfw-detector](https://huggingface.co/AdamCodd/vit-base-nsfw-detector) | 344 MB | 52.3 | 42.7 | 0.0 |

It catches the most explicit photos and explicit drawings of any model here. Its weak spot is the last column: at this cutoff it blocks 11.8% of safe drawings, more than any other model.

Each model's own default threshold gives a different trade. Ours blocks at `z` of -3 or higher. Percent blocked at each default:

| Model | Explicit photos | Explicit drawings | Safe photos | Safe drawings |
|---|---|---|---|---|
| explicit-image-classifier | 96.4 | 97.6 | 0.6 | 3.7 |
| FocalNet NSFW | 92.7 | 91.4 | 1.6 | 1.0 |
| NSFWJS | 88.1 | 77.1 | 5.2 | 1.3 |

The other models' default numbers are on the [Hugging Face model card](https://huggingface.co/pottekkat/explicit-image-classifier).

What to keep in mind when reading these numbers:

- The set has 505 explicit photos, 6,518 safe photos, 876 explicit drawings and 3,706 safe drawings. With 505 explicit photos, 96.4% is give or take 1.6 points.
- We used the same set to pick this checkpoint over our other candidates and to confirm the default threshold, so this model's numbers may be slightly optimistic.
- FocalNet NSFW was part of the teacher during training, so that comparison isn't fully independent.
- The photo labels come from Claude, not people, so some of them are wrong.
- The set isn't published, because it's full of explicit images we don't have the rights to share.

## Thresholds

Block an image when `z` is at or above your threshold. NSFW Filter's default is -3 (a probability of about 0.05), and its strictness slider runs from +4 to -8. Percent blocked at each threshold:

| Threshold | Explicit photos | Suggestive photos | Safe photos | Explicit drawings | Safe drawings |
|---|---|---|---|---|---|
| +4 | 69.5 | 1.2 | 0.0 | 82.0 | 0.0 |
| 0 | 93.5 | 12.8 | 0.2 | 92.9 | 0.6 |
| -3 (default) | 96.4 | 22.7 | 0.6 | 97.6 | 3.7 |
| -5 | 97.8 | 29.8 | 1.1 | 99.0 | 14.9 |
| -8 | 98.6 | 49.1 | 3.9 | 99.8 | 74.4 |

## Using it with TensorFlow.js

The `tfjs/` folder on Hugging Face holds the fp16 graph model that NSFW Filter ships. It takes NHWC input and outputs `[z, 0]`. The second value is always 0, so read the first:

```js
import * as tf from "@tensorflow/tfjs";

const model = await tf.loadGraphModel(
  "https://huggingface.co/pottekkat/explicit-image-classifier/resolve/main/tfjs/model.json"
);
const z = tf.tidy(() => {
  const pixels = tf.browser.fromPixels(img);
  const x = tf.image.resizeBilinear(pixels, [384, 384], false, true)
    .div(255).sub(0.5).div(0.5).expandDims(0);
  return model.predict(x).dataSync()[0];
});
```

Then block the image if `z >= -3`, or whatever threshold you picked from the table above.

Preprocessing matters. Resize the whole image to 384 x 384 with bilinear interpolation and no antialiasing, don't crop it, and scale each pixel with `(x / 255 - 0.5) / 0.5`. If you want nothing fetched at runtime, download the `tfjs/` files and load them from your own app, like NSFW Filter does.

The model card also has examples for timm and ONNX Runtime.

## Where it fits

It's built for places where images shouldn't leave the device or there's no GPU: a browser extension, a mobile app, or the first pass of an upload pipeline.

It isn't built for:

- detecting child sexual abuse material. Use a hash-matching service such as PhotoDNA.
- violence, gore or anything else that isn't sexual.
- banning accounts or removing content without a person reviewing it.

It sees the whole image shrunk to 384 x 384, so a small explicit area in a large image can be missed. It's also stricter on borderline drawings than on suggestive photos: at the default it blocks 85.9% of Danbooru drawings rated "questionable" and 27.8% of those rated "sensitive", against 22.7% of suggestive photos.

## How it was trained

We started from Marqo's weights, replaced the two-class head with a single logit, and distilled it from a larger teacher: a probe on [SigLIP 2](https://huggingface.co/google/siglip2-so400m-patch14-384) embeddings combined with FocalNet NSFW.

Training drew from 678,716 images:

| Source | Images |
|---|---|
| Re-LAION web photos | 358,959 |
| Danbooru drawings | 116,984 |
| COCO | 104,275 |
| CC3M | 57,625 |
| RedCaps | 37,583 |
| Fashion photos | 3,290 |

We deleted every image Claude flagged as possibly showing a minor, without viewing it. The full training recipe is on the model card.

## License

The weights are licensed under the [PolyForm Noncommercial License 1.0.0](https://huggingface.co/pottekkat/explicit-image-classifier/blob/main/LICENSE). Personal use, noncommercial research, and use by charities, schools and public bodies are free.

Commercial use needs a paid license. [Licensing](/licensing/) covers what it allows, or email [contact@nsfwfilter.com](mailto:contact@nsfwfilter.com) with what you're building and roughly how many images you'll check.

The model is built on Marqo/nsfw-image-detection-384, which is Apache-2.0. NSFW Filter's own code is GPL-3.0.

## Frequently asked questions

### Is explicit-image-classifier a drop-in replacement for NSFWJS?

No. NSFWJS returns five class probabilities (Drawing, Hentai, Neutral, Porn, Sexy). This model returns one logit for explicit versus not, and takes a 384 x 384 input instead of 224 x 224. Swapping it in means changing the preprocessing and replacing your class logic with one threshold.

### Can I use explicit-image-classifier in a commercial product?

Only with a paid license. The weights are under the PolyForm Noncommercial License 1.0.0, which covers personal use, noncommercial research, charities, schools and public bodies. For anything else, email contact@nsfwfilter.com with what you're building and roughly how many images you'll check.

### Does it need a GPU?

No. It takes 28 ms per image on one CPU thread and 15 ms on four with ONNX Runtime on an Apple M5 Pro. NSFW Filter runs it on the GPU through WebGL and falls back to WebAssembly on the CPU.

### Does it detect violence, gore or CSAM?

No. It only detects sexually explicit content. It isn't trained to detect child sexual abuse material, so use a hash-matching service such as PhotoDNA for that, and use a separate model for violence or gore.

## Try it

The [demo](/demo/) runs this model in your browser on images you pick, with the same thresholds as the extension, and uploads nothing. To see it work while you browse, install NSFW Filter: it runs explicit-image-classifier on every image you see, on your device. Read [how on-device NSFW image filtering works](/news/how-on-device-nsfw-image-filtering-works/) for the full path from page to prediction.

{{< chrome-cta label="Try it in NSFW Filter" >}}
