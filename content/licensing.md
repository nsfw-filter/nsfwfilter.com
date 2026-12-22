---
title: "License the model"
seoTitle: "Commercial license for an on-device NSFW image model, $3,000 once"
description: "NSFW Filter's image classifier is free for personal projects and research. Companies license v6 for $3,000 once, with a 10-day trial."
subtitle: "The model behind NSFW Filter is free for personal projects and research. Companies license v6 for $3,000, paid once."
type: "page"
og_image: "images/og/licensing.jpg"
outputs: ["HTML", "markdown"]
---

<div class="cta-row">
{{< buy label="Buy a license" placement="licensing-top" >}}
{{< btn href="/model/" label="See the model" icon="cpu" >}}
</div>

## The model

explicit-image-classifier is a 5.6M-parameter Vision Transformer. It flags sexually explicit photos and drawings. The TensorFlow.js version is 11 MB. It runs in a browser tab, an extension, a mobile app or on your own servers. There's no API to call, and images can stay on your users' devices.

| Spec | explicit-image-classifier v6 |
|---|---|
| Explicit web photos caught | {{< v6 "explicit_photos" >}} at the default, on a [held-out test](/model/#accuracy) |
| Random safe web photos blocked | {{< v6 "safe_random" >}} |
| Safe photos of people blocked | {{< v6 "people" >}} |
| Explicit drawings caught | {{< v6 "explicit_drawings" >}} |
| Formats | TensorFlow.js and ONNX (11 MB, fp16), ONNX, Transformers and timm (22 MB, fp32) |
| Input | 384 × 384 RGB image |
| CPU time per image | 29.5 ms on 1 thread, 15.7 ms on 4 |

Results for nine other models on the same test, and where they do better, are on [the model page](/model/#other-models).

## Price

**$3,000, paid once per company.** The license is perpetual and covers any internal or product use, with two exclusions: you can't redistribute the weights on their own, and you can't resell the model as a hosted API or SDK.

There's no limit on products, users or images. Sales tax is added at checkout where it applies.

| | Noncommercial | Commercial |
|---|---|---|
| Who it's for | Personal use, research, charities, schools and public bodies | Companies and paid products |
| Price | Free | $3,000 once per company |
| Terms | [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0) | [Commercial license](/commercial-license/) |
| Trial | Not needed | [10 days](/evaluation-terms/) |
| Refund | Not needed | [Within 10 days](/refunds/) |

The commercial license and the trial cover v6 and later commercial versions. They don't cover v4b, the earlier version on the `v4b` branch. If you're unsure whether your use is commercial, email us and describe it.

## What the license covers

- Every product you make and every internal tool you run.
- Shipping the model inside an app, a browser extension, a device or a web page.
- Changing the model, including fine-tuning it on your own images.
- v6, plus every new commercial version we release in the 12 months after you buy. You keep those versions for good.
- Moving the license to the new owner if your company or product is acquired.

## What it doesn't cover

You can't hand out the weights on their own. You can't sell the model as a hosted API or SDK that other companies call. The license can't be transferred except when your company or product is acquired.

If your product is close to one of those lines, [email us](mailto:contact@nsfwfilter.com) before you buy.

## Test it for 10 days

Download v6 and run it on your own images. A company can do this free for 10 days under the [evaluation terms](/evaluation-terms/). You don't need an account, and you don't need to tell us.

If you need more time, email us and we'll extend it.

## Buy a license

1. Test the model on your own images.
2. Read the [commercial license](/commercial-license/). It's the same for every buyer.
3. Pay through Paddle, our reseller and merchant of record. Add your company name and tax ID at checkout, so the license and invoice name your company. Paddle takes the payment, handles sales tax and sends the invoice.
4. Keep the receipt. We also email you a confirmation that names your company, the license version and the model version.

<div class="cta-row">
{{< buy label="Buy a license, $3,000" placement="licensing-buy" >}}
{{< btn href="mailto:contact@nsfwfilter.com?subject=Commercial%20license%20for%20explicit-image-classifier" label="Email us" icon="mail" class="plausible-event-name=License+inquiry+click plausible-event-placement=licensing" >}}
</div>

There is no license key to install. The license is a contract, and the model files don't check for it.

If it doesn't suit you after all, you have 10 days to get a [full refund](/refunds/).

## Other options

**Freepik's model** is free for commercial use under MIT. On our test it catches more full-size explicit photos than v6 and blocks fewer general drawings. It blocks more safe photos of people. Try it before you buy.

**Falconsai** is free for commercial use under Apache-2.0. If it already catches enough for you, keep it.

**NSFWJS** is free under MIT, runs in the browser and sorts images into five classes. Our model gives one score, so it isn't a drop-in replacement.

**Cloud APIs** such as [Amazon Rekognition](https://aws.amazon.com/rekognition/pricing/) charge for each image and need you to send it to the provider. They cover more, including violence. Choose one if you need that or don't want to run a model. The [cost calculator](/cost-calculator/) compares their prices with the license at your volume, and the [alternatives pages](/alternatives/) compare each one.

Results for the models we tested are on [the model page](/model/#other-models).

## Questions

### Is my use commercial?

If a company uses the model in its work or its product, yes. Charities, schools and public bodies don't need to pay. If you're unsure, email us and describe it.

### Do you see our images?

No. The model runs on your side and sends us nothing.

### What should we not use it for?

It doesn't detect violence. Don't let it ban accounts without a person reviewing the decision.

### Is the model open source?

No. The weights are downloadable and free for noncommercial use. NSFW Filter, the browser extension, is open source under GPL-3.0.

### Can we buy through procurement?

Yes. Paddle is our merchant of record, so your vendor is Paddle and the invoice comes from Paddle. If you can't pay by card, email us and we'll have Paddle send an invoice you can pay by bank transfer, with your purchase order number on it. We'll also fill in a short security questionnaire, and we can send a one-page summary of how data flows and how the model is built and shipped.

### How do we get support?

Email [contact@nsfwfilter.com](mailto:contact@nsfwfilter.com). We reply within one business day, Monday to Friday, 9 AM to 6 PM India time (UTC+5:30). Support covers setup, thresholds and questions about the license.

### Do you need a data processing agreement?

No. The model runs on your side, so we never process your data. The [sub-processors page](/subprocessors/) lists the companies that handle website and order data.

### Will you sign our contract?

Every buyer gets the same license at the same price, so we don't sign separate contracts. The license is short, so your counsel can review it quickly. If a specific clause stops you from buying, email us and tell us which one.

### Can you help us switch?

Email us your current setup and we'll tell you what to change.

### Does it help with the US TAKE IT DOWN Act?

It helps with one step. The act gives covered platforms [48 hours](https://www.congress.gov/119/plaws/publ12/PLAW-119publ12.htm) after a valid request to remove an intimate image shared without consent, and to look for known copies. The model can put likely explicit images first in your review queue. It can't tell who is in an image, whether they agreed, or whether two images match.

### Does it help with India's IT Rules?

It helps you sort complaints faster. Since February 2026, [rule 3(2)(b)](https://www.meity.gov.in/static/uploads/2025/10/065b6deb585441b5ccdf8be42502a49c.pdf) gives intermediaries two hours after a complaint to act on content such as nudity or morphed images of the person complaining. The model flags nudity. It doesn't detect morphed or AI-made images.

### Does it help with App Store review?

It helps with one part. Apple's [guideline 1.2](https://developer.apple.com/app-store/review/guidelines/#user-generated-content) asks apps with user content for a way to filter objectionable material before it's posted. The model can check images at upload. You still need reporting, blocking and contact details.

### Does it help with Google Play's user content policy?

It helps with image moderation. [Google Play](https://support.google.com/googleplay/android-developer/answer/9876937) asks for ongoing moderation, and for incidental sexual content to be hidden by default. The model can decide which images to hide. It doesn't cover the policy's terms of use or reporting parts.

### Does it help with patient images?

It helps you keep them on systems you control. Under [HIPAA's definitions](https://www.ecfr.gov/current/title-45/section-160.103), a vendor that receives or stores protected health information for you can be a business associate. We don't receive any of your images. Ask your own counsel what else applies to you.

## The extension needs no license

NSFW Filter, the browser extension, is free and open source under GPL-3.0. Anyone can install it, at home or at work. This page only covers using the model in your own software.

## The commercial release

The current commercial release is **explicit-image-classifier v6**, on the `v6` branch of [nsfw-filter/explicit-image-classifier](https://huggingface.co/nsfw-filter/explicit-image-classifier/tree/v6) at commit `34d6b4326c9c8e76b0dc9171dda7a97c1245fc21`. Later commits on the branch don't change the model files. They update the model card, and [`8886605`](https://huggingface.co/nsfw-filter/explicit-image-classifier/commit/8886605ab70ca059eef35e1035eb7aa4b3fa73be) makes the example `preprocess.mjs` put transparent images on white. The matching npm package is `@nsfwfilter/classifier` 0.2.1, with the same TensorFlow.js files. SHA-256 checksums of its model files:

| File | SHA-256 |
|---|---|
| `model.safetensors` | `8a42ddd1be2a364633c22c3341d1bd42cce6029597053b3c7ea14e875c393498` |
| `onnx/model.onnx` | `beb22c349eb59f4f12b22bc3ec1678080f4183ecd319a02743d968504f6ad8a7` |
| `onnx/model_fp16.onnx` | `ed1dbd1f3b0ab11080441d9ee5921d55884f04be79b532987237cbe54a47eec9` |
| `timm/model.safetensors` | `cf67ab2de2569a5efd421fe7d967d584873774a5b9344a1ba4040c7858d0a91c` |
| `tfjs/model.json` | `e85f88bde9a1e179762def027be7b08bae0178dad7e3ad553036e69f5ec43ed2` |
| `tfjs/group1-shard1of3.bin` | `8929f056e88358be1deb23598db75403562c2dfc90af6a022fd8e9558833b765` |
| `tfjs/group1-shard2of3.bin` | `543729b3b73c07ca3a6290eaf1c3121be436bc832d99cb27c3178c2210d597b3` |
| `tfjs/group1-shard3of3.bin` | `568529361afa4ac06125bc14277107f5585f6fe5325cd73b4fc8345fe7ffcba4` |
