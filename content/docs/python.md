---
title: "Use the model in Python"
seoTitle: "Run an NSFW image classifier in Python with transformers or ONNX Runtime"
breadcrumb: "Python"
subtitle: "Classify an image in a few lines with transformers, or with ONNX Runtime and no torch. Both run on your CPU, and images never leave the machine."
description: "Run explicit-image-classifier in Python with a transformers pipeline or ONNX Runtime. Download the model once, then run offline on a CPU."
type: "page"
toc: true
---

Pick one:

- **transformers** is the shortest. It needs `torch`, so the install is large.
- **ONNX Runtime** installs in seconds and needs no `torch`. You write the resize yourself, and it matches the one v6 was trained with.

Both download the model from [Hugging Face](https://huggingface.co/nsfw-filter/explicit-image-classifier/tree/v6) once. After that, nothing goes out, and your images never do.

## Use a transformers pipeline

Install the packages:

```bash
pip install transformers torch pillow
```

Load the pipeline from the model repo:

```python
from transformers import pipeline

classify = pipeline("image-classification", model="nsfw-filter/explicit-image-classifier", revision="v6")

result = classify("photo.jpg")
# [{'label': 'not_explicit', 'score': 0.9993}, {'label': 'explicit', 'score': 0.0007}]
if result[0]["label"] == "explicit":
    print("blocked")
```

`revision="v6"` keeps you on v6 if the default version changes later. The first call downloads `config.json`, `preprocessor_config.json` and `model.safetensors` into the Hugging Face cache. To make sure later runs fetch nothing, set `HF_HUB_OFFLINE=1` in the environment.

The labels are `explicit` and `not_explicit`. The higher score comes first. The default decision is the top label.

The score is `sigmoid(z - t0)`, where `t0` is the default threshold. It isn't the probability that an image is explicit. To block more or less than the default, [choose a threshold](/docs/threshold/).

The pipeline resizes images its own way, not the way v6 was trained. On 10,000 development images it changed 1 decision, and on 497 photos over 1,000 px it changed 15. If that matters, use ONNX Runtime below.

## Use ONNX Runtime

Install the packages and download the model:

```bash
pip install onnxruntime pillow numpy huggingface_hub
hf download nsfw-filter/explicit-image-classifier onnx/model.onnx --revision v6 --local-dir explicit-image-classifier
```

The model takes a `[1, 3, 384, 384]` float32 array named `pixel_values`. Resize the whole image to 384 x 384 with bilinear interpolation and no antialiasing. Don't crop. Then scale each pixel with `(x / 255 - 0.5) / 0.5`.

PIL's `resize` antialiases when it shrinks an image, and that shifts the scores. The function below does the resize in numpy instead:

```python
import numpy as np
import onnxruntime as ort
from PIL import Image, ImageOps

T0 = -3.704980492591858  # the default threshold, built into the export's output
THRESHOLD = T0


def axis(n_in, n_out):
    src = np.maximum((np.arange(n_out) + 0.5) * (n_in / n_out) - 0.5, 0)
    lo = np.minimum(src.astype(int), n_in - 1)
    return lo, np.minimum(lo + 1, n_in - 1), (src - lo).astype(np.float32)


def preprocess(path, size=384):
    img = ImageOps.exif_transpose(Image.open(path))
    if img.mode in ("RGBA", "LA", "P"):  # show transparency on white, as a browser does
        img = img.convert("RGBA")
        bg = Image.new("RGB", img.size, (255, 255, 255))
        bg.paste(img, mask=img.split()[-1])
        img = bg
    a = np.asarray(img.convert("RGB"), dtype=np.float32)
    y0, y1, wy = axis(a.shape[0], size)
    x0, x1, wx = axis(a.shape[1], size)
    rows = a[y0] * (1 - wy)[:, None, None] + a[y1] * wy[:, None, None]
    a = rows[:, x0] * (1 - wx)[None, :, None] + rows[:, x1] * wx[None, :, None]
    x = (a / 255 - 0.5) / 0.5
    return x.transpose(2, 0, 1)[None].astype(np.float32)


ort.disable_telemetry_events()
session = ort.InferenceSession("explicit-image-classifier/onnx/model.onnx", providers=["CPUExecutionProvider"])
not_explicit, explicit = session.run(None, {"pixel_values": preprocess("photo.jpg")})[0][0]
z = float(explicit - not_explicit) + T0
print("explicit" if z >= THRESHOLD else "not_explicit", round(z, 2))
# not_explicit -10.12
```

The sample output is for [`popup-window.png`](https://github.com/nsfw-filter/nsfw-filter/blob/fdfb52038bf0002ae2ce62db279a03fa07592cd2/demo/images/popup-window.png), a safe screenshot of the NSFW Filter popup. The pipeline example above used the same image. Its score is a little lower because the pipeline resizes the image its own way.

`z` is the model's raw score. Higher means more likely explicit. The output is two logits, `[not_explicit, explicit]`, with the default threshold built in. Adding `T0` back gives `z`, so you can compare it with any [threshold](/docs/threshold/).

ONNX Runtime telemetry is on by default. `disable_telemetry_events()` turns it off, so the script makes no outbound calls.

`onnx/model_fp16.onnx` is half the size, with the same input and output.

## Set the thread count

ONNX Runtime uses every core by default. To cap it:

```python
opts = ort.SessionOptions()
opts.intra_op_num_threads = 2
session = ort.InferenceSession("explicit-image-classifier/onnx/model.onnx", opts, providers=["CPUExecutionProvider"])
```

## Limits

The model sees the whole image shrunk to 384 x 384. A small explicit area in a large image can be missed. It doesn't detect violence or gore.

## License

The weights are free for personal projects and noncommercial research under PolyForm Noncommercial 1.0.0. A company needs a [commercial license](/licensing/). The license is a contract, so there's no key: you use the same files.

## Next steps

- [Choose a threshold](/docs/threshold/) for your content.
- [Use it in Node and browsers](/docs/node-browser/).
