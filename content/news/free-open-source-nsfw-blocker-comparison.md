---
title: "Free, open source NSFW image blockers compared"
date: 2026-06-18T11:00:00+05:30
image: "images/news/free-open-source-nsfw-blocker-comparison/cover.jpg"
image_alt: "A strip of film with ordinary photos, one blurred and crossed out in red, under the words Free NSFW image blockers, compared"
type: "regular"
description: "Image blockers and site blockers do different jobs. How NSFW Filter, HaramBlur, BlockerX, Covenant Eyes and SafeSearch differ, and which one you need."
draft: false
llms: true
related_posts: ["free-alternative-blockerx-covenant-eyes", "how-on-device-nsfw-image-filtering-works", "v3.2.0"]
---

NSFW Filter is a free, open source browser extension that blurs explicit images on any site, with a model that runs on your own computer. If that's what you want, install it. Some tools that show up in the same search do a different job, and for some people that job is the right one.

## Image blockers and site blockers

Tools that block adult content come in two kinds.

A site blocker stops whole domains. It checks each address against a list, often through DNS, and refuses the known adult sites. BlockerX, CleanBrowsing and Covenant Eyes work this way. They're made for parents, and for people in recovery who want a site gone and hard to bring back.

An image blocker looks at the pictures. It runs a classifier on every image on the page and hides the explicit ones, whatever site they're on. NSFW Filter, HaramBlur and NSFWBlur work this way. That's what you need when explicit images turn up on sites you'd never block: a feed, an image search, an embed in a news article.

The two barely overlap. A site blocker can't judge one image on a site it allows, and an image blocker won't stop you from opening a site. Plenty of people run one of each.

{{< chrome-cta >}}

## The tools side by side

Features and prices change, so check the ones that matter to you on each tool's own site.

| Tool | What it does | Cost | Source code |
|---|---|---|---|
| NSFW Filter | Blurs, grays or hides explicit images | Free | Open (GPL-3.0) |
| HaramBlur | Blurs images | Free | Open |
| NSFWBlur | Blurs images | Free tier, paid upgrades | Closed |
| BlockerX | Blocks sites | Free tier, paid upgrades | Closed |
| Covenant Eyes | Blocks sites and reports activity to a partner | Paid | Closed |
| Google SafeSearch | Filters Google search results | Free | Closed |

## Why the source code matters

Every image blocker says it runs locally and keeps your browsing private. When the code is closed, you can't check.

NSFW Filter's code is [on GitHub](https://github.com/nsfw-filter/nsfw-filter) under GPL-3.0. Anyone can read what it does with the images it sees: it classifies them in your browser and does nothing else with them. HaramBlur is open source too and also runs on your device. If it suits you better, use it.

The model is a separate piece. [explicit-image-classifier](/model/) is an 11 MB Vision Transformer we trained for the extension. Its weights are on Hugging Face under the PolyForm Noncommercial License, free for personal use and research. That isn't an open source license, because commercial use needs a paid one. If you only use the extension, it makes no difference: the extension is free, and the model ships inside it.

## What NSFW Filter does well

It catches explicit images on any site, including ones no blocklist has heard of. At the default strictness, v3.2.0 blocks 96.4% of explicit photos and 0.6% of safe ones in a test set of 7,951 random web photos. On drawings from Danbooru, it blocks 97.6% of explicit ones and 3.7% of safe ones. The [v3.2.0 post](/news/v3.2.0/) has the full numbers.

The default blocks nudity and sex. Lingerie and swimwear mostly get through. If you want those caught too, move **Filter strictness** toward Strict.

Images are hidden as the page loads and shown only once they're checked, so an explicit image doesn't flash on screen first. Animated GIF, WebP, APNG and AVIF images are checked frame by frame. A video stays hidden until its poster is checked, then a frame is checked about every 10 seconds. [How on-device NSFW image filtering works](/news/how-on-device-nsfw-image-filtering-works/) has the details.

You pick the effect (Blur, Gray or Hide, [compared here](/news/blur-vs-hide-vs-grayscale/)), and a change applies to the open page without a reload.

## What it doesn't do

It doesn't block sites or filter text. It isn't an accountability app and reports to no one. Anyone who can open the browser can switch it off from the popup.

It runs in Chrome and in the Chromium browsers that install from the Chrome Web Store: [Edge, Brave, Opera and Vivaldi](/news/nsfw-image-filter-edge-brave-opera/). There's no Firefox or Safari version.

If you need a site block with a password and uninstall protection, use a dedicated site blocker and run NSFW Filter next to it for images. [A free alternative to BlockerX and Covenant Eyes](/news/free-alternative-blockerx-covenant-eyes/) covers that setup.

{{< chrome-cta label="Get NSFW Filter, free" >}}

## Frequently asked questions

### Is there a free, open source NSFW image blocker?

Yes. NSFW Filter is a free extension for Chrome and other Chromium browsers, and its code is open source under GPL-3.0. It blurs, grays or hides explicit images on any site with a model that runs on your device. There's no account, and nothing you look at is uploaded.

### What's the difference between an image blocker and a site blocker?

An image blocker like NSFW Filter checks the images on a page and hides the explicit ones, on any site. A site blocker like BlockerX or CleanBrowsing blocks whole domains by address or DNS. A site blocker can't judge one image on a site it allows, and an image blocker doesn't stop you from opening a site.

### Which NSFW blocker is best for privacy?

One that checks images on your device and publishes its code, so you can confirm nothing is sent anywhere. NSFW Filter does both. Accountability apps send a record of your activity off your computer by design, because reporting it is their job.

### Does NSFW Filter work in Firefox or Safari?

No. It works in Chrome and Chromium browsers (Edge, Brave, Opera and Vivaldi), installed from the Chrome Web Store.
