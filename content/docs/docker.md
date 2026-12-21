---
title: "Self-host with Docker"
seoTitle: "Self-host an NSFW image classifier with Docker"
breadcrumb: "Docker"
subtitle: "A small HTTP server around the model. It runs on your machine, makes no outbound calls and stores nothing."
description: "Run explicit-image-classifier as a local HTTP server in Docker, then test it on your own images with evaluate.py. Images never leave your network."
type: "page"
toc: true
---

The image holds a small Python server around the ONNX model. Your services send it an image and get a score back. It keeps no request logs, stores no images, and makes no outbound calls.

The weights aren't in the image. You download them once and mount the folder at `/model`.

## Run the server

Download the v6 model, then start the published image:

```bash
pip install -U huggingface_hub
hf download nsfw-filter/explicit-image-classifier onnx/model.onnx config.json \
  preprocessor_config.json --revision v6 --local-dir model

docker run --rm -p 127.0.0.1:8080:8080 -v "$PWD/model":/model:ro \
  ghcr.io/nsfw-filter/classifier-server:1
```

The image runs on `linux/amd64` and `linux/arm64`. It finds `/model/model.onnx` or `/model/onnx/model.onnx` on its own.

The port is published on localhost only. The server has no authentication or TLS, so put it behind a proxy that adds both before other machines can reach it.

The image turns off ONNX Runtime's telemetry. To rule out outbound traffic entirely, run the container on an internal Docker network instead of publishing a port. Your app joins the same network and calls `http://classifier:8080`:

```bash
docker network create --internal nsfw
docker run -d --name classifier --network nsfw -v "$PWD/model":/model:ro \
  ghcr.io/nsfw-filter/classifier-server:1
docker network connect nsfw your-app-container
```

To run without Docker, get `server.py` from [the source repository](https://github.com/nsfw-filter/classifier-server):

```bash
pip install onnxruntime pillow numpy
MODEL_PATH=model/onnx/model.onnx python server.py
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
| `GET /healthz` | Liveness check. |

With `?format=labels`, the response matches a transformers image-classification pipeline:

```bash
curl --data-binary @photo.jpg "http://localhost:8080/classify?format=labels"
# [{"label": "not_explicit", "score": 0.9984}, {"label": "explicit", "score": 0.0016}]
```

Each `score` is `sigmoid(z - threshold)`. A score of 0.5 or more, or the top label, blocks exactly what `explicit` blocks. It isn't a calibrated probability.

A bad image or query returns 400 with an `error` message. A body over the size limit returns 413. If the model itself fails, the server returns 500.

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

Set these as environment variables with `-e`:

| Variable | Default | What it does |
|---|---|---|
| `MODEL_PATH` | `/model/model.onnx`, then `/model/onnx/model.onnx` | Path to the ONNX file. |
| `MODEL_T0` | `-3.704980492591858` | v6's default threshold. Hugging Face exports build it into the head, so the server adds it back to report `z`. Change it only for a different model. |
| `THRESHOLD` | `MODEL_T0` | The block threshold when a request sets none. |
| `PORT` | `8080` | The port to listen on. |
| `THREADS` | `0` (all cores) | ONNX Runtime threads per inference. |
| `MAX_BYTES` | 20 MB | Larger uploads get a 413. |
| `MAX_PIXELS` | `50000000` | Larger images get a 400 before they are decoded. |
| `TIMEOUT` | `60` | Seconds a client gets to send its whole request. |
| `MAX_CONNECTIONS` | `64` | Connections handled at once. More wait in the queue. |
| `MAX_DECODES` | `2` | Images decoded at once. A decode at `MAX_PIXELS` peaks around 750 MiB, so size this to the container's memory. |

## Test it on your images

`evaluate.py` is in the same image. Put explicit images in one folder and safe images in another. Then run:

```bash
docker run --rm --network none \
  -v "$PWD/model":/model:ro -v "$PWD":/data:ro \
  ghcr.io/nsfw-filter/classifier-server:1 python /app/evaluate.py /data/explicit /data/safe
```

`--network none` cuts the container off from the network. Your images can't leave, even by accident.

It prints a table with three rows:

- the default threshold,
- the threshold that blocks 1% of your safe images,
- the threshold that blocks 0.1% of your safe images.

Each row shows how many explicit images it catches and how many safe ones it blocks. The 0.1% row needs at least 1,000 safe images to mean much.

To see every score, add `--csv /data/scores.csv`, mount `/data` read-write, and pass `--user "$(id -u):$(id -g)"` so the container can write to your folder. Then pick your own threshold from the file. [Choose a threshold](/docs/threshold/) shows how.

Label the folders yourself. The script trusts them.

## Plan for load

Images are resized to 384 x 384, so most of the time goes to decoding and inference. Decoding a large PNG can cost more than the model. Resize on the client if you can.

Each container runs one inference at a time on all its cores. To scale, run more containers behind a load balancer. The model needs no shared state.

## Next steps

- [Choose a threshold](/docs/threshold/) for your content.
- [Use it in Python](/docs/python/) without a server.
- [Get a commercial license](/licensing/). The weights are free for noncommercial use only.
