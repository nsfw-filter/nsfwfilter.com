---
title: "How we got a ViT NSFW model running in the browser"
date: 2026-07-02T10:07:21+05:30
image: "images/news/new-model/cover.jpg"
image_alt: "A strip of film with ordinary photos, one blurred and crossed out in red, under the words A ViT model running in the browser"
type: "regular"
description: "How we benchmarked open NSFW models for v3.0.0, picked Marqo's ViT-Tiny, and converted it from PyTorch to TensorFlow.js so it runs inside the extension."
draft: false
related_posts: ["v3.2.0", "how-on-device-nsfw-image-filtering-works", "v3.0.0"]
---

> **Update, December 2026:** The extension no longer ships this model as is, and the **Trained model** dropdown mentioned at the end is gone. Since v3.2.0 it ships one model, which we fine-tuned from this same Marqo ViT on about 680,000 photos and drawings. See [v3.2.0](/news/v3.2.0/) and [the model page](/model/). The conversion steps below still apply.

For v3.0.0 we replaced NSFW Filter's default model, the nsfwjs MobileNetV2, with Marqo's nsfw-image-detection-384, a ViT-Tiny. We picked it with a small benchmark, then converted it from PyTorch to TensorFlow.js so it could run inside the extension.

NSFW Filter had used the [nsfwjs](https://github.com/infinitered/nsfwjs) MobileNetV2 since 2020, and its weights hadn't changed since then. It worked, but newer models existed. We wanted to know if one of them could do better without breaking the extension's one rule: everything runs on your computer and nothing goes to a server.

## Picking a candidate

Most of the good open NSFW classifiers released since 2020 are binary Vision Transformers. nsfwjs predicts five categories. These output one number, the probability that an image is NSFW.

To compare them, we wrote a small benchmark harness. It runs each model over the same labeled images and reports accuracy, precision, recall, ROC AUC, and how often the model flags a hard negative.

The test set had about 800 images. 400 were NSFW, from a permissively licensed Hugging Face dataset. The other 400 were safe: celebrity portraits, animals and food. The portraits mattered most, because photos with a lot of skin that are still safe are where NSFW models make the most mistakes.

We ran the shipped model against two candidates, [Marqo's nsfw-image-detection-384](https://huggingface.co/Marqo/nsfw-image-detection-384) (a ViT-Tiny) and [AdamCodd's vit-base-nsfw-detector](https://huggingface.co/AdamCodd/vit-base-nsfw-detector) (a ViT-Base). Both beat the old model. At our default strictness they caught about 96% of the NSFW images, against 91% for nsfwjs, and they flagged fewer of the safe portraits.

AdamCodd's model was slightly more accurate, but a ViT-Base is several times heavier. Marqo's ViT-Tiny came close at a fraction of the size, so we picked it.

The benchmark had two weaknesses. 800 images aren't the open web, and these were mostly photos, with few drawings or borderline images. The NSFW images may also overlap with what nsfwjs was trained on, which would flatter the old model. So we read the results as a reason to try the ViT, not as proof that it wins everywhere.

## It has to run in the browser

This is where most of the work went.

NSFW Filter classifies every image inside the extension. Manifest V3's content security policy forbids remote code and `eval`, so PyTorch is out. Manifest V3 would allow downloading weights, since they're data, but we bundle them so a check never waits on a download. That meant a TensorFlow.js graph model, shipped with the extension, running on the GPU through WebGL, with single-threaded WebAssembly as the fallback.

Marqo publishes the model as PyTorch weights for timm. So the weights had to go from PyTorch to ONNX, to TensorFlow, to TensorFlow.js.

## Converting the weights

Each step looks like one command, and each one failed the first time. This is what worked.

### Export to ONNX

Export from timm with `torch.onnx` at opset 17, using the older exporter (`dynamo=False`). The newer dynamo exporter produced a graph the next tool couldn't read.

### Simplify it separately

Run `onnxsim` on the ONNX file as its own step, before anything else touches it. Skip this and the conversion quietly builds a broken attention layer (a matrix multiply with its axes swapped), which only shows up later as wrong numbers.

### ONNX to TensorFlow with onnx2tf

onnx2tf converts the graph from PyTorch's channels-first layout to the channels-last (NHWC) layout the browser gives you, so the pixels don't need rearranging at runtime. It has two traps. It bundles its own copy of onnxsim, which crashed on this model, so turn that off with `-nuo`. And on its first run it downloads a calibration sample, which fails without a network and leaves a corrupt file behind. Put the sample in place yourself and it skips the download.

### TensorFlow to TensorFlow.js

Convert the saved model with `tensorflowjs_converter`. The trouble is versions. numpy has to stay below 2.0 for the earlier steps (numpy 2 breaks a pickle load), and that pins an old, broken tensorflowjs. So build the saved model first, then do the last conversion with tensorflowjs 4.22 in a clean environment.

### Check that it survived

Three conversions give a number plenty of chances to change without an error. So we ran one fixed input through the original ONNX model and the final TensorFlow.js model. They returned 0.11132877 and 0.11132858, a difference of about two ten-millionths, so the layout and normalization came through intact.

## Wiring it in

The converted model takes a `[1, 384, 384, 3]` tensor. The extension reads an image's pixels, resizes them to 384 x 384, scales them to between 0 and 1, and normalizes each channel with a mean and standard deviation of 0.5. The model returns two logits. After a softmax, index 0 is the probability that the image is NSFW.

The strictness slider in the popup maps to a cutoff on that probability. nsfwjs uses the same slider differently, with a threshold per category, so each model keeps its own logic behind one control. Both models ship inside the extension, which makes the download larger, but only the selected one is loaded into memory.

## Try it

The ViT is the default in v3.0.0, so updating is enough. If you'd rather keep the original model, open **Advanced** in the popup and pick **MobileNet (legacy)** from the **Trained model** dropdown. Both run entirely in your browser.

The rest of the release is in [the v3.0.0 notes](/news/v3.0.0/), and the code is on [GitHub](https://github.com/nsfw-filter/nsfw-filter).
