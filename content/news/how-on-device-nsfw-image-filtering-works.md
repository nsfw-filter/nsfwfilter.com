---
title: "How on-device NSFW image filtering works"
date: 2026-07-04T09:30:00+05:30
image: "images/news/how-on-device-nsfw-image-filtering-works/cover.jpg"
image_alt: "NSFW Filter cover: how on-device NSFW image filtering works"
author: "Navendu Pottekkat"
type: "regular"
description: "How NSFW Filter checks every image in your browser with an 11 MB model: hide-first CSS, an offscreen document, WebGL with a WASM fallback, and no uploads."
draft: false
llms: true
related_posts: ["blur-nsfw-images-chrome", "v3.2.0", "blur-vs-hide-vs-grayscale"]
---

NSFW Filter checks every image on a page with an 11 MB AI model that runs inside your browser. Each image is hidden until the model says it's safe, and nothing you browse is sent to a server. This post walks through exactly how that works, from the CSS rule that runs before the page renders to the GPU shader that does the math.

"Runs locally" is a claim a lot of extensions make. The source for everything below is [on GitHub](https://github.com/nsfw-filter/nsfw-filter), so you don't have to take our word for any of it.

## The pipeline

This is what happens to an image, start to finish:

1. A stylesheet hides it before the page paints.
2. The content script finds it and sends its URL to the extension's service worker.
3. The service worker returns a cached verdict if it has one, or forwards the URL to an offscreen document.
4. The offscreen document loads the image and runs the model on your GPU (or CPU).
5. The verdict comes back, and the content script reveals the image or applies your filter effect.

The rest of this post goes through each step.

## Hide first, reveal when safe

Order matters here. If you classified an image and then hid it, an explicit image would be on screen for as long as the model took to decide. So NSFW Filter hides first.

The content script runs at `document_start`, before the browser has parsed any of the page. The first thing it does is inject one CSS rule:

```css
img:not([data-nsfw-filter-status]),
video:not([data-nsfw-filter-status]) { visibility: hidden !important }
```

Every image and video that hasn't been tagged yet is invisible. As the filter checks each one, it sets `data-nsfw-filter-status` to `sfw` or `nsfw`, which takes the element out of that rule. Safe images become visible. Explicit ones get your **Filter effect** (Blur by default, or Gray or Hide), which you can compare in [blur vs. hide vs. grayscale](/news/blur-vs-hide-vs-grayscale/).

A `MutationObserver` then watches the page for new images, so infinite scroll and lazy-loaded feeds get the same treatment. Two safety valves keep the page usable. Images 41 pixels or smaller in either dimension (icons, avatars, spacers) are tagged safe without running the model. And if the extension's settings can't load within 4 seconds, the rule is removed so a page never stays blank.

{{< chrome-cta >}}

## Where the model runs

Manifest V3 makes this part a little awkward. The extension's background is a service worker, and a service worker has no DOM, so it can't decode an image with `new Image()` or draw it to a canvas.

The fix is an [offscreen document](https://developer.chrome.com/docs/extensions/reference/api/offscreen), a hidden extension page that has a DOM. The service worker forwards each image URL there. The offscreen document loads the image (waiting up to 10 seconds for slow servers), runs the model, and returns `true` or `false`. It stays open between pages, so the model loads once and stays warm.

The service worker keeps the last 200 verdicts in a cache keyed by URL. Scroll back up a feed, or open a page that reuses a thumbnail, and the answer is instant.

## The model

The model is [explicit-image-classifier](/model/), an 11 MB Vision Transformer we trained for this extension. It's a ViT-Tiny with 5.6 million parameters, fine-tuned from Marqo's nsfw-image-detection-384 on about 680,000 photos and drawings. It replaced the two models (nsfwjs MobileNet and Marqo's ViT) that earlier versions let you choose between, so the download dropped from 40 MB to 11 MB. The [v3.2.0 release post](/news/v3.2.0/) has the before-and-after numbers.

A Vision Transformer cuts the image into 16x16 pixel patches and looks at how they relate to each other, rather than sliding small filters across it the way older convolutional models do. Ours takes a 384x384 input.

Preprocessing matters more than you'd think. The offscreen document draws the image to a canvas at its natural size (capped at 2048 pixels on the long side), then does a single resize to 384x384, the same way the training images were resized. Earlier versions squeezed images to 224x224 first, and that alone made the model miss some explicit images.

The model outputs a score: the log-odds that the image is explicit. The **Filter strictness** slider in the popup maps to a threshold on that score. At the default of 55, an image is blocked when the score is -3 or higher. Slide toward Strict and the threshold drops, so more borderline images (lingerie, swimwear) get caught. Slide toward Lenient and it rises.

## WebGL first, WebAssembly as a fallback

TensorFlow.js runs the model. It prefers the WebGL backend, which runs the math as shaders on your GPU. That works under Manifest V3's content security policy because shaders compile on the GPU, not through JavaScript `eval`.

WebGL being available doesn't mean it can run the whole model, so the first classification is a warm-up on a blank image. If that fails or takes too long, the offscreen document restarts itself on the WebAssembly backend, which runs on your CPU. It's single-threaded on purpose: the multi-threaded build spawns workers from `blob:` URLs, which the extension's CSP blocks.

Images load in parallel, but the model checks them one at a time. Each check has a 10-second timeout, so one stuck image can't hold up every image behind it.

## Animated images and video

A plain `<img>` only gives a canvas the first frame of an animation, and a GIF can open on a harmless frame. So for animated GIF, WebP, APNG and AVIF files, the offscreen document fetches the file and decodes it with the browser's `ImageDecoder`. It samples up to 8 frames (always the first and last, the rest evenly spaced), skips frames that are near-identical, and blocks the image if any sampled frame is explicit. The whole animation gets a 20-second budget.

Videos are hidden by the same CSS rule. The filter checks the poster image, then captures frames as the video plays, about once every 10 seconds of playback, and blocks the video if a frame is explicit. The browser won't let an extension read frames from DRM-protected video or from cross-origin video served without CORS headers, so for those only the poster gets checked. CSS background images larger than 41 pixels are checked too.

## Why nothing leaves your machine

NSFW Filter is a Manifest V3 extension with the policy `script-src 'self' 'wasm-unsafe-eval'`. It can't run code from the internet, so everything it executes is in the package you installed, including the WebAssembly runtime. Manifest V3 would let it download model weights, since those are data, but we bundle them too, so nothing is fetched after you install it.

There's no account, no analytics and no remote config. The only network requests the extension makes are for images the page you're on already asked for, because the offscreen document has to load each image itself to read its pixels. Those often come straight from your browser's cache.

To check, open DevTools on any page with the extension on and watch the Network tab. For more detail, tick **Show logs in browser console** in the popup, then open `chrome://extensions`, find NSFW Filter, and inspect `offscreen.html`. You'll see which backend it picked and the score for every image.

## Where this fits

Classifying pixels on your device is the right tool when you want explicit images caught on any site, including ones no blocklist knows about, without handing your browsing to a filtering company. It isn't a site blocker or an accountability app, and it doesn't filter text. If you're weighing it against those, read [our comparison of NSFW blockers](/news/free-open-source-nsfw-blocker-comparison/) or [how it differs from SafeSearch](/news/nsfw-filter-vs-safesearch/). To set it up, [it takes two minutes in Chrome](/news/blur-nsfw-images-chrome/).

{{< chrome-cta label="Get NSFW Filter" >}}

## Frequently asked questions

### Does NSFW Filter upload my images or browsing to a server?

No. The model ships inside the extension and runs in your browser, so no image, URL or page you visit is sent to us or anyone else. The only requests the extension makes are for images the page already asked for. You can check this in the source on GitHub or in your browser's network tab.

### What model does NSFW Filter use?

Since v3.2.0 it uses one model, our own explicit-image-classifier. It's an 11 MB Vision Transformer (ViT-Tiny, 5.6 million parameters) fine-tuned from Marqo's nsfw-image-detection-384 on about 680,000 photos and drawings. There is no model picker.

### Does NSFW Filter slow down my browser?

Not noticeably on most machines. The model runs on your GPU through WebGL and falls back to WebAssembly on the CPU. Images load in parallel and are classified one at a time, and verdicts are cached, so an image you've already seen isn't checked again.

### Why are images hidden for a moment when a page loads?

That's on purpose. NSFW Filter hides every image as soon as the page starts loading and reveals each one only after the model says it's safe. Safe images show up a beat later, and explicit ones stay blurred. No model is perfect, so a few explicit images still get through: the [v3.2.0 post](/news/v3.2.0/) has the miss rates.
