---
title: "How we got a ViT NSFW model running in the browser"
date: 2026-07-02T10:07:21+05:30
image: "images/news/new-model/cover.jpg"
image_alt: "NSFW Filter cover: a Vision Transformer NSFW model running in the browser"
author: "Navendu Pottekkat"
type: "regular"
description: "How we benchmarked open NSFW models, picked a Vision Transformer, and converted it from PyTorch to TensorFlow.js so it runs on-device in NSFW Filter."
draft: false
related_posts: ["v3.2.0", "how-on-device-nsfw-image-filtering-works", "v3.0.0"]
---

> **Update, December 2026:** NSFW Filter no longer ships this model as is, and the **Trained model** dropdown described at the end is gone. Since v3.2.0 the extension ships one model, which we fine-tuned from this same Marqo ViT on about 680,000 photos and drawings. See [v3.2.0](/news/v3.2.0/) and [the model page](/model/). The conversion steps below still apply.

We moved NSFW Filter from the nsfwjs MobileNetV2 to Marqo's nsfw-image-detection-384, a ViT-Tiny, by benchmarking it against the old model and converting it from PyTorch to TensorFlow.js. It ships in v3.0.0 as the new default.

NSFW Filter had always used the [nsfwjs](https://github.com/infinitered/nsfwjs) MobileNetV2, whose weights haven't changed since 2020. It works, but newer models exist, and we wanted to know if one could do better without breaking the extension's one rule: everything runs on your machine, and nothing is sent to a server.

## Picking a candidate

Most of the good open NSFW classifiers released since 2020 are binary Vision Transformers. Instead of the five categories nsfwjs predicts, they output one number: the probability that an image is NSFW.

To compare them fairly, we built a small benchmark harness. It runs each model over the same labeled images and reports accuracy, precision and recall, ROC AUC, and how often each model flags a hard negative.

The test set had about 800 images. 400 were NSFW, from a permissively licensed Hugging Face dataset. The other 400 were safe: celebrity portraits, animals, and food. The portraits matter most, because skin-heavy but safe photos are where NSFW models cry wolf.

We ran the shipped model against two candidates, [Marqo's nsfw-image-detection-384](https://huggingface.co/Marqo/nsfw-image-detection-384) (a ViT-Tiny) and [AdamCodd's vit-base-nsfw-detector](https://huggingface.co/AdamCodd/vit-base-nsfw-detector) (a larger ViT-Base). Both beat the baseline. At our default strictness they caught about 96% of the NSFW images against the old model's 91%, and they flagged fewer of the safe portraits.

AdamCodd's model was slightly more accurate, but a ViT-Base is several times heavier. Marqo's ViT-Tiny came within a hair of it at a fraction of the size, so we picked Marqo.

Two caveats. One labeled set isn't the open web, and this one is mostly photos, with few drawings or borderline images, so read the numbers as directional. The NSFW images may also overlap what nsfwjs was trained on, which flatters the baseline. We treated the benchmark as a reason to try the new model, not as proof it wins everywhere.

## It has to run in the browser

This is where most of the work went.

NSFW Filter classifies every image locally, inside the extension. Manifest V3's content security policy forbids remote code and `eval`, so we can't run anything like PyTorch. Model weights are data, so Manifest V3 would allow downloading them, but we bundle them so classification never waits on a download. The model has to be a TensorFlow.js graph model, shipped with the extension, running on the GPU through WebGL, with a single-threaded WebAssembly fallback for when the GPU can't.

Marqo publishes the model as PyTorch weights through timm. So the weights had to go from PyTorch to ONNX to TensorFlow to TensorFlow.js.

## Converting the weights

Each step looks like one command. Every one of them was a dead end first, so here's what worked.

### Export to ONNX

Export from timm with `torch.onnx` at opset 17 and the classic exporter (`dynamo=False`). The newer dynamo exporter produced a graph the next tool couldn't read.

### Simplify it separately

Run `onnxsim` on the ONNX file as its own step, before anything else touches it. If you skip this, the conversion silently builds a broken attention layer (a matrix multiply with its axes swapped) that only shows up later as wrong numbers.

### ONNX to TensorFlow with onnx2tf

onnx2tf transposes the graph from PyTorch's channels-first layout to the channels-last (NHWC) layout the browser produces, so there's no pixel shuffling at runtime. There are two traps. onnx2tf bundles its own copy of onnxsim, which segfaulted on this model, so disable it with `-nuo`. It also tries to download a calibration sample on first run, which fails without a network and leaves a corrupt file behind. Put that sample in place yourself and it skips the download.

### TensorFlow to TensorFlow.js

Convert the saved model with `tensorflowjs_converter`. The catch is versions: numpy has to stay below 2.0 for the earlier steps (numpy 2 breaks a pickle load), but that pins an old, broken tensorflowjs. So do it in two stages. Build the saved model first, then upgrade to tensorflowjs 4.22 in a clean environment for the final conversion.

### Check that it survived

Three framework hops is exactly where a number changes quietly. So we fed one fixed input through the original ONNX model and the final TensorFlow.js model: 0.11132877 against 0.11132858, a difference of about two ten-millionths. The layout and normalization made it through intact.

## Wiring it in

The converted model takes a `[1, 384, 384, 3]` tensor. The extension reads an image's pixels, resizes them to 384 x 384, scales them to the 0 to 1 range, and normalizes each channel with a mean and standard deviation of 0.5. The model returns two logits. After a softmax, index 0 is the probability that the image is NSFW.

The strictness slider in the popup maps that probability to one cutoff. The old five-class model uses the same slider differently, with a threshold per category, so each model keeps its own decision logic behind one control. Both models ship inside the extension, which makes the download larger, but only the one you select is loaded into memory.

## Try it

In v3.0.0 the ViT is the default, so you get it by updating. If you'd rather use the original model, open **Advanced** in the popup and pick **MobileNet (legacy)** from the **Trained model** dropdown. Either way, nothing you look at leaves your browser.

Read the rest of what shipped in [the v3.0.0 notes](/news/v3.0.0/), or see the code on [GitHub](https://github.com/nsfw-filter/nsfw-filter).
