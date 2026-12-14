---
title: "Blur, grayscale, or hide: picking an NSFW filter effect"
date: 2026-06-02T09:00:00+05:30
image: "images/news/blur-vs-hide-vs-grayscale/cover.jpg"
image_alt: "NSFW Filter cover: blur, grayscale, or hide NSFW images"
author: "Navendu Pottekkat"
type: "regular"
description: "Blur, grayscale, or hide NSFW images? What each NSFW Filter effect looks like, when it fits, and how to set Filter strictness for work and shared screens."
draft: false
related_posts: ["blur-nsfw-images-chrome", "blur-nsfw-reddit-twitter", "how-on-device-nsfw-image-filtering-works"]
---

NSFW Filter can blur, grayscale, or hide the images it blocks. Blur is the default and the right choice for most people. Hide is better when someone else might see your screen. Grayscale only takes the color out, so it tones an image down without hiding it.

You pick the effect under **Filter effect** in the popup, where the three options are labeled Blur, Gray and Hide. The change applies to open tabs immediately, including images that were already blocked.

## The three effects

| Effect | What you see | Layout | Best for |
|---|---|---|---|
| Blur | A heavy blur over the image | Unchanged | Most browsing, work |
| Gray | The full image in black and white | Unchanged | Toning down, not hiding |
| Hide | An empty space | Unchanged | Shared or public screens |

**Blur** puts a strong blur over the image. You can tell something is there, and roughly its shape and colors, but not what it shows. Since the image keeps its size, the page looks normal, which matters at work where a row of blank boxes would stand out more than a few blurred ones.

**Gray** removes the color and nothing else. The image is fully visible in black and white. That makes it the weakest of the three: it's for people who find explicit images in full color too much but don't need them hidden. If you want privacy, don't pick Gray.

**Hide** makes the image invisible. The space it took up stays empty, so the page doesn't jump around, but there's nothing to see. Nobody glancing at your screen can tell what was there.

{{< chrome-cta >}}

## Setting Filter strictness

The effect decides what happens to a blocked image. **Filter strictness** decides which images get blocked.

It's a slider from Lenient to Strict, shown as a number from 1 to 100. The default is 55. At that setting the filter blocks nudity and sex, and lets most lingerie, swimwear and cleavage through.

Here's what the default does on images the model never saw in training:

| At strictness 55 | Blocked |
|---|---|
| Explicit photos | 96.4% |
| Safe photos | 0.6% |
| Explicit drawings | 97.6% |
| Safe drawings | 3.7% |

The photos are 7,951 random web images and the drawings come from Danbooru. More in the [v3.2.0 release notes](/news/v3.2.0/).

Moving toward Strict blocks more borderline images, like lingerie and swimwear. The cost is more safe images blocked by mistake: a beach photo, a fitness post, an art reference. Moving toward Lenient lets more through in both directions. No setting is right for everyone, so start at 55 and adjust if you see too much or too little.

The slider works on the score from [our model](/model/), which runs on your device. [How on-device NSFW image filtering works](/news/how-on-device-nsfw-image-filtering-works/) explains what that score means.

> If you changed the slider before v3.2.0, check it again. It was recalibrated for the new model, so the same number now means a different cutoff.

## Allowing sites you trust

Some sites you know are safe, and filtering them only risks a false positive. Open the site, click the NSFW Filter icon, and turn on **Allow this site**. Filtering stops there right away and keeps running everywhere else.

**Manage allowed sites** opens a page with the full list, where you can add or remove sites. An entry covers its subdomains, so `example.com` also covers `www.example.com` and `blog.example.com`.

If you just want a break from filtering everywhere, the **Protection** switch at the top of the popup pauses it.

## Suggested settings

Some starting points:

| Where | Effect | Strictness |
|---|---|---|
| Work or a shared screen | Blur | A little above 55 |
| Your own machine at home | Blur | 55 |
| Public or borrowed screen | Hide | Above 55 |
| Alone, and you only want it toned down | Gray | 55 |

Whichever you pick, every image is checked on your device and nothing you browse is uploaded. If you haven't installed it yet, [the Chrome setup takes a minute](/news/blur-nsfw-images-chrome/), and it works the same on [Edge, Brave, Opera and Vivaldi](/news/nsfw-image-filter-edge-brave-opera/). The same settings apply on every site, including [Reddit and X](/news/blur-nsfw-reddit-twitter/).

{{< chrome-cta label="Set up NSFW Filter" >}}

## Frequently asked questions

### What is the difference between blur, grayscale, and hide?

Blur keeps the image in place but unreadable. Gray (grayscale) removes the color but leaves the image visible. Hide leaves an empty space where the image was. In all three, the page layout doesn't shift.

### Which NSFW filter effect should I use?

Blur, the default, suits most people. Use Hide on screens other people can see. Use Gray only if you want the image toned down rather than hidden, because it doesn't hide anything.

### How do I make NSFW Filter stricter or less strict?

Move the Filter strictness slider in the popup. It goes from Lenient to Strict and defaults to 55. Stricter catches more, including lingerie and swimwear, but blocks more safe images by mistake. Changes apply right away.

### Can I turn off NSFW Filter on sites I trust?

Yes. Open the site and turn on Allow this site in the popup. Manage allowed sites opens the full list, where each entry also covers its subdomains.
