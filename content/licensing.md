---
title: "License the model"
seoTitle: "Commercial license for an on-device NSFW image model, $3,000 once"
description: "NSFW Filter's image classifier is free for personal projects and research. A commercial version is in training: $3,000 once per company, with a 10-day trial."
subtitle: "The model behind NSFW Filter is free for personal projects and research. A commercial version is in training. It will cost $3,000, paid once per company."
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
| Explicit web images blocked at about 1% false positives | {{< bench "matched_explicit_web" >}} (NSFWJS MobileNetV2Mid: {{< bench "matched_nsfwjs" >}}) on our [benchmark](/model/#accuracy) |
| Formats | TensorFlow.js (11 MB, fp16), ONNX and PyTorch (22 MB, fp32) |
| Input | 384 × 384 RGB image |
| CPU time per image | 29.5 ms on 1 thread, 15.7 ms on 4 |

{{< bench "caveat" >}} These numbers are for the current noncommercial version. The commercial version will publish its own. Full accuracy results, thresholds and code are on [the model page](/model/).

## Price

**$3,000, paid once per company.** The license is perpetual and covers any internal or product use, with two exclusions: you can't redistribute the weights on their own, and you can't resell the model as a hosted API or SDK.

There's no limit on products, users or images. Sales tax is added at checkout where it applies.

| | Noncommercial | Commercial (in training) |
|---|---|---|
| Who it's for | Personal use, research, charities, schools and public bodies | Companies and paid products |
| Price | Free | $3,000 once per company |
| Terms | [PolyForm Noncommercial 1.0.0](https://polyformproject.org/licenses/noncommercial/1.0.0) | [Commercial license](/commercial-license/) |
| Trial | Not needed | [10 days](/evaluation-terms/) |
| Refund | Not needed | [Within 10 days](/refunds/) |

The commercial license and the trial cover the commercial version. They don't cover v4b, the version released in December 2026. If you're unsure whether your use is commercial, email us and describe it.

## What the license covers

- Every product you make and every internal tool you run.
- Shipping the model inside an app, a browser extension, a device or a web page.
- Changing the model, including fine-tuning it on your own images.
- The commercial version, plus every new commercial version we release in the 12 months after you buy. You keep those versions for good.
- Moving the license to the new owner if your company or product is acquired.

## What it doesn't cover

You can't hand out the weights on their own. You can't sell the model as a hosted API or SDK that other companies call. The license can't be transferred except when your company or product is acquired.

If your product is close to one of those lines, [email us](mailto:contact@nsfwfilter.com) before you buy.

## Test it for 10 days

Once the commercial version is out, download it and run it on your own images. A company can do this free for 10 days under the [evaluation terms](/evaluation-terms/). You don't need an account, and you don't need to tell us.

If you need more time, email us and we'll extend it.

## Get the commercial version

The commercial version is still in training, so you can't buy it yet. [Email us](mailto:contact@nsfwfilter.com?subject=Commercial%20version%20of%20explicit-image-classifier) to hear when it's ready.

Once it's out:

1. Test the model on your own images.
2. Read the [commercial license](/commercial-license/). It's the same for every buyer.
3. Pay through Paddle, our reseller and merchant of record. Paddle takes the payment, handles sales tax and sends the invoice.
4. Keep the receipt. It's your proof of license.

There is no license key to install. The license is a contract, and the model files don't check for it.

If it doesn't suit you after all, you have 10 days to get a [full refund](/refunds/).

## Other options

**Falconsai** is free for commercial use under Apache-2.0. If it already catches enough for you, keep it.

**NSFWJS** is free under MIT, runs in the browser and sorts images into five classes. Our model gives one score, so it isn't a drop-in replacement.

**Cloud APIs** such as [Amazon Rekognition](https://aws.amazon.com/rekognition/pricing/) charge for each image and need you to send it to the provider. They cover more, including violence. Choose one if you need that or don't want to run a model.

Results for the models we tested are on [the model page](/model/).

## Questions

### Is my use commercial?

If a company uses the model in its work or its product, yes. Charities, schools and public bodies don't need to pay. If you're unsure, email us and describe it.

### Do you see our images?

No. The model runs on your side and sends us nothing.

### What should we not use it for?

It doesn't detect violence. Don't let it ban accounts without a person reviewing the decision.

### Is the model open source?

No. The weights are downloadable and free for noncommercial use. NSFW Filter, the browser extension, is open source under GPL-3.0.

### Will you sign our contract?

We sell one license at one price, so we can't negotiate terms or fill in long vendor forms. Email us if a specific clause stops you from buying.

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
