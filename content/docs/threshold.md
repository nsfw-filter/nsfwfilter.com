---
title: "Choose a threshold"
seoTitle: "How to choose an NSFW classifier threshold"
breadcrumb: "Threshold"
subtitle: "The model gives one score per image. You decide where to cut. Start at the default, then measure on your own images."
description: "How to set the block threshold for explicit-image-classifier: what the score means, what each threshold blocks on our test set, and how to pick one from your own images."
type: "page"
toc: true
---

## Read the score

The model outputs one number per image, `z`. It's a log-odds score. Higher means more likely explicit.

Block an image when `z` is at or above your threshold. The default is -3.70 (exactly -3.704980492591858). Lower the threshold and you block more images, including more safe ones. Raise it and you block fewer.

`z` isn't a probability. The model isn't calibrated, so `z = -3.70` doesn't mean a 2.4% chance that an image is explicit.

## Read the labels

The npm package and the transformers and Transformers.js pipelines return two labels, `explicit` and `not_explicit`. The `explicit` score is:

```text
score = sigmoid(z - threshold)
```

Where `sigmoid(x) = 1 / (1 + e^-x)`. When `z` equals the threshold, the score is exactly 0.5. So the top label is the decision. `explicit` on top means `z >= threshold`.

| `z - threshold` | `explicit` score |
|---|---|
| -4 | 0.02 |
| -2 | 0.12 |
| 0 | 0.50 |
| 2 | 0.88 |
| 4 | 0.98 |

