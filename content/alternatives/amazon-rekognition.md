---
title: "Amazon Rekognition alternative"
seoTitle: "Amazon Rekognition alternative for NSFW image moderation"
description: "Rekognition charges by the image. explicit-image-classifier runs on your own hardware for $3,000 once per company, with no per-image fees."
blurb: "$1.00 per 1,000 images for the first million each month, and each image goes to AWS."
subtitle: "Rekognition charges per image and needs each one uploaded. Our model runs on your hardware for $3,000 once."
type: "page"
weight: 1
---

<div class="cta-row">
{{< btn href="/evaluation-terms/" label="Try it free for 10 days" icon="hourglass" kind="primary" >}}
{{< btn href="/demo/" label="Try the demo" icon="image-up" >}}
</div>

## Cost at your volume

{{< cost-calc vendor="rekognition" volume="1000000" >}}

Below about 250,000 images a month, Rekognition costs less than $3,000 a year.

## How they differ

| | Amazon Rekognition | explicit-image-classifier v6 |
|---|---|---|
| Price | $0.001 per image for the first 1M a month, then $0.0008, $0.0006 and $0.00025 at higher volumes | [$3,000 once per company](/licensing/), any number of images |
| Your images | Uploaded to AWS | Stay on your servers or your users' devices |
| Detects | Explicit and suggestive nudity, violence, drugs, alcohol, gambling, hate symbols and rude gestures | Sexually explicit photos and drawings |
| Runs | In Rekognition, over the network | On CPU, GPU or in a browser. 11 MB, 29.5 ms per image on one CPU thread |
| Accuracy | Not tested by us | {{< v6 "explicit_photos" >}} of explicit web photos caught, {{< v6 "safe_random" >}} of safe ones blocked, on a [held-out test](/model/#accuracy) |

We haven't run Rekognition on our test set. Run both on your own images during the [10-day trial](/evaluation-terms/).

## When Rekognition fits better

- You need more than explicit content flagged. v6 doesn't detect violence, drugs or hate symbols.
- You check fewer than 250,000 images a month.
- You don't want to run a model yourself.

## Switch to v6

1. Download v6 from [Hugging Face]({{< param "product.huggingface" >}}) or install [`@nsfwfilter/classifier`](/docs/node-browser/).
2. Replace the Rekognition call with a local `classify()` and one [threshold](/docs/threshold/).
3. Run it on your own images for 10 days, free.
4. [Buy a license](/licensing/) when you ship.

Email [contact@nsfwfilter.com](mailto:contact@nsfwfilter.com) with your current setup and we'll tell you what to change.
