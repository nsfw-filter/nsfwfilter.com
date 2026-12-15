---
title: "License the model"
seoTitle: "Licensing for an on-device NSFW image model"
description: "NSFW Filter's 11 MB NSFW image classifier is free for personal projects and research. A commercial version is in training."
subtitle: "The model behind NSFW Filter is free for personal projects and research. A commercial version is in training. Email us to hear when it's ready."
type: "page"
og_image: "images/og/licensing.jpg"
---

<div class="cta-row">
{{< btn href="mailto:contact@nsfwfilter.com?subject=Commercial%20version%20of%20explicit-image-classifier" label="Email us" icon="mail" kind="primary" class="plausible-event-name=License+inquiry+click plausible-event-placement=licensing" >}}
{{< btn href="/model/" label="See the model" icon="cpu" >}}
</div>

## The model

explicit-image-classifier is a 5.6M-parameter Vision Transformer. It flags sexually explicit photos and drawings. The TensorFlow.js version is 11 MB. It runs in a browser tab, an extension, a mobile app or on your own servers. There's no API to call, and images can stay on your users' devices.

| Spec | explicit-image-classifier |
|---|---|
| Explicit web images blocked at about 1% false positives | {{< bench "matched_explicit_web" >}} (NSFWJS: {{< bench "matched_nsfwjs" >}}) on our [benchmark](/model/#accuracy) |
| Formats | TensorFlow.js (11 MB, fp16), ONNX and PyTorch (22 MB, fp32) |
| Input | 384 × 384 RGB image |
| CPU time per image | 29.5 ms on 1 thread, 15.7 ms on 4 |

{{< bench "caveat" >}} Full accuracy results, thresholds and code are on [the model page](/model/).

## Noncommercial or commercial

| | Noncommercial | The commercial version (in training) |
|---|---|---|
| Who it's for | Personal use, research, charities, schools and public bodies | Companies and paid products |
| Terms | [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0) | A written agreement |
| Cost | Free | Ask us |
| Products and services | Noncommercial ones only | Yes |
| Formats | All three | All three |

If you're unsure whether your use is commercial, email us and describe it.

## Get the commercial version

Email [contact@nsfwfilter.com](mailto:contact@nsfwfilter.com?subject=Commercial%20version%20of%20explicit-image-classifier) with:

1. What you're building, and who uses it.
2. Where the model will run: in the browser, on device or on your servers.
3. Roughly how many images or users you expect.
4. Whether you'll ship the weights to your customers.

We'll reply with terms and a price when it's ready.

## The extension needs no license

NSFW Filter, the browser extension, is free and open source under GPL-3.0. Anyone can install it, at home or at work. This page only covers using the model in your own software.
