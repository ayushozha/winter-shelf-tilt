# Shelf Tilt

Measure a pile of books and find the smallest number of shelves that can hold them. See how much space each arrangement leaves.

[Open Shelf Tilt](https://winterlabs.srv1165436.hstgr.cloud/shelf-tilt/) · [Watch the 18-second film](https://winterlabs.srv1165436.hstgr.cloud/shelf-tilt/watch.html) · [Read the project notes](projects/shelf-tilt/README.md)

[![Shelf Tilt film poster](projects/shelf-tilt/poster.jpg)](https://winterlabs.srv1165436.hstgr.cloud/shelf-tilt/watch.html)

Built for [Vibathon · December 2026](https://www.howtovibecodeit.dev/vibathon). OpenAI Codex developed the project and tests at Ayush Ojha’s request. See the [full credits and limitations](projects/shelf-tilt/README.md) for the methods, data and tools used.

## Run locally

Use Node.js 22 or newer and Python 3.12 from the repository root. The browser build uses Node's built-in modules.

```sh
npm test
npm run build
npm start
```

Open [the local app](http://127.0.0.1:8090/shelf-tilt/). The server binds to loopback. The film streams from Winter Labs.

## Browser checks

In a Python virtual environment, run these commands after the build. The test starts its own server for desktop and mobile checks.

```sh
python -m pip install -r test/requirements.txt
python -m playwright install chromium
python test/flows.py shelf-tilt
```

To test the hosted app and film playback, run `python test/flows.py shelf-tilt --url https://winterlabs.srv1165436.hstgr.cloud --video`.

## Source and film

The [application source](projects/shelf-tilt/) matches the [deployed project snapshot](https://github.com/ayushozha/winter-labs-2026/tree/ad5bc3c48e0d0347a659bdb07f3933bc47f9aaeb/projects/shelf-tilt/) byte for byte. The per-project build and test runner are adapted for this repository.

The [Motion Studio composition](https://github.com/ayushozha/winter-labs-2026/tree/ad5bc3c48e0d0347a659bdb07f3933bc47f9aaeb/motion/shelf-tilt) includes the creative brief and render checks. [Download the MP4](https://winterlabs.srv1165436.hstgr.cloud/films/shelf-tilt.mp4). The film’s SHA-256 digest is `f9011ce77d29f0b14531466d2c800c19a872c8f9d6be1ab8d2d5a3570160e90c`.
