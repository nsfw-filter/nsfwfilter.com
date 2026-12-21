---
title: "Google Cloud Vision SafeSearch alternative"
seoTitle: "Google Cloud Vision SafeSearch alternative for NSFW image moderation"
description: "SafeSearch charges by the image. explicit-image-classifier runs on your own hardware for $3,000 once per company, with no per-image fees."
blurb: "$1.50 per 1,000 images after the first 1,000 each month, and each image goes to Google."
subtitle: "SafeSearch charges per image and needs each one uploaded. Our model runs on your hardware for $3,000 once."
type: "page"
weight: 2
---

<div class="cta-row">
{{< btn href="/evaluation-terms/" label="Try it free for 10 days" icon="hourglass" kind="primary" >}}
{{< btn href="/demo/" label="Try the demo" icon="image-up" >}}
</div>

## Cost at your volume

{{< cost-calc vendor="google" volume="1000000" >}}

Below about 167,000 images a month, SafeSearch costs less than $3,000 a year.

## How they differ

| | Google Cloud Vision SafeSearch | explicit-image-classifier v6 |
|---|---|---|
| Price | $1.50 per 1,000 images after 1,000 free a month, $0.60 per 1,000 above 5M | [$3,000 once per company](/licensing/), any number of images |
| Your images | Uploaded to Google Cloud | Stay on your servers or your users' devices |
| Detects | Adult, racy, violence, medical and spoof, each as a likelihood | Sexually explicit photos and drawings |
| Runs | In SafeSearch, over the network | On CPU, GPU or in a browser. 11 MB, 29.5 ms per image on one CPU thread |
| Accuracy | Not tested by us | {{< v6 "explicit_photos" >}} of explicit web photos caught, {{< v6 "safe_random" >}} of safe ones blocked, on a [held-out test](/model/#accuracy) |

We haven't run SafeSearch on our test set. Run both on your own images during the [10-day trial](/evaluation-terms/).

## When SafeSearch fits better

- You need more than explicit content flagged. v6 doesn't detect violence or medical content.
- You check fewer than 167,000 images a month.
- You don't want to run a model yourself.

## Switch to v6

1. Download v6 from [Hugging Face]({{< param "product.huggingface" >}}) or install [`@nsfwfilter/classifier`](/docs/node-browser/).
2. Replace the SafeSearch call with a local `classify()` and one [threshold](/docs/threshold/).
3. Run it on your own images for 10 days, free.
4. [Buy a license](/licensing/) when you ship.

Email [contact@nsfwfilter.com](mailto:contact@nsfwfilter.com) with your current setup and we'll tell you what to change.
