---
title: "NSFW image filter for Edge, Brave, Opera and Vivaldi"
date: 2026-06-25T12:00:00+05:30
image: "images/news/nsfw-image-filter-edge-brave-opera/cover.jpg"
image_alt: "A strip of film with ordinary photos, one blurred and crossed out in red, under the words Works in Edge, Brave, Opera and Vivaldi"
type: "regular"
description: "NSFW Filter blurs explicit images in Edge, Brave, Opera and Vivaldi, installed from the Chrome Web Store. Free, runs on your device, no account."
draft: false
llms: true
related_posts: ["blur-nsfw-images-chrome", "blur-vs-hide-vs-grayscale", "how-on-device-nsfw-image-filtering-works"]
---

NSFW Filter works in Microsoft Edge, Brave, Opera and Vivaldi as well as Chrome. All four are built on Chromium and can install from the Chrome Web Store, so you add the same extension from the same [listing](https://chromewebstore.google.com/detail/nsfw-filter/kmgagnlkckiamnenbpigfaljmanlbbhh).

## One build for every Chromium browser

Edge, Brave, Opera and Vivaldi look different, but they run on Chromium, the open source project behind Chrome, and they support the same extension APIs. A Manifest V3 extension built for Chrome runs in them unchanged.

So there's no separate Edge or Brave version to look for. Every browser installs the same build and gets updates from the Chrome Web Store.

{{< chrome-cta >}}

## Installing

Open the [NSFW Filter listing](https://chromewebstore.google.com/detail/nsfw-filter/kmgagnlkckiamnenbpigfaljmanlbbhh) in the browser you use, then:

| Browser | What to do |
|---|---|
| Microsoft Edge | Click **Allow extensions from other stores** in the banner, then add the extension |
| Brave | Add it |
| Opera | Follow the banner if Opera asks you to enable Chrome extensions, then add it |
| Vivaldi | Add it |

The button may still say **Add to Chrome**. Clicking it installs into the browser you're using.

Reload any tabs that were already open. To keep the icon in the toolbar, pin it from the browser's extensions menu.

## The same everywhere

Every image starts hidden, gets checked by [our 11 MB model](/model/) on your device, and is shown only if it's safe. Explicit images are blurred by default.

The model runs on the GPU through WebGL and falls back to the CPU through WebAssembly. If you've turned off hardware acceleration in your browser, filtering still works, on the CPU. [How on-device NSFW image filtering works](/news/how-on-device-nsfw-image-filtering-works/) covers both.

The popup has the same settings in every browser:

- **Filter effect**: Blur, Gray or Hide. [Blur, gray or hide](/news/blur-vs-hide-vs-grayscale/) compares them.
- **Filter strictness**: 55 by default, which blocks nudity and sex and lets most lingerie and swimwear through. Move it toward Strict to catch those.
- **Allow this site** and **Manage allowed sites**: for sites you don't want filtered.
- **Protection**: turns filtering off everywhere.

Settings are stored in the browser you installed it in. If you use NSFW Filter in two browsers, set each one up on its own.

There's no account, and no image or browsing data leaves your computer in any of them. To see how it compares with other blockers, read [free NSFW image blockers, compared](/news/free-open-source-nsfw-blocker-comparison/).

## Firefox and Safari

NSFW Filter doesn't run in Firefox or Safari. Both have their own extension stores, and we only ship the Chromium build.

{{< chrome-cta label="Add NSFW Filter to your browser" >}}

## Frequently asked questions

### Does NSFW Filter work in Microsoft Edge?

Yes. Edge is built on Chromium and can install from the Chrome Web Store. Open the NSFW Filter listing in Edge, allow extensions from other stores when Edge asks, and click Add to Chrome.

### Can I use NSFW Filter in Brave, Opera or Vivaldi?

Yes. All three are Chromium browsers and install it from the Chrome Web Store. Opera may ask you to enable Chrome extensions first.

### Does NSFW Filter work in Firefox or Safari?

No. It runs in Chrome, Edge, Brave, Opera and Vivaldi. Firefox and Safari aren't supported.
