---
title: "Try the model in your browser"
seoTitle: "NSFW image detection demo that runs in your browser"
breadcrumb: "Demo"
subtitle: "Check your own images with explicit-image-classifier, the model inside NSFW Filter. It runs in this tab, and nothing is uploaded."
description: "Test an NSFW image detection model on your own images. explicit-image-classifier runs in your browser with TensorFlow.js, and nothing is uploaded."
layout: "demo"
type: "page"
og_image: "images/og/demo.jpg"
---

## Reading the score

The model gives each image one score: the log-odds that it's explicit. The explicit probability is the same score as a percentage. An image is blocked when its log-odds reach the slider's threshold: +4 at Lenient, −3 at the default and −8 at Strict.

The default sits at a probability of about 5%. At −3 the model blocks {{< bench "explicit_web" >}} of explicit web images and {{< bench "safe_web" >}} of safe ones on our [development set](/model/#v4b-in-the-extension). {{< bench "caveat" >}} The [model page](/model/#thresholds) has the full table.

## What it blocks

Nudity and sex, in photos, drawings and anime. Swimwear and lingerie mostly pass at the default and get caught toward Strict. It doesn't check for violence or gore.

The demo checks only the first frame of an animated GIF or WebP. The extension checks several frames and blocks the animation if any of them is explicit.

## Runs in this tab

The page downloads the 11 MB model once, from this site. It runs on your GPU through WebGL, or on your CPU through WebAssembly if WebGL can't run it. Your images are read into the page and not sent anywhere. Once the model loads, you can go offline and keep checking images.

The model, preprocessing and thresholds match the [NSFW Filter extension](/news/how-on-device-nsfw-image-filtering-works/). An image gets the same verdict here as it does while you browse.

## Use it in your own app

The weights are on [Hugging Face](https://huggingface.co/nsfw-filter/explicit-image-classifier) in TensorFlow.js, ONNX and PyTorch formats. They're free for personal use and research under the PolyForm Noncommercial License 1.0.0. This demo runs v4b. The [model page](/model/#use-it-with-tensorflowjs) has code for v6, the current release, which companies can [license](/licensing/).

{{< chrome-cta >}}
