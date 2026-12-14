---
title: "SafeSearch isn't enough: blur explicit images everywhere"
date: 2026-05-28T15:00:00+05:30
image: "images/news/nsfw-filter-vs-safesearch/cover.jpg"
image_alt: "NSFW Filter cover: SafeSearch vs. an on-device image filter"
author: "Navendu Pottekkat"
type: "regular"
description: "SafeSearch only filters Google's search results, not the sites you click through to. Here's how to blur explicit images on every site, on your device."
draft: false
related_posts: ["blur-nsfw-images-chrome", "free-open-source-nsfw-blocker-comparison", "blur-nsfw-reddit-twitter"]
---

Google SafeSearch only filters Google's search results. It does nothing on the sites you click through to. If you have SafeSearch on and still run into explicit images, that's not a bug, it's where SafeSearch stops. To catch images everywhere else, you need something that checks the images on every page. That's the gap NSFW Filter fills.

## What SafeSearch covers

SafeSearch is a filter on Google Search, including Google Images. When it's on, Google keeps explicit results out of what it shows you. If you use Google Images a lot, leave it on.

But it only knows about Google's results page. Click through to a website, open a social feed, or land on a page with an image embedded from somewhere else, and SafeSearch never sees those images.

## Why you can't turn it up to fix this

Most of the web isn't search results. Explicit images turn up in comment sections, forums, feeds and ads, and get embedded from image hosts onto pages about something else entirely. SafeSearch can't touch any of that, because it filters a list of results, not the pages behind them.

Site-level settings have the same kind of limit. Reddit's NSFW blur and X's sensitive-media setting each cover only their own site, and only while you're logged in with the setting on. They also rely on someone labeling the post first.

{{< chrome-cta >}}

## How per-page image filtering fills the gap

NSFW Filter works on the images themselves. On every page you open, it hides each image as it loads, checks it with an AI model running in your browser, and reveals it only if it's safe. Explicit images stay blurred (or grayed out, or hidden). That includes images embedded from third parties.

Because it reads the pixels instead of trusting a site's label, it doesn't matter whether the site has an NSFW setting, whether you're logged in, or whether anyone tagged the post. The model, an [11 MB Vision Transformer we trained](/model/), ships inside the extension, so none of your browsing is uploaded to make this work. [Here's how on-device filtering works](/news/how-on-device-nsfw-image-filtering-works/) if you want the details.

At the default strictness it blocks nudity and sex. Swimwear and lingerie mostly pass. Raise **Filter strictness** in the popup if you want those caught too.

## Use both

Leave SafeSearch on to keep explicit results out of Google, and run NSFW Filter to blur explicit images on every other site. They cover different gaps and don't get in each other's way.

If the images you run into are mostly on social sites, see [how to blur NSFW on Reddit and X](/news/blur-nsfw-reddit-twitter/). To set it up, [follow the two-minute install for Chrome](/news/blur-nsfw-images-chrome/). It also works in [Edge, Brave and Opera](/news/nsfw-image-filter-edge-brave-opera/).

{{< chrome-cta label="Filter images everywhere with NSFW Filter" >}}

## Frequently asked questions

### Does SafeSearch block explicit images on all websites?

No. SafeSearch only filters Google's own search results, including Google Images. It has no effect on other websites, social feeds, forums, or images embedded from third parties. For those you need a filter that checks the images on every page.

### Why do I still see explicit images with SafeSearch on?

Because SafeSearch only covers Google's search results. Once you click through to a site, SafeSearch no longer applies. An on-device image filter like NSFW Filter checks the images on every page you open, not just search.

### Can I use SafeSearch and NSFW Filter together?

Yes, and you should. SafeSearch keeps explicit results out of Google Search, and NSFW Filter blurs explicit images on every other site. They cover different gaps and don't conflict.
