---
title: "Azure AI Content Safety alternative"
seoTitle: "Azure AI Content Safety alternative for NSFW image moderation"
description: "Content Safety charges by the image. explicit-image-classifier runs on your own hardware for $3,000 once per company, with no per-image fees."
blurb: "$0.75 per 1,000 images on pay-as-you-go, and each image goes to Microsoft."
subtitle: "Content Safety charges per image and needs each one uploaded. Our model runs on your hardware for $3,000 once."
type: "page"
weight: 3
---

<div class="cta-row">
{{< btn href="/evaluation-terms/" label="Try it free for 10 days" icon="hourglass" kind="primary" >}}
{{< btn href="/demo/" label="Try the demo" icon="image-up" >}}
</div>

## Cost at your volume

{{< cost-calc vendor="azure" volume="1000000" >}}

Below about 333,000 images a month, Content Safety costs less than $3,000 a year.

## How they differ

| | Azure AI Content Safety | explicit-image-classifier v6 |
|---|---|---|
| Price | $0.75 per 1,000 images on the standard plan. Commitment plans are cheaper above 250,000 a month | [$3,000 once per company](/licensing/), any number of images |
| Your images | Uploaded to Azure | Stay on your servers or your users' devices |
| Detects | Sexual, violence, hate and self-harm, each with a severity level | Sexually explicit photos and drawings |
| Runs | In Content Safety, over the network | On CPU, GPU or in a browser. 11 MB, 29.5 ms per image on one CPU thread |
| Accuracy | Not tested by us | {{< v6 "explicit_photos" >}} of explicit web photos caught, {{< v6 "safe_random" >}} of safe ones blocked, on a [held-out test](/model/#accuracy) |

We haven't run Content Safety on our test set. Run both on your own images during the [10-day trial](/evaluation-terms/).

## When Content Safety fits better

- You need more than explicit content flagged. v6 doesn't detect violence or self-harm.
- You check fewer than 333,000 images a month.
- You don't want to run a model yourself.

## Switch to v6

1. Download v6 from [Hugging Face]({{< param "product.huggingface" >}}) or install [`@nsfwfilter/classifier`](/docs/node-browser/).
2. Replace the Content Safety call with a local `classify()` and one [threshold](/docs/threshold/).
3. Run it on your own images for 10 days, free.
4. [Buy a license](/licensing/) when you ship.

Email [contact@nsfwfilter.com](mailto:contact@nsfwfilter.com) with your current setup and we'll tell you what to change.
