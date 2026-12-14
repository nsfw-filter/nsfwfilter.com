---
title: "SafeSearch vs NSFW Filter"
seoTitle: "Why SafeSearch misses explicit images on other sites"
date: 2026-05-28T15:00:00+05:30
image: "images/news/nsfw-filter-vs-safesearch/cover.jpg"
image_alt: "SafeSearch vs NSFW Filter, beside a table: SafeSearch covers Google results, NSFW Filter covers every website"
type: "regular"
description: "SafeSearch filters Google's results, not the sites you open from them. NSFW Filter checks the images on every page on your device and blurs explicit ones."
draft: false
related_posts: ["blur-nsfw-images-chrome", "free-open-source-nsfw-blocker-comparison", "blur-nsfw-reddit-twitter"]
---

Google SafeSearch only filters Google's search results. It stops applying once you click through to a site, and explicit images there get past it. NSFW Filter checks the images on every page you open.

## What SafeSearch filters

SafeSearch works on Google Search, including Google Images. With it on, Google filters or blurs explicit results. Keep it on if you search for images a lot.

It only sees Google's results page. It never sees the site you open from a result, a social feed, or an image another site embeds.

## Where SafeSearch stops

Explicit images turn up in comment sections, forums, feeds and ads, and on pages that embed them from image hosts. None of these are search results, and SafeSearch doesn't touch them.

Site settings have a similar limit. Reddit's NSFW blur and X's sensitive-media setting each cover one site. They only work while you're logged in, and only on posts someone labeled.

{{< chrome-cta >}}

## How NSFW Filter checks images

NSFW Filter looks at the images themselves. It hides each image as it loads, checks it with a model in your browser, and shows it if it's safe. Explicit images stay blurred (or grayed out or hidden, if you change the effect). This includes images embedded from other sites.

It reads the pixels and ignores labels. The site's NSFW setting, your login and the post's tags don't change anything. The model, an [11 MB Vision Transformer we trained](/model/), ships inside the extension, and nothing you browse is uploaded. [How on-device filtering works](/news/how-on-device-nsfw-image-filtering-works/) has the details.

At the default strictness it blocks nudity and sex. Lingerie and swimwear mostly pass. To catch those too, move **Filter strictness** toward Strict in the popup.

## Using SafeSearch and NSFW Filter together

Keep SafeSearch on for Google and run NSFW Filter for everything else. They don't conflict.

If most of what you see is on social sites, read [blurring NSFW images on Reddit and X](/news/blur-nsfw-reddit-twitter/). The [Chrome guide](/news/blur-nsfw-images-chrome/) covers the install, and it works the same in [Edge, Brave, Opera and Vivaldi](/news/nsfw-image-filter-edge-brave-opera/).

{{< chrome-cta >}}

## Frequently asked questions

### Does SafeSearch block explicit images on all websites?

No. SafeSearch only filters Google's own results, including Google Images. It has no effect on other websites, feeds, forums or embedded images. Those need a filter that checks the images on each page.

### Why do I still see explicit images with SafeSearch on?

SafeSearch stops applying once you leave Google's results. NSFW Filter checks the images on every page you open, on your device, and blurs the explicit ones.

### Can I use SafeSearch and NSFW Filter together?

Yes, and we recommend it. SafeSearch keeps explicit results out of Google, and NSFW Filter blurs explicit images on every other site. They don't conflict.
