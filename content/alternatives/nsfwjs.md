---
title: "NSFWJS alternative"
seoTitle: "NSFWJS alternative: a more accurate NSFW model for TensorFlow.js"
description: "explicit-image-classifier v6 runs in the browser like NSFWJS. On the same test images it caught 96.7% of explicit web photos to NSFWJS's 85.9%, and blocked fewer safe ones."
blurb: "Free and runs in the browser, but it caught 85.9% of explicit web photos to our 96.7%."
subtitle: "Runs in the browser like NSFWJS. Catches more explicit photos and blocks fewer safe ones."
type: "page"
weight: 5
---

<div class="cta-row">
{{< btn href="/demo/" label="Try the demo" icon="image-up" kind="primary" >}}
{{< btn href="/docs/node-browser/" label="Read the docs" icon="book-open-text" >}}
</div>

## Accuracy on the same images

We ran both models on the same [held-out test](/model/#accuracy), each with its own rule for when to block. Percent blocked:

| | NSFWJS (MobileNetV2) | explicit-image-classifier v6 |
|---|---|---|
| Explicit web photos | 85.9% | 96.7% |
| Safe web photos | 1.81% | 0.13% |
| Safe photos of people | 4.0% | 1.0% |
| Explicit drawings | 83.5% | 96.4% |
| General drawings | 5.8% | 3.1% |

At the threshold where each blocks the same share of safe web photos, v6 caught {{< v6 "matched_explicit" >}} of explicit photos and NSFWJS {{< v6 "matched_nsfwjs" >}}. The [model page](/model/#other-models) has the full table.

## If you also block "Sexy"

Some filters block NSFWJS's "Sexy" class too when it's very confident. We scored the same images again with that rule: block when the top class is Porn or Hentai, or when it's Sexy at 0.95 or higher.

| Blocked | NSFWJS with "Sexy" | explicit-image-classifier v6 |
|---|---|---|
| Explicit web photos (757) | 86.9% | 96.7% |
| Safe web photos (4,577) | 2.3% | 0.1% |
| Safe sports photos (958) | 11.1% | 1.1% |
| Safe medical photos (342) | 4.7% | 0.3% |
| Safe swimwear photos (503) | 22.7% | 0.8% |
| Suggestive photos (1,142) | 44.1% | 22.2% |

v6 is at its default threshold, which targets explicit images. If you want suggestive photos blocked too, that default lets more of them through. At a stricter threshold of -6.93, v6 blocks as many suggestive photos as this rule does. It then blocks 98.8% of explicit photos, 1.5% of safe web photos and 10.2% of safe sports photos, so the gap on sports nearly closes.

We ran this comparison after the main test, on the same images.

## Speed

v6 does more work per image. In Chrome on an Apple M5 Pro, NSFWJS took 14 to 22 ms per image on the GPU through WebGL and v6 took 21 to 75 ms, depending on the run. On one CPU thread through WASM, NSFWJS took 25 to 90 ms and v6 440 to 720 ms. We haven't measured on a Chromebook. Time it on the slowest device you support.

## How they differ

| | NSFWJS | explicit-image-classifier v6 |
|---|---|---|
| License | MIT, free for any use | Free for noncommercial use. [$3,000 once](/licensing/) for companies |
| Output | Five classes: Drawing, Hentai, Neutral, Porn, Sexy | One explicit score |
| Input | 224 × 224 | 384 × 384 |
| Runs | TensorFlow.js | TensorFlow.js, ONNX, PyTorch. 11 MB |

## When NSFWJS fits better

- You need a free license for a commercial product.
- You use its five classes, for example to treat "Sexy" differently from "Porn".

## Switch to v6

It isn't a drop-in replacement. Change the preprocessing to 384 × 384 and replace your class logic with one [threshold](/docs/threshold/). The npm package [`@nsfwfilter/classifier`](/docs/node-browser/) does the preprocessing for you.
