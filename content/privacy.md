---
title: "Privacy"
seoTitle: "Privacy policy: NSFW Filter collects nothing"
description: "NSFW Filter checks images on your own device and collects no data: no account, no analytics, no uploads. This page also covers what the website records."
type: "page"
og_image: "images/og/privacy.jpg"
---

NSFW Filter collects nothing. The extension has no account, no analytics and no server to send anything to. This page explains what it does with the pages you visit, and what this website records (not much).

## The extension

Images are checked by a model that ships inside the extension and runs in your browser. Images, URLs and the pages you visit are never sent to us or to anyone else.

To check an image, the extension loads it from the address the page already asked for. That's the only network traffic it causes. It never contacts an NSFW Filter server, because there isn't one.

It keeps two things on your computer:

- **Your settings**, in the browser's extension storage: whether the filter is on, the effect, the strictness, your allowed sites and the count of images blocked. Uninstalling the extension removes them.
- **Recent verdicts**, in memory: whether each of the last 200 image addresses was safe, so the same image isn't checked twice. The list is gone whenever the browser stops the extension's background worker.

### Permissions

| Permission | Why it needs it |
|---|---|
| Read and change data on all websites | To hide images on any page and check them before they appear |
| Storage | To save your settings |
| Offscreen | To run the model in a hidden extension page, away from the pages you browse |
| Context menus | For "Unhide this" in the right-click menu |

The extension's code is open source under GPL-3.0, so you can check all of this [on GitHub](https://github.com/nsfw-filter/nsfw-filter).

## This website

nsfwfilter.com is a static site hosted on GitHub Pages. It sets no cookies.

Visits are counted with [Plausible Analytics](https://plausible.io/data-policy). It records page views, clicks on the install, model download and licensing buttons, the referring site, and your browser, operating system and country. It uses no cookies and stores no IP addresses or anything else that identifies you. GitHub may log requests in order to serve the site, as its [privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) describes.

The [demo](/demo/) downloads the model from this site and runs it in your browser. The images you check there are never uploaded.

If you email contact@nsfwfilter.com, we use your address only to reply.

## The model

When you run the classifier from [the model page](/model/) in your own app, it runs wherever you put it. We receive nothing from that app.

## Changes and contact

Last updated December 14, 2026. If this policy changes, this page changes with it. Questions go to [contact@nsfwfilter.com](mailto:contact@nsfwfilter.com).
