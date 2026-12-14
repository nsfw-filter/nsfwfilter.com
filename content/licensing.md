---
title: "License the model"
seoTitle: "Commercial license for an on-device NSFW image model"
description: "License NSFW Filter's 11 MB explicit image classifier for a commercial product. It runs in the browser, on device or on your servers. Free for personal use."
type: "page"
og_image: "images/og/licensing.jpg"
---

The model behind NSFW Filter is free for personal projects and research. Putting it in a commercial product needs a license from us. This page covers what each license allows and how to get one.

<div class="cta-row">
<a class="btn btn-primary plausible-event-name=License+inquiry+click plausible-event-placement=licensing" href="mailto:contact@nsfwfilter.com?subject=Commercial%20license%20for%20explicit-image-classifier">Request a commercial license</a>
<a class="btn btn-ghost" href="/model/">Model details</a>
</div>

## What you get

explicit-image-classifier is a 5.6M-parameter Vision Transformer that flags sexually explicit photos and drawings. As a TensorFlow.js model it's 11 MB, small enough to run in a browser tab, an extension, a mobile app or on your own servers, with no API to call. The images it checks never have to leave your users' devices.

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
| Who it's for | Personal use, research, charities, schools and public bodies | Companies and paid products |
| Terms | [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0/) | A written agreement |
| Cost | Free | Ask us |
| Products and services | Noncommercial ones only | Yes |
| Formats | All three | All three |

If you can't tell whether your use is commercial, email us and describe it. We'll tell you.

## How to get a commercial license

Email [contact@nsfwfilter.com](mailto:contact@nsfwfilter.com?subject=Commercial%20license%20for%20explicit-image-classifier) with:

1. What you're building, and who uses it.
2. Where the model will run: in the browser, on device or on your servers.
3. Roughly how many images or users you expect.
4. Whether you'll ship the weights to your customers.

We'll reply with terms, and a price based on how you'll use it.

## The extension is different

NSFW Filter, the browser extension, is free and open source under GPL-3.0. Anyone can install it, at home or at work, without a license from us. This page is only about using the model in your own software.
