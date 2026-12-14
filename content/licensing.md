---
title: "License the model"
seoTitle: "Commercial license for an on-device NSFW image model"
description: "Use NSFW Filter's 11 MB explicit image classifier in a commercial product. Runs in the browser, on device or on your servers. Free for personal use and research."
type: "page"
---

The model behind NSFW Filter is free for personal projects and research. Commercial use needs a commercial license. This page covers what each option allows and how to get one.

<div class="cta-row">
<a class="btn btn-primary plausible-event-name=License+inquiry+click plausible-event-placement=licensing" href="mailto:contact@nsfwfilter.com?subject=Commercial%20license%20for%20explicit-image-classifier">Request a commercial license</a>
<a class="btn btn-ghost" href="/model/">Model details</a>
</div>

## What you get

explicit-image-classifier is a 5.6M-parameter Vision Transformer that flags sexually explicit photos and drawings. It's 11 MB as a TensorFlow.js model, so it runs in a browser tab, a browser extension, a mobile app or on a server, with no API to call. Images you check never have to leave your users' devices.

| Spec | explicit-image-classifier |
|---|---|
| Explicit photos caught at 1% false positives | 97.8% (NSFWJS: 72.3%) |
| Formats | TensorFlow.js (11 MB, fp16), ONNX and PyTorch (22 MB, fp32) |
| Input | 384 × 384 RGB image |
| CPU time per image | 28 ms on 1 thread, 15 ms on 4 |

The full accuracy results, thresholds and code are on [the model page](/model/).

## Which license you need

| | Noncommercial | Commercial |
|---|---|---|
| Who it's for | Personal use, research, charities, schools | Companies and paid products |
| Terms | [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0/) | A written agreement |
| Cost | Free | Contact us |
| Products and services | Noncommercial ones only | Yes |
| Formats | All three | All three |

If you aren't sure whether your use is commercial, email us and describe it. We'll tell you.

## How to get a commercial license

Email [contact@nsfwfilter.com](mailto:contact@nsfwfilter.com?subject=Commercial%20license%20for%20explicit-image-classifier) with:

1. What you're building, and who uses it.
2. Where the model will run: in the browser, on device or on your servers.
3. Roughly how many images or users you expect.
4. Whether you'll ship the weights to your customers.

We reply with terms and a price that fit how you'll use it.

## The extension is different

NSFW Filter, the browser extension, is free and open source under GPL-3.0. Anyone can install it, at home or at work, without a license from us. This page is only about using the model in your own software.