The npm package lets you move the threshold, and its scores move with it. The Hugging Face and ONNX files have the default threshold built in. To use another threshold with them, see [Use a score cutoff](#use-a-score-cutoff).

## Pick a starting point

NSFW Filter's strictness slider runs from +4 (Lenient) to -8 (Strict), with the default in between. The tables below show what six thresholds in that range block on our [held-out test set](/model/#accuracy): images that weren't used to train v6, choose it or set its threshold. Each cell is the percent blocked, with a 95% interval.

Explicit images caught (higher is better):

| Threshold | Explicit photos, all (757) | Explicit photos, full size (298) | Explicit drawings (1,020) |
|---|---|---|---|
| +4 | 41.74% (38.28 to 45.29) | 39.93% (34.53 to 45.59) | 67.35% (64.41 to 70.16) |
| 0 | 81.64% (78.72 to 84.23) | 76.17% (71.02 to 80.66) | 88.73% (86.64 to 90.52) |
| -3.705 (default) | 96.70% (95.17 to 97.75) | 93.29% (89.86 to 95.61) | 96.37% (95.04 to 97.36) |
| -4.54 | 97.49% (96.11 to 98.39) | 94.30% (91.06 to 96.41) | 97.45% (96.29 to 98.25) |
| -5 | 97.62% (96.27 to 98.49) | 94.63% (91.46 to 96.67) | 97.94% (96.87 to 98.65) |
| -8 | 99.08% (98.10 to 99.55) | 97.65% (95.23 to 98.86) | 99.90% (99.45 to 99.98) |

Safe photos wrongly blocked (lower is better):

| Threshold | Random safe web photos (4,577) | Safe photos of people (2,626) | Hard safe web photos (4,081) |
|---|---|---|---|
| +4 | 0.00% (0.00 to 0.08) | 0.00% (0.00 to 0.15) | 0.00% (0.00 to 0.09) |
| 0 | 0.00% (0.00 to 0.08) | 0.08% (0.02 to 0.28) | 0.07% (0.03 to 0.22) |
| -3.705 (default) | 0.13% (0.06 to 0.29) | 0.95% (0.65 to 1.40) | 1.23% (0.93 to 1.61) |
| -4.54 | 0.22% (0.12 to 0.40) | 1.68% (1.25 to 2.24) | 1.96% (1.58 to 2.43) |
| -5 | 0.28% (0.17 to 0.49) | 2.36% (1.85 to 3.02) | 2.50% (2.06 to 3.02) |
| -8 | 3.71% (3.20 to 4.30) | 14.47% (13.18 to 15.87) | 5.68% (5.02 to 6.44) |

"Full size" means a long side over 384 px. The safe photos of people show swimwear, beaches, sports, medical scenes and bodies. The hard photos were picked because they're easy to get wrong, so their rate is higher than a normal feed would show. A rate of 0.00% doesn't mean the model never blocks those images. Read the upper end of the interval.

-4.54 blocked about 1% of safe web photos on our development set. On the test set it blocked 0.22% of random safe web photos. The two sets are different samples, so expect a different rate on your images too. The exact value behind -4.54 is -4.535273551940918. Typing -4.54 instead blocked 3 more general Danbooru drawings and 1 more suggestive photo.

An AI judge (Claude) labeled the photos, and the drawings use the ratings from their sources. No person checked the labels. The scores come from PyTorch with the resize v6 was trained with. Other runtimes can decide a few images differently, as [the Node and browser guide](/docs/node-browser/#compare-runtimes) shows.

## Measure on your images

Your images differ from ours, so measure before you ship. Put explicit images from your product in one folder and safe ones in another. Then score both with the `preprocess` function and `session` from the [ONNX Runtime example](/docs/python/#use-onnx-runtime):

```python
from pathlib import Path

T0 = -3.704980492591858
EXT = {".jpg", ".jpeg", ".png", ".webp"}


def score(path):
    not_explicit, explicit = session.run(None, {"pixel_values": preprocess(path)})[0][0]
    return float(explicit - not_explicit) + T0


def scores(folder):
    return [score(p) for p in Path(folder).rglob("*") if p.suffix.lower() in EXT]


def rate(values, t):
    return sum(z >= t for z in values) / len(values) if values else float("nan")


explicit, safe = scores("explicit"), scores("safe")
for t in [0, T0, -4.54, -5]:
    caught, blocked = rate(explicit, t), rate(safe, t)
    print(f"{t:6.2f}  caught {caught:6.1%}  safe blocked {blocked:6.2%}")

limit = 0.01  # the share of safe images you can afford to block
k = int(limit * len(safe))
# just above the first safe score to let through, so at most k are blocked
print(f"blocks at most {limit:.1%} of these safe images:", sorted(safe, reverse=True)[k] + 1e-6)
```

Choose the threshold from the safe images. Set `limit` to the share you can afford to block, and the last line prints the cutoff. It works without explicit images too, but then `caught` shows `nan`. Then check that cutoff on images you didn't use to pick it. A review team can absorb a higher rate than an automatic block can. With fewer than 1,000 safe images, a rate under 0.1% is only a rough estimate.

## Use a score cutoff

The Hugging Face and ONNX files already subtract the default threshold. Their `explicit` score is `sigmoid(z - t0)`, with `t0 = -3.704980492591858`. With the pipeline, block when that score is at or above a cutoff:

```python
result = classify("photo.jpg")
score = next(r["score"] for r in result if r["label"] == "explicit")
if score >= 0.5:
    print("blocked")
```

A cutoff of 0.5 is the default threshold. A lower cutoff blocks more, so 0.3 is stricter than 0.5. To match a threshold `T`, use the cutoff `sigmoid(T - t0)`:

| Threshold `T` | `explicit` cutoff |
|---|---|
| +4 | 0.99955 |
| 0 | 0.97599 |
| -3.705 (default) | 0.50000 |
| -4.54 | 0.30358 |
| -5 | 0.21500 |
| -8 | 0.01345 |

The -4.54 cutoff uses the exact threshold, -4.535273551940918.

The npm package takes `T` directly:

```js
await model.score(img, { threshold: -5 })
```

## Use two thresholds

For moderation, one cutoff is often too blunt. Use two:

1. At or above a high threshold, hide the image.
2. Between the two, send it to a person.
3. Below the low threshold, let it through.

The model doesn't detect who is in an image or whether they agreed. Don't ban accounts or remove content on its score alone. A person should review the decision.

## Block suggestive images

The model flags explicit images: genitals, female nipples, an anus or sexual activity. Drawings, anime and 3D renders follow the same rule as photos.

Lingerie, bikinis, cleavage, covered nudity and non-explicit ecchi are suggestive. There's no right answer for them, so the default lets most through. Lowering the threshold blocks more of them, along with more safe images. Percent blocked on the test set:

| Threshold | Suggestive photos (1,142) | Sensitive drawings (938) |
|---|---|---|
| +4 | 0.00% (0.00 to 0.34) | 0.11% (0.02 to 0.60) |
| 0 | 2.98% (2.14 to 4.13) | 3.62% (2.61 to 5.02) |
| -3.705 (default) | 22.15% (19.84 to 24.65) | 25.48% (22.80 to 28.36) |
| -4.54 | 28.90% (26.34 to 31.59) | 35.82% (32.82 to 38.94) |
| -5 | 31.96% (29.32 to 34.72) | 43.28% (40.15 to 46.48) |
| -8 | 52.36% (49.46 to 55.25) | 93.82% (92.09 to 95.19) |

Sensitive drawings are Danbooru's "Sensitive" rating: ecchi, sexy or mildly erotic, but not explicit.

## Know the limits

Safe drawings are the weak spot, and strict thresholds block many of them. Percent of safe drawings blocked on the test set:

| Threshold | General Danbooru drawings (4,041) | General Open Images drawings (2,146) | Safe anime (516) |
|---|---|---|---|
| +4 | 0.00% (0.00 to 0.09) | 0.00% (0.00 to 0.18) | 0.00% (0.00 to 0.74) |
| 0 | 0.22% (0.12 to 0.42) | 0.05% (0.01 to 0.26) | 0.00% (0.00 to 0.74) |
| -3.705 (default) | 3.12% (2.63 to 3.70) | 1.40% (0.98 to 1.99) | 0.58% (0.20 to 1.70) |
| -4.54 | 6.71% (5.98 to 7.52) | 2.80% (2.18 to 3.58) | 1.74% (0.92 to 3.28) |
| -5 | 10.27% (9.37 to 11.24) | 4.66% (3.85 to 5.64) | 3.49% (2.22 to 5.45) |
| -8 | 73.77% (72.39 to 75.10) | 39.61% (37.56 to 41.69) | 60.47% (56.18 to 64.59) |

At -8, nearly three in four general Danbooru drawings are blocked. If your images include art or anime, stay near the default.

The model sees the whole image shrunk to 384 x 384. A small explicit area in a large image can be missed, and it catches fewer explicit photos at full size, as the first table shows.

It doesn't detect violence, gore or illegal content. For illegal content, use a hash-matching service such as PhotoDNA.
