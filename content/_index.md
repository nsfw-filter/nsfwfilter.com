---
title: "NSFW Filter"
seoTitle: "NSFW Filter: blur explicit images in Chrome, on your device"
description: "A free extension that blurs explicit images on any website. An 11 MB model checks each image inside your browser, so nothing you look at is uploaded."
image_alt: "A strip of film with ordinary photos, one frame blurred and crossed out in red, beside the words NSFW Filter"

hero:
  title: "Keep the page. Blur the explicit images."
  lede: "NSFW Filter is a free browser extension. A small AI model checks every image on the page, on your own computer, and blurs the explicit ones before they reach your screen."

strip:
  - photo: "bicycle-red"
  - photo: "fern"
  - photo: "teapot-window"
    flagged: true
  - photo: "lemons"
  - photo: "books"
  - photo: "lighthouse"

results:
  title: "Tested on 18,242 images it had never seen."
  intro: "Percent of each kind of image blocked at the default strictness, next to NSFWJS, the model NSFW Filter used until version 3.2."
  rows:
    - label: "Explicit photos"
      us: "96.4"
      them: "88.1"
    - label: "Explicit drawings"
      us: "97.6"
      them: "77.1"
    - label: "Safe photos"
      us: "0.6"
      them: "5.2"
    - label: "Safe drawings"
      us: "3.7"
      them: "1.3"
  note: "505 explicit and 6,518 safe photos, 876 explicit and 3,706 safe drawings."

review:
  quote: "Honestly, it really does work, very well."
  name: "Cristian Silvestre"

controls:
  title: "It works the moment it's installed."
  intro: "There's nothing to set up. These are here for when you want them."
  items:
    - name: "Effect"
      text: "Blur an explicit image, turn it gray, or hide it. Switching applies to the open page right away."
      hint: "Blur, Gray, Hide"
    - name: "Strictness"
      text: "One slider from Lenient to Strict. The default blocks nudity and sex. Toward Strict it also catches lingerie and swimwear."
      hint: "1 to 100"
    - name: "Sites you trust"
      text: "Turn the filter off for a site in one click. An allowed site covers its subdomains, and you can edit the list on the options page."
      hint: "Allow this site"
    - name: "A wrong call"
      text: "If it blocks an image it shouldn't, right-click the image and unhide it."
      hint: "Unhide this (NSFW Filter)"
    - name: "GIFs and video"
      text: "Animated GIF, WebP, APNG and AVIF images are checked frame by frame. A video stays hidden until its poster is checked, then a frame is checked about every 10 seconds."
      hint: "Automatic"

privacy:
  title: "Nothing you look at leaves your computer."
  intro: "The model ships inside the extension and runs in your browser, on the GPU or the CPU. There is no NSFW Filter server, so there's nowhere for your browsing to go."
  never:
    - "No account to make"
    - "No analytics or tracking in the extension"
    - "No image, address or page sent anywhere"
    - "No code fetched at run time. The model and its runtime are bundled."

model:
  title: "We trained the model ourselves."
  intro: "explicit-image-classifier is a 5.6M-parameter Vision Transformer, small enough to run in a browser tab. Set to block 1% of safe photos, it catches 97.8% of explicit ones. NSFWJS catches 72.3%."
  facts:
    - value: "11 MB"
      label: "TensorFlow.js, fp16"
    - value: "97.8%"
      label: "explicit photos caught at 1% false positives"
    - value: "28 ms"
      label: "per image on one CPU thread"

closing:
  title: "Install it, then browse the way you always have."
  text: "Free, with no account and no ads. It installs from the Chrome Web Store in Chrome, Edge, Brave, Opera and Vivaldi."

faq:
  - question: "Is NSFW Filter free?"
    answer: "Yes. It has no paid tier and no ads, and the code is open source under GPL-3.0."
  - question: "Does NSFW Filter upload my images or browsing history?"
    answer: "No. The model runs inside your browser, so no image, address or page you visit is sent to us or to anyone else. The only requests the extension makes are for images the page already asked for."
  - question: "Which browsers does it work in?"
    answer: "Chrome, and browsers built on Chromium: Microsoft Edge, Brave, Opera and Vivaldi all install it from the Chrome Web Store. It doesn't run in Firefox or Safari."
  - question: "What does it block?"
    answer: "At the default strictness, nudity and sexual images, in photos and in drawings or anime. Lingerie and swimwear mostly get through unless you move the slider toward Strict. It doesn't filter text or block whole sites."
  - question: "Does it work on GIFs and videos?"
    answer: "Yes. Animated GIF, WebP, APNG and AVIF images are checked frame by frame, and blocked if any frame it samples is explicit. A video stays hidden until its poster is checked, then a frame is checked about every 10 seconds while it plays."
  - question: "Will it slow down my browser?"
    answer: "Not noticeably on most computers. The model runs on your GPU through WebGL, or on the CPU through WebAssembly when WebGL isn't available, and it remembers its verdicts, so an image you've already seen isn't checked again."
  - question: "Can I use the model in my own app?"
    answer: "Yes. It's on Hugging Face as pottekkat/explicit-image-classifier, in TensorFlow.js, ONNX and PyTorch formats. It's free for personal use and research under the PolyForm Noncommercial License 1.0.0. A commercial product needs a [paid license](/licensing/)."
---
