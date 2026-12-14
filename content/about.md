---
title: "About NSFW Filter"
seoTitle: "About NSFW Filter: why it exists and how it's paid for"
description: "NSFW Filter is a free browser extension, started in 2020, that blocks explicit images on your device. Patreon sponsors and model licensing pay for the work."
type: "page"
og_image: "images/og/about.jpg"
---

NSFW Filter came out in July 2020, as a weekend project to learn TensorFlow.js. It's still maintained, with help from contributors on [GitHub](https://github.com/nsfw-filter/nsfw-filter).

## Why it exists

Many image filters work by sending what you look at to a server. That's a strange trade for a privacy tool: to avoid seeing something, you hand a company a record of everything you saw.

NSFW Filter does the job without that trade. The model ships inside the extension, each image is checked in your browser, and there's no server to send anything to. The [privacy policy](/privacy/) spells out what that means in practice.

## How it got here

| When | What changed |
|---|---|
| July 2020 | [v1 launched on Product Hunt](/news/ph-release-2020/), filtering images with NSFWJS in the browser |
| August 2023 | [v2.3.0](/news/v2.3.0/) added a site allowlist and a new look |
| June 2026 | [v3.0.0](/news/v3.0.0/) moved the extension to Manifest V3 and a ViT model |
| December 2026 | [v3.2.0](/news/v3.2.0/) shipped [our own 11 MB model](/model/), trained on photos and drawings |

Today it has 4,000+ users on the Chrome Web Store and 1,800+ stars on GitHub.

## How it's paid for

The extension is free, with no ads and no paid tier, and its code is GPL-3.0. Two things pay for the work: sponsors on [Patreon](https://www.patreon.com/nsfwfilter), and companies that [license the model](/licensing/) for their own products. Licensing changes nothing about the extension. It stays free, and it stays on your device.

## Get in touch

Bugs and feature requests go to [GitHub issues](https://github.com/nsfw-filter/nsfw-filter/issues), where other people can find the answer too. For anything else, including licensing and press, email [contact@nsfwfilter.com](mailto:contact@nsfwfilter.com).

## The photos on this site

Every photo here is an ordinary picture in the public domain (CC0), from Wikimedia Commons. None of them are explicit. The blurred, crossed-out frame shows what the extension does to a blocked image, using a safe photo. Thanks to the photographers:

{{< photo-credits >}}
