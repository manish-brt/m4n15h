# site/

This folder is the whole deployable site: plain HTML, CSS and JS, with no build step.

```bash
python3 -m http.server 5280 --directory site
```

Run that from the repo root, then open http://localhost:5280.

Setup, the optional Claude chat, deployment and guidelines are all in the [main README](../README.md).
This file is excluded from both deploys (`.vercelignore` and the Pages workflow).
