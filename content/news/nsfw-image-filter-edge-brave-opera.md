---
title: "NSFW image filter for Edge, Brave, Opera and Vivaldi"
date: 2026-06-25T12:00:00+05:30
image: "images/news/nsfw-image-filter-edge-brave-opera/cover.jpg"
image_alt: "Edge, Brave, Opera and Vivaldi, beside the logos of Chrome, Edge, Brave, Opera and Vivaldi"
type: "regular"
description: "NSFW Filter blurs explicit images in Edge, Brave, Opera and Vivaldi. It's free, needs no account and runs on your device."
draft: false
llms: true
related_posts: ["blur-nsfw-images-chrome", "blur-vs-hide-vs-grayscale", "how-on-device-nsfw-image-filtering-works"]
---

NSFW Filter is an NSFW image filter for Microsoft Edge, Brave, Opera and Vivaldi as well as Chrome. All four run on Chromium and install the same extension from the same [listing](https://chromewebstore.google.com/detail/nsfw-filter/kmgagnlkckiamnenbpigfaljmanlbbhh).

## One build for Chromium browsers

Edge, Brave, Opera and Vivaldi run on Chromium, the open source project behind Chrome. They support the same extension APIs, and a Manifest V3 extension built for Chrome runs in them unchanged.

There's no separate Edge or Brave version. Every browser installs the same build.

{{< chrome-cta >}}

## Installing in Edge, Brave, Opera and Vivaldi

Open the [NSFW Filter listing](https://chromewebstore.google.com/detail/nsfw-filter/kmgagnlkckiamnenbpigfaljmanlbbhh) in your browser and follow the row for it:

| Browser | What to do |
|---|---|
| Microsoft Edge | Click **Allow extensions from other stores** in the banner, then add the extension |
| Brave | Add it |
| Opera | Follow the banner if Opera asks you to enable Chrome extensions, then add it |
| Vivaldi | Add it |

The button may still say **Add to Chrome**. It installs into the browser you're using.

Reload any tabs that were already open. To keep the icon in the toolbar, pin it from the browser's extensions menu.

## How it filters images

Every image starts hidden. [Our 11 MB model](/model/) checks it on your device, and it's shown only if it's safe. Explicit images are blurred by default.

The model runs on the GPU through WebGL and falls back to the CPU through WebAssembly. Filtering still works with hardware acceleration turned off, on the CPU. [How on-device NSFW image filtering works](/news/how-on-device-nsfw-image-filtering-works/) covers both.

The popup has the same settings in every browser:

- **Filter effect**: Blur, Gray or Hide. [Blur, gray or hide](/news/blur-vs-hide-vs-grayscale/) compares them.
- **Filter strictness**: 55 by default. It blocks nudity and sex and lets most lingerie and swimwear through. Move it toward Strict to catch those.
- **Allow this site** and **Manage allowed sites**: turn filtering off for sites you choose.
- **Protection**: turns filtering off everywhere.

Settings are stored in the browser you installed it in. If you use NSFW Filter in two browsers, set up each one separately.

There's no account, and no image or browsing data leaves your computer in any of these browsers. For other blockers, read [free NSFW image blockers, compared](/news/free-open-source-nsfw-blocker-comparison/).

## Firefox and Safari

NSFW Filter doesn't run in Firefox or Safari. Both have their own extension stores, and we only ship the Chromium build.

{{< chrome-cta >}}

## Frequently asked questions

### Does NSFW Filter work in Microsoft Edge?

Yes. Edge runs on Chromium. Open the NSFW Filter listing in Edge, allow extensions from other stores when Edge asks, and click Add to Chrome.

### Can I use NSFW Filter in Brave, Opera or Vivaldi?

Yes. All three run on Chromium and install it from the same listing. Opera may ask you to enable Chrome extensions first.

### Does NSFW Filter work in Firefox or Safari?

No. It runs in Chrome, Edge, Brave, Opera and Vivaldi. Firefox and Safari aren't supported.
