# Shelf Tilt

Measure a pile of books and find the smallest number of shelves that can hold them. See how much space each arrangement leaves.

Enter 1–16 widths and adjust the shelf span. A bounded backtracking search begins at the volume lower bound and skips equivalent remaining capacities. Book numbers preserve input order. The solver optimizes width only. Check depth, height and load separately.

## Running locally

From this folder run `python -m http.server 8040 --bind 127.0.0.1` and visit http://127.0.0.1:8040/. Run `node --test model.test.mjs` to check the model.

## Attribution

OpenAI Codex created the concept, code, tests and copy for Ayush Ojha. The interface uses original code-drawn graphics.

[Vibathon · December 2026](https://www.howtovibecodeit.dev/vibathon)
