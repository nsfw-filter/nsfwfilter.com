---
title: "How on-device NSFW image filtering works"
date: 2026-07-04T09:30:00+05:30
image: "images/news/how-on-device-nsfw-image-filtering-works/cover.jpg"
image_alt: "A strip of film with ordinary photos, one blurred and crossed out in red, under the words How on-device image filtering works"
type: "regular"
description: "How NSFW Filter checks every image inside your browser with an 11 MB model: hide first, classify in an offscreen document on the GPU, and upload nothing."
draft: false
llms: true
related_posts: ["blur-nsfw-images-chrome", "v3.2.0", "blur-vs-hide-vs-grayscale"]
---

NSFW Filter checks every image on a page with an 11 MB model that runs inside your browser. Each image stays hidden until the model calls it safe, and nothing you look at is sent to a server.

This post follows one image from the moment the page starts loading to the verdict. All of the code is [on GitHub](https://github.com/nsfw-filter/nsfw-filter), so you can check any of it.

## The path an image takes

1. A stylesheet hides the image before the page paints.
2. The content script finds it and sends its address to the extension's service worker.
3. The service worker answers from its cache, or passes the address to an offscreen document.
4. The offscreen document loads the image and runs the model on the GPU, or on the CPU if it has to.
5. The verdict comes back, and the content script shows the image or applies your filter effect.

## Hide first

If the extension checked an image and then hid it, an explicit image would be on screen for as long as the check took. So it hides first.

The content script runs at `document_start`, before the browser has parsed the page. The first thing it does is add one CSS rule:

```css
img:not([data-nsfw-filter-status]),
video:not([data-nsfw-filter-status]) { visibility: hidden !important }
```

Any image or video without that attribute is invisible. Once an image is checked, the filter sets `data-nsfw-filter-status` to `sfw` or `nsfw`, and the rule no longer applies. A safe image appears. An explicit one gets your **Filter effect**: Blur by default, or Gray or Hide ([compared here](/news/blur-vs-hide-vs-grayscale/)).

A `MutationObserver` watches for images added later, so infinite scroll and lazy-loaded feeds get the same treatment.

Two exceptions keep pages usable. Images 41 pixels or smaller in either dimension (icons, avatars, spacers) are marked safe without running the model. And if the extension's settings haven't loaded within 4 seconds, the rule is removed, so a page never stays blank.

{{< chrome-cta >}}

## The offscreen document

A Manifest V3 extension runs its background code in a service worker. A service worker has no DOM, so it can't decode an image with `new Image()` or draw one to a canvas.

An [offscreen document](https://developer.chrome.com/docs/extensions/reference/api/offscreen) can. It's a hidden extension page, and the service worker sends it each image address. It loads the image (waiting up to 10 seconds for a slow server), runs the model and returns `true` or `false`. The document stays open between pages, so the model is loaded once and kept in memory.

The service worker caches the last 200 verdicts by address. Scroll back up a feed, or open a page that reuses a thumbnail, and the answer is immediate.

## The model

The model is [explicit-image-classifier](/model/), an 11 MB Vision Transformer we trained for the extension. It's a ViT-Tiny with 5.6 million parameters, fine-tuned from Marqo's nsfw-image-detection-384 on about 680,000 photos and drawings. Since [v3.2.0](/news/v3.2.0/) it's the only model the extension ships.

A Vision Transformer cuts an image into 16 x 16 pixel patches and looks at how the patches relate to each other. Ours takes a 384 x 384 input.

The resize matters more than you'd expect. The offscreen document draws the image to a canvas at its own size (at most 2048 pixels on the long side), then resizes it once to 384 x 384, the same way the training images were resized. Versions before 3.2.0 squeezed images to 224 x 224 first, and that alone made the model miss some explicit images.

The model outputs one score: the log-odds that the image is explicit. The **Filter strictness** slider sets the cutoff. At the default of 55, an image is blocked when its score is -3 or higher. Toward Strict the cutoff drops (to -8 at 100), so more borderline images like lingerie and swimwear are caught. Toward Lenient it rises (to +4 at 1).

## WebGL, then WebAssembly

TensorFlow.js runs the model. It uses the WebGL backend when it can, which runs the math as shaders on your GPU. That's allowed under the extension's content security policy because shaders are compiled by the GPU driver, not by JavaScript `eval`.

Having WebGL doesn't guarantee it can run this model, so the first classification is a warm-up on a blank image. If that fails or times out, the offscreen document reloads itself on the WebAssembly backend, which runs on the CPU. It uses the single-threaded build on purpose: the multi-threaded one starts workers from `blob:` URLs, which the extension's policy blocks.

Images load in parallel, but the model checks them one at a time. Each check times out after 10 seconds, so one stuck image can't hold up the ones behind it.

## Animated images, video and backgrounds

A canvas only gets the first frame of an animated `<img>`, and an animation can open on a harmless frame. So for animated GIF, WebP, APNG and AVIF files, the offscreen document fetches the file and decodes it with the browser's `ImageDecoder`. It samples up to 8 frames (the first, the last and the rest evenly spaced), skips frames that look the same as the one before, and blocks the image if any sampled frame is explicit. An animation gets 20 seconds in total.

Videos are hidden by the same CSS rule. The filter checks the poster, then a frame about every 10 seconds of playback, and blocks the video if a frame is explicit. Browsers don't let an extension read frames from DRM-protected video, or from video on another origin served without CORS headers, so for those only the poster is checked.

CSS background images larger than 41 pixels are checked too.

## Nothing leaves your computer

The extension's content security policy is `script-src 'self' 'wasm-unsafe-eval'`. It can't run code from the internet, so everything it executes, including the WebAssembly runtime, is in the package you installed. Manifest V3 would allow downloading model weights, since they're data, but we bundle those too. Nothing is fetched after you install it.

There's no account, no analytics and no remote configuration. The extension's only network requests are for images the page already asked for, because the offscreen document has to load each image itself to read its pixels. Those usually come from your browser's cache.

You can check this yourself. Open DevTools on any page and watch the Network tab. For more detail, tick **Show logs in browser console** in the popup, open `chrome://extensions`, find NSFW Filter and inspect `offscreen.html`. The console shows which backend it picked and the score for every image.

## Where this fits

Checking pixels on your device catches explicit images on any site, including ones no blocklist knows, without sending your browsing to a filtering company. It isn't a site blocker or an accountability app, and it doesn't filter text. If you're choosing a tool, read [our comparison of NSFW blockers](/news/free-open-source-nsfw-blocker-comparison/) or [how it differs from SafeSearch](/news/nsfw-filter-vs-safesearch/). Setup [takes two minutes in Chrome](/news/blur-nsfw-images-chrome/).

{{< chrome-cta label="Get NSFW Filter" >}}

## Frequently asked questions

### Does NSFW Filter upload my images or browsing to a server?

No. The model ships inside the extension and runs in your browser, so no image, address or page you visit is sent to us or anyone else. The only requests the extension makes are for images the page already asked for. You can confirm this in the source on GitHub or in your browser's Network tab.

### What model does NSFW Filter use?

Since v3.2.0, one model: our own explicit-image-classifier. It's an 11 MB Vision Transformer (ViT-Tiny, 5.6 million parameters) fine-tuned from Marqo's nsfw-image-detection-384 on about 680,000 photos and drawings. There's no model picker.

### Does NSFW Filter slow down my browser?

Not noticeably on most computers. The model runs on your GPU through WebGL and falls back to WebAssembly on the CPU. Images load in parallel and are checked one at a time, and verdicts are cached, so an image you've already seen isn't checked again.

### Why are images hidden for a moment when a page loads?

That's on purpose. NSFW Filter hides every image as the page starts loading and shows each one only after the model calls it safe. Safe images appear a moment later, and explicit ones stay blurred. No model is perfect, so a few explicit images still get through. The [v3.2.0 post](/news/v3.2.0/) has the miss rates.
