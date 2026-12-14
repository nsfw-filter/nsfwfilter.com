---
title: "Try the model in your browser"
seoTitle: "NSFW image detection demo that runs in your browser"
breadcrumb: "Demo"
subtitle: "Check your own images with explicit-image-classifier, the model NSFW Filter runs. It runs in this tab, so your images aren't uploaded."
description: "Test an NSFW image detection model on your own images. explicit-image-classifier runs in your browser with TensorFlow.js, so nothing is uploaded."
layout: "demo"
type: "page"
og_image: "images/model/cover.jpg"
---

## What the numbers mean

The model gives each image one score, the log-odds that it's explicit. The explicit probability next to it is the same score on a 0 to 100% scale. An image is blocked when its log-odds reach the threshold set by the strictness slider: +4 at Lenient, −3 at the default and −8 at Strict.

The default threshold sits at a probability of about 5%, which sounds low. It's set there on purpose. At −3 the model blocks 96.4% of explicit photos and 0.6% of safe ones, measured on 18,242 held-out images. The [model page](/model/#thresholds) has the full table for every threshold.

## What it checks

The model looks for sexually explicit images: nudity and sex, in photos and in drawings or anime. Swimwear and lingerie mostly pass at the default and get caught toward Strict. It doesn't look for violence or gore.

This demo checks one frame of an animated GIF or WebP, the first. The extension checks several frames of every animation and blocks it if any of them is explicit.

## Your images stay on your device

The page downloads the 11 MB model once, from this site, then runs it on your GPU through WebGL, or on your CPU through WebAssembly if WebGL can't run it. The images you pick are read into the page and never sent anywhere. Once the model has loaded, you can turn off your network and keep checking images.

It's the same model, preprocessing and thresholds as the [NSFW Filter extension](/news/how-on-device-nsfw-image-filtering-works/), so an image gets the same verdict here as it does while you browse.

## Use it in your own app

The weights are on [Hugging Face](https://huggingface.co/pottekkat/explicit-image-classifier) in TensorFlow.js, ONNX and PyTorch formats. They're free for personal use and research under the PolyForm Noncommercial License 1.0.0. The [model page](/model/#using-it-with-tensorflowjs) shows the code this demo runs, and products and services can get a [commercial license](/licensing/).

{{< chrome-cta label="Filter every image you browse" >}}
