---
title: "Blur, gray or hide: choosing a filter effect"
seoTitle: "Blur vs grayscale vs hide for NSFW images"
date: 2026-06-02T09:00:00+05:30
image: "images/news/blur-vs-hide-vs-grayscale/cover.jpg"
image_alt: "A strip of film with ordinary photos, one blurred and crossed out in red, under the words Blur, gray or hide?"
type: "regular"
description: "NSFW Filter can blur, gray out or hide the images it blocks. What each effect looks like, where each one fits, and what Filter strictness changes."
draft: false
related_posts: ["blur-nsfw-images-chrome", "blur-nsfw-reddit-twitter", "how-on-device-nsfw-image-filtering-works"]
---

NSFW Filter can blur, gray out or hide the images it blocks. Blur is the default and suits most people. Hide is for screens other people can see. Gray only takes the color out, so it tones an image down without hiding it.

Pick one under **Filter effect** in the popup. The change applies to open tabs right away, including images that were already blocked.

## The three effects

| Effect | What you see | Use it for |
|---|---|---|
| Blur | A heavy blur over the image | Most browsing, including at work |
| Gray | The whole image in black and white | Toning images down |
| Hide | An empty space | Screens other people can see |

With all three, the image keeps its size, so the page doesn't jump around.

Blur lets you see that something is there, and roughly its shape and colors, but not what it shows. At work that's less conspicuous than a column of blank boxes.

Gray removes the color and nothing else. The image is fully visible, which makes it the weakest of the three. It's for people who find explicit images in full color too much but don't need them gone. If you want privacy, don't use it.

Hide leaves an empty space where the image was. Someone glancing at your screen sees nothing.

If an effect lands on an image that's safe, right-click it and pick **Unhide this (NSFW Filter)**.

{{< chrome-cta >}}

## Filter strictness

The effect decides what a blocked image looks like. **Filter strictness** decides which images are blocked.

It's a slider from Lenient to Strict, numbered 1 to 100, and the default is 55. At 55 it blocks nudity and sex and lets most lingerie and swimwear through. On test images the model had never seen, the default blocked:

| At 55 | Blocked |
|---|---|
| Explicit photos | 96.4% |
| Safe photos | 0.6% |
| Explicit drawings | 97.6% |
| Safe drawings | 3.7% |

The photos are 7,951 random web images. The drawings come from Danbooru. The [v3.2.0 post](/news/v3.2.0/) has the rest.

Moving toward Strict catches more borderline images, like lingerie and swimwear, and also blocks more safe ones by mistake: a beach photo, a fitness post, an art reference. Moving toward Lenient does the opposite. Start at 55 and move it if you see too much or too little.

The slider sets the cutoff on the score from [our model](/model/), which runs on your device. [How on-device NSFW image filtering works](/news/how-on-device-nsfw-image-filtering-works/) explains the score.

> If you moved the slider before v3.2.0, check it again. It was recalibrated for the new model, so the same number now means a different cutoff.

## Sites you trust

On a site you know is safe, filtering can only get things wrong. Open the site, click the NSFW Filter icon, and turn on **Allow this site**. Filtering stops there and keeps running everywhere else.

**Manage allowed sites** opens the full list, where you can add or remove sites. An entry covers its subdomains, so `example.com` also covers `www.example.com` and `blog.example.com`.

To turn filtering off everywhere for a while, use the **Protection** switch at the top of the popup.

## What we'd pick

On your own computer, keep Blur at 55. At work, Blur still works, and you can move strictness a little toward Strict if you'd rather catch swimwear too. On a shared or public screen, use Hide. Use Gray only when you're alone and want images toned down, not covered.

Whichever you pick, images are checked on your device and nothing is uploaded. The [Chrome guide](/news/blur-nsfw-images-chrome/) covers the install, and it works the same in [Edge, Brave, Opera and Vivaldi](/news/nsfw-image-filter-edge-brave-opera/) and on [Reddit and X](/news/blur-nsfw-reddit-twitter/).

{{< chrome-cta label="Set up NSFW Filter" >}}

## Frequently asked questions

### What is the difference between blur, grayscale and hide?

Blur keeps the image in place but unreadable. Gray (grayscale) removes the color but leaves the image visible. Hide leaves an empty space. In all three, the page layout stays the same.

### Which effect should I use?

Blur, the default, suits most people. Use Hide on screens other people can see. Use Gray only if you want images toned down rather than covered, because it doesn't hide anything.

### How do I make NSFW Filter stricter or less strict?

Move the Filter strictness slider in the popup. It runs from Lenient to Strict and defaults to 55. Stricter catches more, including lingerie and swimwear, but blocks more safe images by mistake. Changes apply right away.

### Can I turn NSFW Filter off on sites I trust?

Yes. Open the site and turn on Allow this site in the popup. Manage allowed sites opens the full list, and each entry also covers its subdomains.
