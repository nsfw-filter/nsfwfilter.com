---
title: "About NSFW Filter"
seoTitle: "Who builds NSFW Filter, and why"
description: "NSFW Filter is a free browser extension started by Navendu Pottekkat in 2020. It blocks explicit images with a model that runs on your device, and sponsors and a commercial license for that model pay for the work."
type: "page"
---

[Navendu Pottekkat](https://navendu.me/) wrote the first version in July 2020 and still maintains the project, with help from contributors on [GitHub](https://github.com/nsfw-filter/nsfw-filter).

## Why it exists

Many image filters work by sending what you look at to a server. That's a strange trade for a privacy tool: to avoid seeing something, you hand a company a record of everything you saw. NSFW Filter was built to do the job without that trade. The model ships inside the extension, each image is checked in your browser, and there's no server to send anything to. The [privacy policy](/privacy/) spells out what that means in practice.

## How it got here

| When | What changed |
|---|---|
| July 2020 | [v1 launched on Product Hunt](/news/ph-release-2020/), filtering images with NSFWJS in the browser |
| August 2023 | [v2.3.0](/news/v2.3.0/) added a site allowlist and a new look |
| June 2026 | [v3.0.0](/news/v3.0.0/) moved the extension to Manifest V3 and a ViT model |
| December 2026 | [v3.2.0](/news/v3.2.0/) shipped [our own 11 MB model](/model/), trained on photos and drawings |

Today the extension has 4,000+ users on the Chrome Web Store, and the repository has 1,800+ stars on GitHub.

## How it's paid for

The extension is free, with no ads and no paid tier, and its code is GPL-3.0. Two things keep the work going: sponsors on [Patreon](https://www.patreon.com/nsfwfilter), and companies that [license the model](/licensing/) for their own products. Licensing the model doesn't change anything about the extension. It stays free and stays on your device.

## Get in touch

Bugs and feature requests go to [GitHub issues](https://github.com/nsfw-filter/nsfw-filter/issues), where other people can find the answer too. For anything else, including licensing and press, email [contact@nsfwfilter.com](mailto:contact@nsfwfilter.com).
