---
title: "Privacy"
seoTitle: "Privacy policy: NSFW Filter collects no data"
description: "NSFW Filter checks images in your browser and collects no data. This page covers the extension, this website and the model."
subtitle: "NSFW Filter collects no data. This page covers the extension, this website and the model."
type: "page"
og_image: "images/og/privacy.jpg"
---

## The extension

The extension has no account and no analytics. A model inside the extension checks images in your browser. Images, URLs and the pages you visit are not sent to us or to anyone else.

To check an image, the extension loads it from the address the page already requested. That is the only network traffic it causes. There is no NSFW Filter server for it to contact.

It stores two things on your computer:

- **Settings**, in the browser's extension storage: whether the filter is on, the effect, the strictness, your allowed sites and the count of blocked images. Uninstalling the extension removes them.
- **Recent results**, in memory: whether each of the last 200 image addresses was safe, so an image isn't checked twice. They're cleared when the browser stops the extension's background worker.

### Permissions

| Permission | Used for |
|---|---|
| Read and change data on all websites | Hiding images on any page and checking them before they show |
| Storage | Saving your settings |
| Offscreen | Running the model in a hidden extension page, separate from the pages you browse |
| Context menus | The "Unhide this" item in the right-click menu |

The extension's code is GPL-3.0. You can check all of this [on GitHub](https://github.com/nsfw-filter/nsfw-filter).

## This website

nsfwfilter.com is a static site hosted on GitHub Pages. It sets no cookies.

[Plausible Analytics](https://plausible.io/data-policy) counts visits. It records page views, clicks on the install, model download and licensing buttons, the referring site, and your browser, operating system and country. It uses no cookies and stores no IP addresses or other data that identifies you. GitHub may log requests to serve the site, as described in its [privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

The [demo](/demo/) downloads the model from this site and runs it in your browser. Images you check there are not uploaded.

If you email contact@nsfwfilter.com, we use your address only to reply.

## The model

If you run the classifier from [the model page](/model/) in your own app, it runs where you put it. We receive nothing from that app.

## Changes and contact

Last updated December 14, 2026. Any change to this policy will be made on this page. Email questions to [contact@nsfwfilter.com](mailto:contact@nsfwfilter.com).
