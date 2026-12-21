---
title: "Privacy"
seoTitle: "Privacy policy for NSFW Filter"
description: "The NSFW Filter extension collects no data. This page also covers the website, the model and what we keep when a company buys a license."
subtitle: "The extension collects no data. If you buy a license, we keep a record of the order."
type: "page"
og_image: "images/og/privacy.jpg"
---

This policy covers the NSFW Filter extension, nsfwfilter.com and the explicit-image-classifier model. Navendu Pottekkat, an individual trading as NSFW Filter, runs all three and is responsible for the data described here.

## The extension

The extension has no account and no analytics. A model inside the extension checks images in your browser. Images, URLs and the pages you visit are not sent to us or to anyone else.

To check an image, the extension loads it from the address the page already requested. That is the only network traffic it causes.

Adult sites are blocked by the browser itself. The extension hands it a list of about 218,000 domains that ships inside the extension, and the browser opens a block page instead of the site. Safe search works the same way: the browser adds the SafeSearch or Restricted Mode setting to Google, Bing, DuckDuckGo, Brave Search and YouTube addresses. Neither feature sends anything to us. There is no NSFW Filter server for it to contact.

It stores two things on your computer:

- **Settings**, in the browser's extension storage: whether the filter is on, the effect, the strictness, your allowed and blocked sites, whether site blocking and safe search are on, and the count of blocked images. Uninstalling the extension removes them.
- **Recent results**, in memory: whether each of the last 200 image addresses was safe, so an image isn't checked twice. They're cleared when the browser stops the extension's background worker.

### Permissions

| Permission | Used for |
|---|---|
| Read and change data on all websites | Hiding images on any page and checking them before they show |
| Storage | Saving your settings |
| Offscreen | Running the model in a hidden extension page, separate from the pages you browse |
| Context menus | The "Unhide this" item in the right-click menu |
| Declarative Net Request | Sending blocked sites to the block page and turning on safe search |

The extension's code is GPL-3.0. You can check all of this [on GitHub](https://github.com/nsfw-filter/nsfw-filter).

## This website

nsfwfilter.com is a static site hosted on GitHub Pages. It sets no cookies of its own.

[Plausible Analytics](https://plausible.io/data-policy) counts visits. It records page views, clicks on the install, model download and licensing buttons, the referring site, and your browser, operating system and country. It uses no cookies and stores no IP addresses or other data that identifies you. GitHub may log requests to serve the site, as described in its [privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement).

The [demo](/demo/) downloads the model from this site and runs it in your browser. Images you check there are not uploaded.

## The model

If you run the model from [the model page](/model/) in your own software, it runs where you put it. We receive nothing from it. It has no license key, and it makes no network calls.

The weights are hosted on Hugging Face. When you download them, Hugging Face handles that request under its [privacy policy](https://huggingface.co/privacy). It shows us download counts, not who downloaded.

## Buying a license

Paddle sells our licenses and takes the payment. The checkout is Paddle's, and it may set its own cookies. Paddle collects your payment details under its [privacy policy](https://www.paddle.com/legal/privacy). We never see your full card number.

Paddle shares the order with us: your name, email address, company, country, what you bought, the price and the date.

We use this to:

- confirm that you have a license.
- answer your questions and handle refunds.
- tell you about new versions your license covers.
- keep the tax and accounting records the law asks for.

We keep license records for as long as the license lasts, so we can confirm it later. We keep tax records for as long as the law requires.

## Emails

If you email contact@nsfwfilter.com, we use your address and message to reply. That includes requests for a longer evaluation. We don't add you to a mailing list.

Our email is hosted by Titan, GoDaddy's email service, which stores these messages.

## Who else gets your data

We don't sell your data or share it for advertising. The companies named on this page handle it to provide their services. The [sub-processors page](/subprocessors/) lists them in one table. We may share records with an accountant or a tax authority when the law requires it.

We work from India, so your order details and emails may be handled there.

## Your choices

Email us to see, correct or delete what we hold about you. We reply within 30 days. We may have to keep some order records for tax. If you're in a place with a data protection authority, you can also complain to it.

## Changes and contact

Last updated December 20, 2026. Any change to this policy will be made on this page. Email questions to [contact@nsfwfilter.com](mailto:contact@nsfwfilter.com).
