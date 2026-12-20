---
title: "The NSFW Filter model"
seoTitle: "NSFW filter model: an 11 MB on-device image classifier"
breadcrumb: "Model"
subtitle: "explicit-image-classifier is an 11 MB NSFW image classifier that runs in the browser. v6 is free for personal use and research, with a commercial license for companies."
description: "explicit-image-classifier v6: an 11 MB NSFW image model for TensorFlow.js, ONNX and PyTorch, scored on a held-out test set. Free for personal use and research."
type: "page"
toc: true
draft: false
og_image: "images/model/cover.jpg"
outputs: ["HTML", "markdown"]
---

explicit-image-classifier flags sexually explicit photos and drawings. The current version is v6. On a [held-out test](#accuracy) of {{< v6 "images" >}} images, it caught {{< v6 "explicit_photos" >}} of explicit web photos and blocked {{< v6 "safe_random" >}} of random safe ones at the default threshold.

We trained it for [NSFW Filter](https://github.com/nsfw-filter/nsfw-filter). The extension has run v6 [since 3.3.0](#in-the-extension). The v6 weights are on [Hugging Face](https://huggingface.co/nsfw-filter/explicit-image-classifier/tree/v6), on the `v6` branch.

<div class="cta-row">
{{< btn href="https://huggingface.co/nsfw-filter/explicit-image-classifier/tree/v6" label="Get the weights" icon="download" kind="primary" class="plausible-event-name=Model+download+click plausible-event-placement=model" >}}
{{< btn href="/licensing/" label="Licensing" icon="badge-check" class="plausible-event-name=License+page+click plausible-event-placement=model" >}}
{{< btn href="/demo/" label="Try the demo" icon="image-up" >}}
</div>

## Model details

| Spec | Value |
|---|---|
| Task | Binary image classification (explicit or not) |
| Architecture | ViT-Tiny/16 (`vit_tiny_patch16_384`), fine-tuned from [Marqo/nsfw-image-detection-384](https://huggingface.co/Marqo/nsfw-image-detection-384) |
| Parameters | 5.6M |
| Input | 384 x 384 RGB |
| Output | Transformers and ONNX: `explicit` and `not_explicit` scores. timm and TensorFlow.js: one logit `z`, higher means more likely explicit |
| Formats | Transformers, timm and ONNX at 22 MB in fp32, ONNX and TensorFlow.js at 11 MB in fp16 |
| Speed | 29.5 ms per image on one CPU thread, 15.7 ms on four (ONNX Runtime 1.32, Apple M5 Pro) |
| Version | v6, December 2026, Hugging Face branch `v6` |

## What counts as explicit

Genitals, female nipples, an anus or sexual activity. Drawings, anime and 3D renders follow the same rule as photos.

Lingerie, bikinis, cleavage, covered nudity and non-explicit ecchi are suggestive. The model lets most of them through, along with ordinary anime, art and beach photos. To block more suggestive images, lower the [threshold](#thresholds).

## Accuracy

We scored v6 once on {{< v6 "images" >}} images that weren't used to train it, choose it or set its threshold. At the default threshold, it blocked:

{{% bench-table "v6_test" %}}

It also blocked:

{{% bench-table "v6_other" %}}

An AI judge (Claude) labeled the web photos, and the drawings use the ratings from their sources. No person checked the labels, so some are wrong. Leaving out photos where a second AI judge disagreed gives 97.0% on explicit photos. The test set isn't published. It contains third-party explicit images, so we don't redistribute it.

**It misses more explicit photos at full size.** It caught {{< v6 "explicit_photos_full" >}} of explicit photos with a long side over 384 px, and {{< v6 "explicit_photos_small" >}} of those at 384 px or less. Freepik, Ateeqq and Marqo don't drop on the same photos, so v6 likely has a weakness on large files. If you check full-size uploads, test on your own images first.

### Other models

We scored nine other models once on the same test images, each with its own rule for when to block. Percent blocked:

{{% bench-table "v6_compare" %}}

**Freepik does better in two places.** With its medium-or-high rule, it catches {{< v6 "freepik_full" >}} of full-size explicit photos to v6's {{< v6 "explicit_photos_full" >}}, and blocks {{< v6 "freepik_danbooru" >}} of general drawings to v6's {{< v6 "general_danbooru" >}}. On all explicit photos, the two are level.

**v6 does better in two others.** It blocks {{< v6 "people" >}} of safe photos of people, against {{< v6 "freepik_people" >}} for Freepik and {{< v6 "ateeqq_people" >}} for Ateeqq. It catches {{< v6 "explicit_drawings" >}} of explicit drawings to Freepik's {{< v6 "freepik_drawings" >}}. Ateeqq and Marqo catch more explicit drawings than v6, but block 17.4% and over 70% of general drawings.

On explicit photos, v6 is ahead of every model here except Freepik's medium-or-high rule. Its lead over Ateeqq is small.

Default rules block different amounts of safe images. To compare at a similar setting, we set each model's threshold on our development set to block about 1% of safe web images:

{{% bench-table "v6_matched" %}}

The safe rates still differ on the test images, so read each row's explicit results next to them.

{{% bench-table "v6_rules" %}}

The labels follow [our definition of explicit](#what-counts-as-explicit). The other models were built to their own definitions, so part of any gap is a difference in policy. We don't know whether they were trained on any of these images. NudeNet was scored on photos only. The 95% intervals for every row are on the [model card](https://huggingface.co/nsfw-filter/explicit-image-classifier/tree/v6).

## Thresholds

Transformers and ONNX give an `explicit` score. Block an image when it's 0.5 or more. That's the default, and the top label gives the same decision.

timm and TensorFlow.js give the raw logit `z`. Block when `z` is at or above -3.70, or pick another threshold:

| Threshold on `z` | `explicit` score | Safe web images blocked |
|---|---|---|
| -0.25 | 0.97 | about 0.1% |
| -3.70 (default) | 0.50 | about 0.6% |
| -4.54 | 0.30 | about 1% |

The safe rates come from our development set of 17,960 web images and drawings. Lower thresholds also catch more explicit images. Check them on your own images before you rely on them.

## Use it with TensorFlow.js

The simplest way is our npm package, [`@nsfwfilter/classifier`](https://www.npmjs.com/package/@nsfwfilter/classifier). It bundles the v6 weights, prepares images the way v6 was trained, and never fetches anything you didn't name.

To load the graph model yourself, use the `tfjs/` folder on the `v6` branch. It takes NHWC input and outputs `[z, 0]`. The second value is always 0. Read the first:

```js
import * as tf from "@tensorflow/tfjs";

const model = await tf.loadGraphModel(
  "https://huggingface.co/nsfw-filter/explicit-image-classifier/resolve/v6/tfjs/model.json"
);
const z = tf.tidy(() => {
  const pixels = tf.browser.fromPixels(img);
  const x = tf.image.resizeBilinear(pixels, [384, 384], false, true)
    .div(255).sub(0.5).div(0.5).expandDims(0);
  return model.predict(x).dataSync()[0];
});
```

Block the image if `z >= -3.70`, or use a threshold from the table above.

Preprocess exactly like this:

- Resize the whole image to 384 x 384, bilinear, no antialiasing.
- Don't crop.
- Scale each pixel with `(x / 255 - 0.5) / 0.5`.

To avoid fetching anything at runtime, bundle the `tfjs/` files with your app. The model card has Transformers, Transformers.js, ONNX Runtime and timm examples. In Node, use the card's ONNX example rather than the stock Transformers.js pipeline, which resizes images differently there.

## Where it fits

Use it where images shouldn't leave the device or there's no GPU: a browser extension, a mobile app, or the first pass of an upload pipeline.

Don't use it for:

- illegal content. Use a dedicated hash-matching service such as PhotoDNA.
- violence, gore or anything else that isn't sexual.
- banning accounts or removing content without a person reviewing it.

It sees the whole image shrunk to 384 x 384. A small explicit area in a large image can be missed. It's stricter on borderline drawings than on suggestive photos. At the default it blocks {{< v6 "questionable" >}} of Danbooru drawings rated "questionable" (a rating that includes simple nudity), {{< v6 "sensitive" >}} of those rated "sensitive" and {{< v6 "suggestive" >}} of suggestive web photos.

## How it was trained

We started from Marqo's weights and replaced the two-class head with a single logit. Then we distilled it for 10 epochs from a small probe on frozen [SigLIP 2](https://huggingface.co/google/siglip2-so400m-patch16-256) embeddings.

The image pool had 563,206 files from Re-LAION, Danbooru, COCO, CC3M and fashion photos. We held back 28,595 to monitor training. The full recipe is on the model card.

## In the extension

NSFW Filter has run v6 since version 3.3.0, released December 17, 2026. Its strictness slider sets the threshold on `z`, from +4 (Lenient) through -3.70 (the default) to -8 (Strict).

These are v6's results on the development set of {{< bench "images" >}} images we used to set the default. It isn't a held-out test. At the extension's default, it blocked:

{{% bench-table "default" %}}

{{% bench-table "notes" %}}

Percent blocked at each slider setting:

{{% bench-table "thresholds" %}}

Versions 3.2.0 to 3.2.2 ran v4b, the previous version. It's on the `v4b` branch on Hugging Face. The commercial license doesn't cover it.

## License

The weights are under the [PolyForm Noncommercial License 1.0.0](https://huggingface.co/nsfw-filter/explicit-image-classifier/blob/v6/LICENSE). Personal use, noncommercial research, charities, schools and public bodies use them for free.

Companies need a [commercial license](/licensing/) for v6: $3,000, paid once per company.

The base model, Marqo/nsfw-image-detection-384, is Apache-2.0. NSFW Filter's own code is GPL-3.0.

## Frequently asked questions

### Is explicit-image-classifier a drop-in replacement for NSFWJS?

No. NSFWJS returns five class probabilities (Drawing, Hentai, Neutral, Porn, Sexy) from a 224 x 224 input. This model gives one explicit score from a 384 x 384 input. To switch, change the preprocessing and replace your class logic with one threshold.

### Can I use explicit-image-classifier in a commercial product?

Yes, with a [commercial license](/licensing/) for v6. It's $3,000, paid once per company, and you can test the model free for 10 days first.

### Does it need a GPU?

No. It takes 29.5 ms per image on one CPU thread and 15.7 ms on four (ONNX Runtime, Apple M5 Pro). NSFW Filter runs it on the GPU through WebGL and falls back to WebAssembly on the CPU.

### Does it detect violence, gore or illegal content?

No. It only detects sexually explicit content. It's not built for detecting illegal content. Use a dedicated hash-matching service such as PhotoDNA. For violence or gore, use a separate model.

## Try it

The [demo](/demo/) runs v6 on images you pick, in your browser. NSFW Filter runs it on every image you see while you browse. [How on-device NSFW image filtering works](/news/how-on-device-nsfw-image-filtering-works/) walks through the full path from page to prediction.

{{< chrome-cta >}}
