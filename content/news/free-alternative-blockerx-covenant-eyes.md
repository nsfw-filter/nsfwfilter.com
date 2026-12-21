---
title: "A free alternative to BlockerX and Covenant Eyes"
date: 2026-06-14T17:00:00+05:30
image: "images/news/free-alternative-blockerx-covenant-eyes/cover.jpg"
image_alt: "A free alternative to BlockerX and Covenant Eyes, beside a card showing NSFW Filter at $0 under GPL-3.0"
type: "regular"
description: "NSFW Filter is a free alternative to BlockerX and Covenant Eyes for blurring explicit images. It needs no account and sends no reports."
draft: false
related_posts: ["free-open-source-nsfw-blocker-comparison", "nsfw-filter-vs-safesearch", "how-on-device-nsfw-image-filtering-works"]
---

NSFW Filter is a free alternative to BlockerX and Covenant Eyes if you want explicit images blurred on every site. It needs no account and reports nothing to anyone. Since [v3.4.0](/news/v3.4.0/) it also blocks over 200,000 adult sites. It doesn't lock itself against uninstalling or send anything to an accountability partner. If you rely on those, use it alongside them.

## What BlockerX and Covenant Eyes do

Both help people stay away from adult content. They block adult sites and make the block hard to switch off. Covenant Eyes also shares a record of your activity with an accountability partner you choose.

Both are paid or have paid tiers, and both use an account. For recovery with a partner, sending your activity somewhere is the point.

## How NSFW Filter blocks images

NSFW Filter checks images and leaves sites alone. When a page loads, it hides every image, checks each one with a model in your browser, and shows the safe ones. Explicit images stay blurred (or grayed out or hidden, if you change the effect).

It catches an explicit image on any site, including a forum, a feed or a news page that no blocklist covers. It won't stop you from opening a site.

Nothing leaves your computer. The code is open source ([GPL-3.0, on GitHub](https://github.com/nsfw-filter/nsfw-filter)), and the model, an [11 MB Vision Transformer we trained](/model/), ships inside the extension. You can read the code and confirm that nothing about your browsing is sent anywhere. [How on-device filtering works](/news/how-on-device-nsfw-image-filtering-works/) walks through it.

{{< chrome-cta >}}

## Settings

There's no trial and no paid tier. The popup has these settings:

- **Protection**: turns filtering on or off.
- **Filter strictness**: 55 by default, which blocks nudity and sex. Move it toward Strict to also catch lingerie and swimwear.
- **Filter effect**: Blur, Gray or Hide ([which one to pick](/news/blur-vs-hide-vs-grayscale/)).
- **Allow this site**: turns filtering off for the current site. **Manage allowed sites** opens the full list.

Changes apply to the open page without a reload. Animated GIF, WebP, APNG and AVIF images are checked frame by frame. A video stays hidden until its poster is checked, then a frame is checked about every 10 seconds while it plays. The [model page](/model/#accuracy) has the accuracy numbers.

## Limits

There's no password, and anyone using the browser can turn it off from the popup. It doesn't filter text. It runs in Chrome and Chromium browsers (Edge, Brave, Opera, Vivaldi), not Firefox or Safari, and it does nothing in other apps.

If a partner seeing your activity or a hard-to-undo block keeps you on track, keep the tool that does that. NSFW Filter can run next to it and catch explicit images on the sites your blocker allows. For other image blockers, read [free NSFW image blockers, compared](/news/free-open-source-nsfw-blocker-comparison/).

{{< chrome-cta >}}

## Frequently asked questions

### Is there a free alternative to BlockerX?

For blurring explicit images, yes. NSFW Filter is free, needs no account, and its code is open source. It blurs explicit images on any page with a model on your device, and it blocks known adult sites from a built-in list.

### Does NSFW Filter track my browsing like an accountability app?

No. It checks images on your device and reports nothing to anyone. It doesn't monitor your activity or send it to a partner.

### Can NSFW Filter replace a recovery blocker?

Not on its own. It blocks adult sites, but it doesn't lock itself against uninstalling or report to a partner, and anyone using the browser can turn it off. Use it as a private image filter alongside a blocker that does those things.

### Is NSFW Filter good for parental controls?

Only as one layer. It blurs explicit images on any site, and blocks known adult sites, but it has no password and doesn't filter text. A child can switch it off. On a child's device, pair it with a DNS filter or a parental control app.
