---
title: "Blur NSFW images in Chrome automatically"
seoTitle: "How to blur NSFW images in Chrome automatically"
date: 2026-05-12T10:00:00+05:30
image: "images/news/blur-nsfw-images-chrome/cover.jpg"
image_alt: "Blur NSFW images in Chrome, beside the NSFW Filter popup open from the Chrome toolbar over blurred images"
type: "regular"
description: "Install NSFW Filter and Chrome blurs explicit images on every site. An 11 MB model checks each image on your computer. It needs no account or blocklist."
draft: false
llms: true
related_posts: ["blur-vs-hide-vs-grayscale", "nsfw-image-filter-edge-brave-opera", "how-on-device-nsfw-image-filtering-works"]
---

To blur NSFW images in Chrome automatically, install [NSFW Filter](https://chromewebstore.google.com/detail/nsfw-filter/kmgagnlkckiamnenbpigfaljmanlbbhh). It hides each image until a model in your browser has checked it. Then it shows the safe ones and blurs the explicit ones.

## Installing NSFW Filter in Chrome

Installing takes three steps:

1. Open the [NSFW Filter listing](https://chromewebstore.google.com/detail/nsfw-filter/kmgagnlkckiamnenbpigfaljmanlbbhh).
2. Click **Add to Chrome**, then **Add extension**.
3. Reload any tabs that were already open.

Blur is the default effect, and the default strictness of 55 blocks nudity and sex. The model ships inside the extension. There's nothing else to download and no account to make.

{{< chrome-cta >}}

## How it blurs NSFW images

Most blockers check the address against a list of adult sites. An explicit image on a site that isn't on the list, like a Reddit thread or a comment section, gets through.

NSFW Filter checks the image, on any site. Every image starts hidden and goes to [our model](/model/), an 11 MB Vision Transformer that runs in the browser. Safe images are shown. Explicit ones get the effect you picked.

Images stay hidden until they're checked. The extension waits up to 10 seconds for a slow image to load. One that still hasn't loaded by then is shown unchecked.

Animated GIF, WebP, APNG and AVIF images are checked frame by frame. A video stays hidden until its poster is checked, then a frame is checked about every 10 seconds while it plays.

The model runs on the GPU through WebGL, or on the CPU through WebAssembly when WebGL isn't available. No image leaves your computer. [How on-device NSFW image filtering works](/news/how-on-device-nsfw-image-filtering-works/) has the details.

## Accuracy

On our [benchmark](/model/#in-the-extension), the default strictness blocked {{< bench "explicit_web" >}} of explicit web images and {{< bench "safe_web" >}} of safe ones. On drawings it blocked {{< bench "explicit_drawings" >}} of explicit ones and {{< bench "general_drawings" >}} of general ones. {{< bench "caveat" >}}

Some explicit images will get through, and some safe ones will be blurred. To show a safe image that was blurred, right-click it and pick **Unhide this (NSFW Filter)**.

## Settings

Click the NSFW Filter icon in the toolbar to open the popup. Changes apply to open tabs without a reload.

- **Filter effect**: Blur, Gray or Hide. [Blur, gray or hide](/news/blur-vs-hide-vs-grayscale/) covers when each one fits.
- **Filter strictness**: a slider from Lenient to Strict, 55 by default. Lingerie and swimwear mostly pass at 55. Move it toward Strict to blur those too.
- **Allow this site**: turns filtering off for the site in the current tab. **Manage allowed sites** opens the full list. An entry covers its subdomains, so `example.com` also covers `www.example.com`.
- **Protection**: turns filtering off everywhere until you switch it back on.

The same install works in [Edge, Brave, Opera and Vivaldi](/news/nsfw-image-filter-edge-brave-opera/). It doesn't run in Firefox or Safari.

## Limits

It doesn't filter text. Since [v3.4.0](/news/v3.4.0/) it also blocks known adult sites, which you can switch off. It isn't an accountability app and doesn't tell anyone what you look at.

The extension is free and open source under GPL-3.0. The model is free for personal use.

{{< chrome-cta >}}

## Frequently asked questions

### How do I blur NSFW images in Chrome?

Install NSFW Filter. Each image stays hidden until a model in your browser checks it. Safe images are then shown and explicit ones are blurred. It needs no account or setup.

### Does it work on every website?

Yes. It checks the images on whatever page you're on, including feeds, forums, image search and images embedded from other sites. To turn it off for a site you trust, use the Allow this site switch.

### Do I have to maintain a blocklist?

Not for images. NSFW Filter checks each image itself, so it works on sites it has never seen. Since v3.4.0 it also blocks over 200,000 known adult sites from a list built into the extension.

### Does it blur GIFs and videos?

Yes. Animated GIF, WebP, APNG and AVIF images are checked frame by frame and blocked if any sampled frame is explicit. A video stays hidden until its poster is checked, then a frame is checked about every 10 seconds while it plays.
