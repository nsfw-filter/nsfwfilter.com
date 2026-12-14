---
title: "Privacy"
seoTitle: "Privacy policy: the extension collects nothing"
description: "NSFW Filter checks images on your device and collects no data. No account, no analytics, no uploads. This page covers the extension and this website."
type: "page"
---

NSFW Filter, the browser extension, collects nothing. It has no account, no analytics and no server to send anything to. This page explains what it does with the pages you visit, and what this website records.

## The extension

The extension checks images with an AI model that ships inside it and runs in your browser. Images, URLs and the pages you visit are never sent to us or to anyone else.

To check an image, the extension loads it from the same address the page already requested. That is the only network traffic it creates. It never contacts a server run by NSFW Filter, because there isn't one.

It keeps two things on your computer:

- **Your settings**, in the browser's extension storage: whether the filter is on, the effect, strictness, your allowed sites and the count of images blocked. They stay on the device and are removed when you uninstall.
- **Recent verdicts**, in memory: whether each of the last 200 image addresses was safe, so the same image isn't checked twice. This list is gone when the browser stops the extension's background worker.

### Permissions

| Permission | Why it needs it |
|---|---|
| Read and change data on all websites | To hide images on any page and check them before they appear |
| Storage | To save your settings |
| Offscreen | To run the model in a hidden extension page, away from the pages you browse |
| Context menus | For the right-click "Unhide this" option |

The extension's code is open source under GPL-3.0, so you can check all of this [on GitHub](https://github.com/nsfw-filter/nsfw-filter).

## This website

nsfwfilter.com is a static site hosted on GitHub Pages. It sets no cookies.

It counts visits with [Plausible Analytics](https://plausible.io/data-policy), which records page views, clicks on the install, model download and licensing buttons, the referring site, browser, operating system and country, without cookies and without storing IP addresses or anything that identifies you. GitHub may log requests to serve the site, as covered by [GitHub's privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

If you email contact@nsfwfilter.com, we use your address only to reply.

## The model

The image classifier on [the model page](/model/) runs wherever you put it. When you use it in your own app, we receive nothing from that app.

## Changes and contact

Last updated December 14, 2026. If this policy changes, this page changes with it. Questions go to [contact@nsfwfilter.com](mailto:contact@nsfwfilter.com).
