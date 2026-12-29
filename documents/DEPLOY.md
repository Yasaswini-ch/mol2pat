# Deploying the frontend

The site in `frontend/` is static: no build step, no server, no environment
variables and no API keys. It reads one file, `frontend/data/bundle.json`,
which `scripts/25_build_frontend.py` generates and stamps with the commit it
was built from.

## One-time setup on Vercel

1. At [vercel.com](https://vercel.com), **Add New → Project**, and import
   this repository.
2. Leave every build setting alone. `vercel.json` at the repository root
   already says what to do: no install, no build, serve `frontend/`.
3. Deploy.

Every push to `main` redeploys. Vercel keeps previous deployments, so a bad
push is a one-click rollback rather than a broken demo.

## Before a review or a demo

Rebuild the bundle so the page's numbers carry a CLEAN provenance stamp:

```bash
PYTHONPATH=src python scripts/25_build_frontend.py
```

The script refuses to stamp a clean hash when the working tree is dirty and
says so in its output. A page stamped `dirty` means its numbers trace to no
snapshot, which is exactly the claim the project exists not to make. Commit
first, then rebuild, then commit the bundle.

## What ships, and what does not

Only `frontend/` is served. The data, the model, the studies and the
documents are in the repository but are not part of the deployment.

The page makes **no external requests at all**. The two fonts are
self-hosted in `frontend/fonts/` (SIL Open Font License 1.1 - see
`frontend/fonts/NOTICE.txt`); they were loaded from Google Fonts until this
site became public, which would have sent every visitor's IP address to
Google before the page rendered.
