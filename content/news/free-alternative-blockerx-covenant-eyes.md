---
title: "A free alternative to BlockerX and Covenant Eyes"
date: 2026-06-14T17:00:00+05:30
image: "images/news/free-alternative-blockerx-covenant-eyes/cover.jpg"
image_alt: "A strip of film with ordinary photos, one blurred and crossed out in red, under the words A free alternative to BlockerX and Covenant Eyes"
type: "regular"
description: "NSFW Filter is a free alternative to BlockerX and Covenant Eyes for blurring explicit images. No account, no reports. What it can replace and what not."
draft: false
related_posts: ["free-open-source-nsfw-blocker-comparison", "nsfw-filter-vs-safesearch", "how-on-device-nsfw-image-filtering-works"]
---

If what you want is explicit images blurred on every site, NSFW Filter is a free alternative to BlockerX and Covenant Eyes. It needs no account and reports nothing to anyone. It doesn't block whole sites, lock itself against uninstalling, or send anything to an accountability partner, so if you rely on those, use it alongside them.

## What BlockerX and Covenant Eyes do

Both are built to help someone stay away from adult content. They block adult sites and make the block hard to switch off, and Covenant Eyes also shares a record of your activity with an accountability partner you choose.

Both are paid or have paid tiers, and both use an account. For recovery with a partner, sending your activity somewhere is the point.

## How NSFW Filter is different

It looks at images, not sites. When a page loads, it hides every image, checks each one with a model in your browser, and shows the safe ones. Explicit images stay blurred, or grayed out or hidden if you prefer.

Because it works on the image, it catches an explicit image on any site, including a forum, a feed or a news page that no blocklist covers. But it won't stop you from opening a site.

Nothing leaves your computer. The code is open source ([GPL-3.0, on GitHub](https://github.com/nsfw-filter/nsfw-filter)), and the model, an [11 MB Vision Transformer we trained](/model/), ships inside the extension. You can read the code and check that nothing about your browsing is sent anywhere. [How on-device filtering works](/news/how-on-device-nsfw-image-filtering-works/) walks through it.

{{< chrome-cta >}}

## What you get

There's no trial and no paid tier. The popup has:

- **Protection**, to turn filtering on or off
- **Filter strictness**, 55 by default, which blocks nudity and sex. Move it toward Strict to also catch lingerie and swimwear.
- **Filter effect**: Blur, Gray or Hide ([which one to pick](/news/blur-vs-hide-vs-grayscale/))
- **Allow this site**, and **Manage allowed sites** for the full list

Changes apply to the open page without a reload. Animated GIF, WebP, APNG and AVIF images are checked frame by frame. A video stays hidden until its poster is checked, then a frame is checked about every 10 seconds while it plays. The [v3.2.0 post](/news/v3.2.0/) has the accuracy numbers.

## Where it falls short

There's no password, and anyone using the browser can turn it off from the popup. It doesn't filter text. It runs in Chrome and Chromium browsers (Edge, Brave, Opera, Vivaldi), not Firefox or Safari, and it does nothing in other apps.

If what keeps you on track is a partner seeing your activity, or a block you can't easily undo, keep the tool that does that. NSFW Filter can sit next to it and catch explicit images on the sites your blocker allows. For other image blockers, read [free NSFW image blockers, compared](/news/free-open-source-nsfw-blocker-comparison/).

{{< chrome-cta label="Get NSFW Filter, free" >}}

## Frequently asked questions

### Is there a free alternative to BlockerX?

For blurring explicit images, yes. NSFW Filter is free, needs no account, and its code is open source. It does a different job from BlockerX: it blurs explicit images on any page with a model on your device instead of blocking sites.

### Does NSFW Filter track my browsing like an accountability app?

No. It checks images on your device and reports nothing to anyone. It doesn't monitor your activity or send it to a partner.

### Can NSFW Filter replace a recovery blocker?

Not on its own. It doesn't block sites, lock itself against uninstalling, or report to a partner, and anyone using the browser can turn it off. Use it as a private image filter alongside a blocker that does those things.

### Is NSFW Filter good for parental controls?

Only as one layer. It blurs explicit images on any site, but it has no password, doesn't block sites or text, and a child can switch it off. On a child's device, pair it with a DNS filter or a parental control app.
