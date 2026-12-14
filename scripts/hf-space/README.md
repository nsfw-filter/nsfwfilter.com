---
title: Explicit Image Classifier
emoji: 🔍
colorFrom: indigo
colorTo: purple
sdk: static
pinned: false
license: other
short_description: NSFW image detection that runs in your browser
models:
  - pottekkat/explicit-image-classifier
tags:
  - nsfw
  - nsfw-detection
  - content-moderation
  - image-classification
  - tensorflowjs
---

# Explicit Image Classifier demo

Check your own images with [explicit-image-classifier](https://huggingface.co/pottekkat/explicit-image-classifier), the model the [NSFW Filter](https://nsfwfilter.com) browser extension runs. The model runs in your browser with TensorFlow.js, on WebGL or WebAssembly, so the images you pick are never uploaded.

The preprocessing and strictness thresholds match the extension, so an image gets the same verdict here as it does while you browse. The model weights are free for personal use and research under the PolyForm Noncommercial License 1.0.0. Commercial use needs a [license](https://nsfwfilter.com/licensing/).
