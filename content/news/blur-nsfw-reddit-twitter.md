---
title: "How to blur NSFW images on Reddit and X (Twitter)"
date: 2026-06-09T13:00:00+05:30
image: "images/news/blur-nsfw-reddit-twitter/cover.jpg"
image_alt: "NSFW Filter cover: blur NSFW images on Reddit and X"
author: "Navendu Pottekkat"
type: "regular"
description: "Blur NSFW images on Reddit and X with one free extension. NSFW Filter checks each image on your device, so it doesn't depend on each site's own settings."
draft: false
related_posts: ["blur-nsfw-images-chrome", "nsfw-filter-vs-safesearch", "blur-vs-hide-vs-grayscale"]
---

To blur NSFW images on Reddit and X, install [NSFW Filter](https://chromewebstore.google.com/detail/nsfw-filter/kmgagnlkckiamnenbpigfaljmanlbbhh). It checks every image on the page with a model running in your browser and blurs the explicit ones. One extension covers Reddit, X, Google Images and every other site at once, and it doesn't care how each site's own setting is configured.

## Why the built-in settings aren't enough

Reddit has an NSFW blur. X has a setting to hide media marked as sensitive. Turn both on, but know that both depend on someone labeling the post.

On Reddit, the blur applies to posts marked NSFW. A post in a regular subreddit that nobody tagged shows up unblurred. On X, it's the same story with posts that weren't marked as sensitive.

The settings also live in your account. Log out, open a private window, or browse on someone else's machine, and you're back to the defaults. And every platform has its own version of the setting under its own name, so you end up configuring it in five places.

{{< chrome-cta >}}

## What NSFW Filter does differently

NSFW Filter doesn't ask Reddit or X what an image is. It looks at the image.

When a page loads, every image starts hidden. Each one is checked by [our 11 MB model](/model/) on your device, and only the safe ones are revealed. The explicit ones get blurred (or grayed out, or hidden, if you prefer). Because images stay hidden until they're checked, images don't flash up unchecked while you scroll.

That works the same on every site:

- **Reddit**: images in posts, crossposts and comments get checked whether or not the post was marked NSFW, and whether or not you're logged in.
- **X**: images in posts, replies and quoted posts get checked whether or not they were marked sensitive.
- **Google Images**: explicit thumbnails in the grid get blurred, which catches what SafeSearch misses. [Why SafeSearch isn't enough](/news/nsfw-filter-vs-safesearch/) has more on that.

Infinite scroll is fine. New images are checked as they're added to the page.

Animated GIF, WebP, APNG and AVIF images are checked frame by frame (up to 8 frames, blocked if any frame is explicit). Videos are checked too: the filter looks at the poster, then at a frame about every 10 seconds of playback, and blurs the video if a frame is explicit.

[How on-device NSFW image filtering works](/news/how-on-device-nsfw-image-filtering-works/) explains what happens to each image.

## How accurate it is on feed images

On 7,951 random web photos the model never trained on, the default setting blocked 96.4% of the explicit ones and 0.6% of the safe ones. On drawings, it blocked 97.6% of explicit images and 3.7% of safe ones, so everyday anime and fan art in your feed mostly gets through.

The default blocks nudity and sex. Lingerie, swimwear and cleavage mostly pass. If you want those blurred too, move **Filter strictness** toward Strict in the popup.

## Set it once

Open the popup from the toolbar icon. Pick a **Filter effect** (Blur, Gray or Hide) and a strictness, and they apply to every site right away, without reloading the page.

If there's a site you trust and don't want filtered, open it and turn on **Allow this site**. **Manage allowed sites** opens the full list. [Blur, gray, or hide](/news/blur-vs-hide-vs-grayscale/) covers which effect suits which situation.

NSFW Filter runs entirely on your device. It has no account, sends no images anywhere, and doesn't report what you browse. It's free and open source, and it works on Chrome, [Edge, Brave, Opera and Vivaldi](/news/nsfw-image-filter-edge-brave-opera/). The [Chrome setup guide](/news/blur-nsfw-images-chrome/) walks through the install.

{{< chrome-cta label="Blur NSFW everywhere with NSFW Filter" >}}

## Frequently asked questions

### How do I blur NSFW images on Reddit?

Install NSFW Filter. It checks every image on the page in your browser and blurs the explicit ones, so it covers Reddit posts, crossposts and images from other hosts without relying on Reddit's own NSFW setting.

### How do I blur sensitive media on X (Twitter)?

X has a setting that hides media marked sensitive, but it only works when a post is marked. NSFW Filter checks the images themselves on your device and blurs the explicit ones whether or not they were marked.

### Can one extension blur NSFW on Reddit and X at the same time?

Yes. NSFW Filter classifies images on the page instead of reading each site's setting, so the same extension and the same settings cover Reddit, X, Google Images and every other site.

### Does it work if I'm not logged in?

Yes. NSFW Filter reads the images on the page directly, so it doesn't depend on an account or a per-site setting.
