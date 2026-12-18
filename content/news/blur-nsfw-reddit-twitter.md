---
title: "Blur NSFW images on Reddit and X"
seoTitle: "How to blur NSFW images on Reddit and X (Twitter)"
date: 2026-06-09T13:00:00+05:30
image: "images/news/blur-nsfw-reddit-twitter/cover.jpg"
image_alt: "Blur NSFW images on Reddit and X, beside feed posts with blurred images"
type: "regular"
description: "Reddit and X only blur posts someone marked NSFW. NSFW Filter checks every image on your device and blurs the explicit ones, marked or not."
draft: false
related_posts: ["blur-nsfw-images-chrome", "nsfw-filter-vs-safesearch", "blur-vs-hide-vs-grayscale"]
---

To blur NSFW images on Reddit and X, install [NSFW Filter](https://chromewebstore.google.com/detail/nsfw-filter/kmgagnlkckiamnenbpigfaljmanlbbhh). It checks every image on the page with a model in your browser and blurs the explicit ones. It doesn't matter whether the post was marked NSFW.

## Reddit and X only blur labeled posts

Reddit can blur posts marked NSFW, and X can hide media marked sensitive. Turn both on. Each one only acts on the label, and a post nobody marked shows up as is.

Both settings are tied to your account. In a private window, on someone else's computer, or logged out, you get the defaults.

{{< chrome-cta >}}

## How NSFW Filter blurs images

Every image starts hidden, and [our 11 MB model](/model/) checks it on your device. Safe images are shown. Explicit ones are blurred (or grayed out or hidden, if you change the effect). Images stay hidden until they're checked, and nothing flashes past while you scroll.

It works the same on any site:

- **Reddit**: images in posts, crossposts and comments, marked NSFW or not, logged in or not.
- **X**: images in posts, replies and quoted posts, marked sensitive or not.
- **Google Images**: explicit thumbnails that SafeSearch lets through. [SafeSearch vs NSFW Filter](/news/nsfw-filter-vs-safesearch/) explains the gap.

New images are checked as they're added to the page, which covers infinite scroll. Animated GIF, WebP, APNG and AVIF images are checked frame by frame. A video stays hidden until its poster is checked, then a frame is checked about every 10 seconds while it plays.

## Accuracy on web images and drawings

On our [benchmark](/model/#in-the-extension), the default strictness blocked {{< bench "explicit_web" >}} of explicit web images and {{< bench "safe_web" >}} of safe ones. On drawings it blocked {{< bench "explicit_drawings" >}} of explicit ones and {{< bench "general_drawings" >}} of general ones. {{< bench "caveat" >}} Ordinary anime and fan art in your feed gets through.

The default blocks nudity and sex. Lingerie and swimwear mostly pass. To blur those too, move **Filter strictness** toward Strict in the popup.

## Settings

Open the popup from the toolbar icon. **Filter effect** and **Filter strictness** apply to every site, and to open tabs without a reload. To skip a site you trust, open it and turn on **Allow this site**. [Blur, gray or hide](/news/blur-vs-hide-vs-grayscale/) compares the effects.

There's no account, and no image or browsing data is sent anywhere. The extension is free and open source. It runs in Chrome, [Edge, Brave, Opera and Vivaldi](/news/nsfw-image-filter-edge-brave-opera/), and the [Chrome guide](/news/blur-nsfw-images-chrome/) walks through the install.

{{< chrome-cta >}}

## Frequently asked questions

### How do I blur NSFW images on Reddit?

Install NSFW Filter. It checks every image on the page in your browser and blurs the explicit ones in posts, crossposts and comments. It doesn't rely on Reddit's NSFW label.

### How do I blur sensitive media on X (Twitter)?

X's setting only hides media marked sensitive. NSFW Filter checks the images themselves on your device and blurs the explicit ones, marked or not.

### Can one extension cover Reddit and X at the same time?

Yes. NSFW Filter checks the images on the page and ignores each site's settings. The same extension and settings cover Reddit, X, Google Images and every other site.

### Does it work if I'm not logged in?

Yes. It reads the images on the page and doesn't depend on an account or a per-site setting.
