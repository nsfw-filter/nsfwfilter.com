---
title: "NSFW image filter for Edge, Brave, Opera and Vivaldi"
date: 2026-06-25T12:00:00+05:30
image: "images/news/nsfw-image-filter-edge-brave-opera/cover.jpg"
image_alt: "NSFW Filter cover: NSFW image filter for Edge, Brave, Opera and Vivaldi"
author: "Navendu Pottekkat"
type: "regular"
description: "NSFW Filter blocks explicit images in Edge, Brave, Opera and Vivaldi. Install it from the Chrome Web Store in each browser. Free, on-device, no account."
draft: false
llms: true
related_posts: ["blur-nsfw-images-chrome", "blur-vs-hide-vs-grayscale", "how-on-device-nsfw-image-filtering-works"]
---

NSFW Filter works on Microsoft Edge, Brave, Opera and Vivaldi, not only Chrome. All four are built on Chromium and can install extensions from the Chrome Web Store, so you install the same extension from the same [listing](https://chromewebstore.google.com/detail/nsfw-filter/kmgagnlkckiamnenbpigfaljmanlbbhh) and get the same on-device image filtering.

## Why one extension covers all of them

Edge, Brave, Opera and Vivaldi look different, but they all run on Chromium, the open source project behind Chrome. Extensions talk to Chromium's extension APIs, so a Manifest V3 extension built for Chrome runs on the others without changes.

NSFW Filter is one of those. There's no separate Edge or Brave version to look for. Every browser installs the same build from the Chrome Web Store and gets the same updates from there.

{{< chrome-cta >}}

## Installing on each browser

Open the [NSFW Filter listing](https://chromewebstore.google.com/detail/nsfw-filter/kmgagnlkckiamnenbpigfaljmanlbbhh) in the browser you want to use, then:

| Browser | What to do |
|---|---|
| Microsoft Edge | Click **Allow extensions from other stores** in the banner, then add the extension |
| Brave | Add it directly, no extra step |
| Opera | Add it directly. Older guides mention an Install Chrome Extensions add-on, which Opera no longer needs |
| Vivaldi | Add it directly, no extra step |

The button may still say **Add to Chrome** in other browsers. That's expected, and clicking it installs into the browser you're using.

After installing, reload any tabs you already had open. New pages are filtered from the start. If you want the toolbar icon visible, pin it from the browser's extensions menu.

## What you get in every browser

The extension is identical everywhere. Every image starts hidden, gets checked by [our 11 MB model](/model/) on your device, and is revealed only if it's safe. Explicit images are blurred by default.

The model runs on the GPU through WebGL and falls back to the CPU (WebAssembly) if WebGL isn't available. If you've turned off hardware acceleration in your browser's settings, filtering still works, just on the CPU. [How on-device NSFW image filtering works](/news/how-on-device-nsfw-image-filtering-works/) explains both paths.

The popup is the same in every browser too:

- **Filter effect**: Blur, Gray or Hide. [Blur, grayscale, or hide](/news/blur-vs-hide-vs-grayscale/) compares them.
- **Filter strictness**: 55 by default, which blocks nudity and sex but lets most lingerie and swimwear through. Move it toward Strict to catch those.
- **Allow this site** and **Manage allowed sites** for sites you don't want filtered.
- **Protection** to pause filtering.

Settings are stored locally in the browser you installed it on. If you use NSFW Filter in two browsers, set each one up separately.

None of it needs an account, and no image or browsing data leaves your machine in any browser. For how this compares with other blockers, see the [free and open source NSFW blocker comparison](/news/free-open-source-nsfw-blocker-comparison/).

## Firefox and Safari

NSFW Filter doesn't run on Firefox or Safari. Both use their own extension stores and engines, and we only ship the Chromium build. If you're on Firefox or Safari and want NSFW Filter, you'll need a Chromium browser for now.

{{< chrome-cta label="Add NSFW Filter to your browser" >}}

## Frequently asked questions

### Does NSFW Filter work on Microsoft Edge?

Yes. Edge is built on Chromium and can install extensions from the Chrome Web Store. Open the NSFW Filter listing in Edge, allow extensions from other stores when Edge asks, and click Add to Chrome. It works the same as on Chrome.

### Can I use NSFW Filter on Brave, Opera, or Vivaldi?

Yes. All three are Chromium browsers that support Chrome Web Store extensions. Brave, Opera and Vivaldi install it straight from the Chrome Web Store.

### Does NSFW Filter work on Firefox or Safari?

No. NSFW Filter is a Chromium extension, so it runs on Chrome, Edge, Brave, Opera and Vivaldi. Firefox and Safari aren't supported.
