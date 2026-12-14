---
title: "Blur NSFW images in Chrome automatically"
seoTitle: "How to blur NSFW images in Chrome automatically (free)"
date: 2026-05-12T10:00:00+05:30
image: "images/news/blur-nsfw-images-chrome/cover.jpg"
image_alt: "NSFW Filter cover: blur NSFW images in Chrome"
author: "Navendu Pottekkat"
type: "regular"
description: "Blur explicit images in Chrome automatically with NSFW Filter, a free extension. An 11 MB on-device model checks every image. No blocklist, no account."
draft: false
llms: true
related_posts: ["blur-vs-hide-vs-grayscale", "nsfw-image-filter-edge-brave-opera", "how-on-device-nsfw-image-filtering-works"]
---

To blur NSFW images automatically in Chrome, install [NSFW Filter](https://chromewebstore.google.com/detail/nsfw-filter/kmgagnlkckiamnenbpigfaljmanlbbhh). It hides every image on a page until a model in your browser checks it, then blurs the explicit ones and shows the rest. There's no blocklist to maintain and no account to create.

The rest of this post covers what happens after you click install, and what you can change.

## Setup

1. Open the [NSFW Filter listing on the Chrome Web Store](https://chromewebstore.google.com/detail/nsfw-filter/kmgagnlkckiamnenbpigfaljmanlbbhh).
2. Click **Add to Chrome**, then **Add extension**.
3. Reload any tabs you already had open. New pages are filtered from the start.

That's it. Blur is the default effect and the default strictness is 55, which blocks nudity and sex without touching most everyday photos.

The model ships inside the extension, so there's nothing else to download and nothing to sign in to.

{{< chrome-cta >}}

## How it works without a blocklist

Most blockers match the URL against a list of adult sites. That fails the moment an explicit image shows up on a site the list doesn't cover, which is most of the internet: a Reddit thread, a news comment section, an image search.

NSFW Filter doesn't care which site you're on. When a page loads, every image starts hidden. Each one goes to [our own model](/model/), an 11 MB Vision Transformer that runs in the browser, and comes back as safe or explicit. Safe images are revealed. Explicit ones get the effect you picked.

Because images are hidden first, an explicit image doesn't flash on screen while it's being checked. On a slow connection the extension waits up to 10 seconds for an image to load before deciding, instead of letting it through unchecked.

Animated GIF, WebP, APNG and AVIF images are checked frame by frame. Up to 8 frames are sampled, and the image is blocked if any of them is explicit.

The model runs on your GPU through WebGL and falls back to the CPU (WebAssembly) on machines without one. Either way, no image leaves your browser. [How on-device NSFW image filtering works](/news/how-on-device-nsfw-image-filtering-works/) goes into the details.

## How well it blurs

On a test set of 7,951 random web photos that the model never saw during training, the default setting blocked 96.4% of the explicit ones and 0.6% of the safe ones. For drawings and anime it blocked 97.6% of explicit images and 3.7% of safe ones. The [v3.2.0 release notes](/news/v3.2.0/) have the full comparison with the previous model.

It won't be perfect. Some explicit images will get through and some safe ones will get blurred, which is what the strictness slider is for.

## Changing the effect and strictness

Click the NSFW Filter icon in the toolbar to open the popup. Everything you change there applies to open tabs immediately, no reload needed.

- **Filter effect**: Blur (the default), Gray, or Hide. Blur keeps the page layout and tells you something was there. Gray removes the color but leaves the image visible. Hide leaves an empty space.
- **Filter strictness**: a slider from Lenient to Strict, 55 by default. Lingerie, swimwear and cleavage mostly pass at the default. Move it toward Strict if you want those blurred too.
- **Allow this site**: turns filtering off for the site in the current tab. **Manage allowed sites** opens the full list. An entry covers its subdomains, so `example.com` also covers `www.example.com`.
- **Protection**: pauses filtering everywhere without uninstalling.

[Blur, gray, or hide](/news/blur-vs-hide-vs-grayscale/) goes through when each effect fits.

## Other browsers and sites

NSFW Filter runs on any Chromium browser, so the same Chrome Web Store install works on [Edge, Brave, Opera and Vivaldi](/news/nsfw-image-filter-edge-brave-opera/). It doesn't run on Firefox or Safari.

It also covers sites with their own NSFW toggles. [Blurring NSFW on Reddit and X](/news/blur-nsfw-reddit-twitter/) explains why that's useful even if you've already set those up.

## What it doesn't do

NSFW Filter blurs images and videos. It doesn't filter text and doesn't block sites. It isn't an accountability app and doesn't report what you browse to anyone. If the problem is explicit images showing up where you didn't expect them, this handles it.

The extension is free and open source (GPL-3.0), and the model is free for personal use.

{{< chrome-cta label="Add NSFW Filter to Chrome" >}}

## Frequently asked questions

### How do I blur NSFW images in Chrome?

Install NSFW Filter from the Chrome Web Store. It starts working right away: every image stays hidden until a model running in your browser checks it, explicit images get blurred, and safe ones are shown. You don't need an account or any setup.

### Does NSFW Filter work on every website?

Yes. It checks the images on whatever page you're on, including social feeds, forums, image search and images embedded from other sites. You can turn it off for sites you trust with the Allow this site switch.

### Do I have to maintain a blocklist?

No. NSFW Filter looks at each image instead of matching URLs against a list, so there's nothing to maintain, and it works on sites it has never seen.

### Does NSFW Filter blur videos and GIFs?

Yes. Animated GIF, WebP, APNG and AVIF images are checked frame by frame and blocked if any sampled frame is explicit. Videos stay hidden until their poster is checked, then a frame is checked about every 10 seconds of playback.
