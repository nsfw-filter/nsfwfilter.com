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
