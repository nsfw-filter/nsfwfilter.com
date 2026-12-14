---
title: "SafeSearch isn't enough"
seoTitle: "Why SafeSearch misses explicit images on other sites"
date: 2026-05-28T15:00:00+05:30
image: "images/news/nsfw-filter-vs-safesearch/cover.jpg"
image_alt: "A strip of film with ordinary photos, one blurred and crossed out in red, under the words SafeSearch isn't enough"
type: "regular"
description: "SafeSearch filters Google's results, not the sites you open from them. NSFW Filter checks images on every page, on your device, and blurs explicit ones."
draft: false
related_posts: ["blur-nsfw-images-chrome", "free-open-source-nsfw-blocker-comparison", "blur-nsfw-reddit-twitter"]
---

Google SafeSearch only filters Google's search results. Once you click through to a site, it no longer applies, so explicit images there get past it. NSFW Filter checks the images on every page you open, which covers what SafeSearch can't.

## What SafeSearch covers

SafeSearch works on Google Search, including Google Images. With it on, Google filters or blurs explicit results. If you search images a lot, keep it on.

But it only sees Google's results page. It never sees the website you open from a result, a social feed, or an image another site embeds.

## Why that's most of the web

Explicit images turn up in comment sections, forums, feeds and ads, and on pages that embed them from image hosts. None of that is a search result, so SafeSearch has nothing to act on.

Site settings have a similar limit. Reddit's NSFW blur and X's sensitive-media setting each cover one site, only while you're logged in, and only for posts someone labeled.

{{< chrome-cta >}}

## Checking every image

NSFW Filter works on the images themselves. On every page, it hides each image as it loads, checks it with a model in your browser, and shows it only if it's safe. Explicit images stay blurred, or grayed out or hidden if you prefer. That includes images embedded from other sites.

It reads the pixels instead of trusting a label, so it doesn't matter whether the site has an NSFW setting, whether you're logged in, or whether anyone tagged the post. The model, an [11 MB Vision Transformer we trained](/model/), ships inside the extension, so nothing you browse is uploaded. [How on-device filtering works](/news/how-on-device-nsfw-image-filtering-works/) has the details.

At the default strictness it blocks nudity and sex. Lingerie and swimwear mostly pass. Move **Filter strictness** toward Strict in the popup to catch those too.

## Use both

Keep SafeSearch on for Google, and run NSFW Filter for everything else. They don't get in each other's way.

If most of what you run into is on social sites, see [blurring NSFW images on Reddit and X](/news/blur-nsfw-reddit-twitter/). The [Chrome guide](/news/blur-nsfw-images-chrome/) covers the install, and it works the same in [Edge, Brave, Opera and Vivaldi](/news/nsfw-image-filter-edge-brave-opera/).

{{< chrome-cta label="Filter images on every site" >}}

## Frequently asked questions

### Does SafeSearch block explicit images on all websites?

No. SafeSearch only filters Google's own results, including Google Images. It has no effect on other websites, feeds, forums or embedded images. For those you need a filter that checks the images on every page.

### Why do I still see explicit images with SafeSearch on?

Because SafeSearch stops applying once you leave Google's results. NSFW Filter checks the images on every page you open, on your device, and blurs the explicit ones.

### Can I use SafeSearch and NSFW Filter together?

Yes, and we'd recommend it. SafeSearch keeps explicit results out of Google, and NSFW Filter blurs explicit images on every other site. They don't conflict.
