---
title: "Blur NSFW images on Reddit and X"
seoTitle: "How to blur NSFW images on Reddit and X (Twitter)"
date: 2026-06-09T13:00:00+05:30
image: "images/news/blur-nsfw-reddit-twitter/cover.jpg"
image_alt: "A strip of film with ordinary photos, one blurred and crossed out in red, under the words Blur NSFW images on Reddit and X"
type: "regular"
description: "Reddit and X only blur posts someone marked NSFW. NSFW Filter checks every image on your device and blurs explicit ones, marked or not, logged in or not."
draft: false
related_posts: ["blur-nsfw-images-chrome", "nsfw-filter-vs-safesearch", "blur-vs-hide-vs-grayscale"]
---

To blur NSFW images on Reddit and X, install [NSFW Filter](https://chromewebstore.google.com/detail/nsfw-filter/kmgagnlkckiamnenbpigfaljmanlbbhh). It checks every image on the page with a model in your browser and blurs the explicit ones, whether or not the post was marked NSFW.

## The built-in settings depend on labels

Reddit can blur posts marked NSFW, and X can hide media marked sensitive. Turn both on. But each one only acts on a label, so a post nobody marked shows up as is.

They're also tied to your account. Log out, open a private window, or use someone else's computer, and you're back to the defaults.

{{< chrome-cta >}}

## Checking the image instead

NSFW Filter doesn't ask the site what an image is. Every image starts hidden, and [our 11 MB model](/model/) checks it on your device. Safe images are shown. Explicit ones are blurred, or grayed out or hidden if you prefer. Nothing is shown before it's checked, so nothing flashes past while you scroll.

That works the same on any site:

- **Reddit**: images in posts, crossposts and comments, marked NSFW or not, logged in or not.
- **X**: images in posts, replies and quoted posts, marked sensitive or not.
- **Google Images**: explicit thumbnails that SafeSearch lets through. [SafeSearch isn't enough](/news/nsfw-filter-vs-safesearch/) explains the gap.

Infinite scroll is fine, because new images are checked as they're added to the page. Animated GIF, WebP, APNG and AVIF images are checked frame by frame. A video stays hidden until its poster is checked, then a frame is checked about every 10 seconds while it plays.

## How often it's right

On photos it had never seen, the default strictness blocked 96.4% of explicit ones and 0.6% of safe ones. On drawings it blocked 97.6% of explicit ones and 3.7% of safe ones, so ordinary anime and fan art in your feed gets through.

The default blocks nudity and sex. Lingerie and swimwear mostly pass. To blur those too, move **Filter strictness** toward Strict in the popup.

## Settings

Open the popup from the toolbar icon. **Filter effect** and **Filter strictness** apply to every site at once, and to open tabs without a reload. To skip a site you trust, open it and turn on **Allow this site**. [Blur, gray or hide](/news/blur-vs-hide-vs-grayscale/) helps you pick an effect.

There's no account, no image is sent anywhere, and nothing reports what you browse. The extension is free and open source, and it runs in Chrome, [Edge, Brave, Opera and Vivaldi](/news/nsfw-image-filter-edge-brave-opera/). The [Chrome guide](/news/blur-nsfw-images-chrome/) walks through the install.

{{< chrome-cta label="Blur NSFW images everywhere" >}}

## Frequently asked questions

### How do I blur NSFW images on Reddit?

Install NSFW Filter. It checks every image on the page in your browser and blurs the explicit ones, so it covers posts, crossposts and comments without relying on Reddit's NSFW label.

### How do I blur sensitive media on X (Twitter)?

X's setting only hides media marked sensitive. NSFW Filter checks the images themselves on your device and blurs the explicit ones whether or not they were marked.

### Can one extension cover Reddit and X at the same time?

Yes. NSFW Filter checks the images on the page instead of reading each site's settings, so the same extension and settings cover Reddit, X, Google Images and every other site.

### Does it work if I'm not logged in?

Yes. It reads the images on the page, so it doesn't depend on an account or a per-site setting.
