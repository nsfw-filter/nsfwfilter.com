---
title: "Self-host with Docker"
seoTitle: "Self-host an NSFW image classifier with Docker"
breadcrumb: "Docker"
subtitle: "A small HTTP server around the model. It runs on your machine, makes no outbound calls and stores nothing."
description: "Run explicit-image-classifier as a local HTTP server in Docker, then test it on your own images with evaluate.py. Images never leave your network."
type: "page"
toc: true
draft: true
---

The container wraps the ONNX model in a small Python server. Your services send it an image and get a score back. It keeps no request logs, and it stores no images.

The weights aren't in the image. You mount the licensed model folder at `/model`.

## Run the server

Put the model folder somewhere on the host. It holds either a bare `model.onnx`, or the Hugging Face layout (`onnx/model.onnx` next to `preprocessor_config.json`). Then build and run:

```bash
docker build -t explicit-image-classifier .
docker run --rm -p 8080:8080 -v /path/to/folder:/model:ro explicit-image-classifier
```

For the Hugging Face layout, point it at the ONNX file:

```bash
-e MODEL_PATH=/model/onnx/model.onnx
```

The image turns off ONNX Runtime's telemetry. To guarantee no outbound traffic, run the container on an internal Docker network and reach it from your app on that network:

```bash
docker network create --internal nsfw
```

To run without Docker, install the packages and start the script:

```bash
pip install onnxruntime pillow numpy
MODEL_PATH=./model.onnx python server.py
```

## Send an image

Send the raw bytes, or a multipart form with a `file` field:

```bash
curl --data-binary @photo.jpg http://localhost:8080/classify
# {"explicit": false, "z": -10.1198, "threshold": -3.704980492591858}

curl -F file=@photo.jpg http://localhost:8080/classify
```

`z` is the model's raw score. Higher means more likely explicit. `explicit` is `z >= threshold`.

| Option | Effect |
|---|---|
| `?threshold=-5` | Block at a different score for this request. The default is -3.70 (v6's `t0`). |
| `?format=labels` | Return `explicit` and `not_explicit` scores, top label first. |
| `GET /healthz` | Liveness check. Returns `{"ok": true}`. |

With `?format=labels`, the response matches a transformers image-classification pipeline:

```bash
curl --data-binary @photo.jpg "http://localhost:8080/classify?format=labels"
# [{"label": "not_explicit", "score": 0.9984}, {"label": "explicit", "score": 0.0016}]
```

Each `score` is `sigmoid(z - threshold)`. A score of 0.5 or more, or the top label, blocks exactly what `explicit` blocks. It isn't a calibrated probability.

A bad image or query returns 400 with an `error` message. A body over the size limit returns 413.

## Call it from your app

A request is one image. Here's a Python client:

```python
import requests

with open("photo.jpg", "rb") as f:
    r = requests.post("http://localhost:8080/classify", data=f.read(), timeout=10)
r.raise_for_status()
print(r.json())  # {'explicit': False, 'z': -10.1198, 'threshold': -3.704980492591858}
```

## Change settings

Set these as environment variables:

| Variable | Default | What it does |
|---|---|---|
| `MODEL_PATH` | `/model/model.onnx` | Path to the ONNX file. |
| `MODEL_T0` | `-3.704980492591858` | The model's default threshold, v6's `t0`. Hugging Face exports build it into the head, so the server adds it back to get `z`. |
| `THRESHOLD` | `MODEL_T0` | The block threshold when a request sets none. |
| `PORT` | `8080` | The port to listen on. |
| `THREADS` | `0` (all cores) | ONNX Runtime threads per inference. |
| `MAX_BYTES` | 20 MB | Larger uploads get a 413. |

## Test it on your images

`evaluate.py` is in the same image. Put explicit images in one folder and safe images in another. Then run:

```bash
docker run --rm --network none \
  -v /path/to/folder:/model:ro -v "$PWD":/data:ro \
  -e MODEL_PATH=/model/onnx/model.onnx \
  explicit-image-classifier python /app/evaluate.py /data/explicit /data/safe
```

`--network none` cuts the container off from the network. Your images can't leave, even by accident.

It prints a table with three rows:

- the default threshold,
- the threshold that blocks 1% of your safe images,
- the threshold that blocks 0.1% of your safe images.

Each row shows how many explicit images it catches and how many safe ones it blocks. The 0.1% row needs at least 1,000 safe images to mean much.

To see every score, add `--csv /data/scores.csv` and mount `/data` read-write. Then pick your own threshold from the file. [Choose a threshold](/docs/threshold/) shows how.

Label the folders yourself. The script trusts them.

## Plan for load

Images are resized to 384 x 384, so most of the time goes to decoding and inference. Decoding a large PNG can cost more than the model. Resize on the client if you can.

To scale, run more containers behind a load balancer. The model needs no shared state.

## Next steps

- [Choose a threshold](/docs/threshold/) for your content.
- [Use it in Python](/docs/python/) without a server.
