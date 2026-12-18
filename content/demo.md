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

The model gives each image one number, `z`. Higher means more likely explicit. An image is blocked when `z` reaches the slider's threshold: +4 at Lenient, −3.70 at the default and −8 at Strict.

The explicit score is `sigmoid(z + 3.70)`. It's 0.5 at the default threshold, the same score the npm package and the Hugging Face files give. Neither number is the chance that an image is explicit. [Choose a threshold](/docs/threshold/) explains both.

On our [independent test](/model/#accuracy) of {{< v6 "images" >}} images, the model blocked {{< v6 "explicit_photos" >}} of explicit web photos and {{< v6 "safe_random" >}} of random safe ones at the default. The [model page](/model/#thresholds) has other thresholds.

## What it blocks

Nudity and sex, in photos, drawings and anime. Swimwear and lingerie mostly pass at the default and get caught toward Strict. It doesn't check for violence or gore.

The demo checks only the first frame of an animated GIF or WebP. The extension checks several frames and blocks the animation if any of them is explicit.

## Runs in this tab

The page downloads the 11 MB model once, from this site. It runs on your GPU through WebGL, or on your CPU through WebAssembly if WebGL can't run it. Your images are read into the page and not sent anywhere. Once the model loads, you can go offline and keep checking images.

The demo runs v6 with the same preprocessing and thresholds as [NSFW Filter](/news/how-on-device-nsfw-image-filtering-works/) 3.3.0 and later.

This page loads [Plausible's](/privacy/#this-website) script from plausible.io to count visits. Plausible gets the page view and button clicks. Your images stay in this tab.

The demo bundles TensorFlow.js and other open source code. The [third-party notices](/notices/) list them.

## Use it in your own app

The weights are on [Hugging Face](https://huggingface.co/nsfw-filter/explicit-image-classifier) in TensorFlow.js, ONNX and PyTorch formats. They're free for personal use and research under the PolyForm Noncommercial License 1.0.0. This demo runs v6, the current release. The [model page](/model/#use-it-with-tensorflowjs) has the code, and companies can [license](/licensing/) it.

{{< chrome-cta >}}
