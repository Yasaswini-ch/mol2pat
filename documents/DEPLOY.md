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

## Why cleanUrls is off

Vercel's `cleanUrls` strips `.html` and the trailing slash, so `/case-study/`
became `/case-study`. A page served without its trailing slash resolves its
own relative links against the site root instead of its folder, so the case
study's `style.css` and `app.js` became `/style.css` and `/app.js` - both
404. The page went out unstyled, with no JavaScript and therefore no data,
and the HTML itself still answered 200, so a status-code check did not see
it. Checking the subresources is what found it.

Leave `cleanUrls` off unless every page's links are made absolute first.

## Why the data file is not cached

`frontend/fonts/` is cached for a year and marked immutable, because those
two files never change. `frontend/data/` is the opposite: `max-age=0,
must-revalidate`, so a browser asks every time whether the bundle changed.

That is deliberate and it was wrong once. The first version of `vercel.json`
cached the bundle for an hour, which meant a visitor who had the page open
before a push kept seeing the previous run's numbers - under the previous
run's provenance stamp. A page whose whole claim is that its figures trace
to a named commit must not quietly serve figures from a different one. The
cost of revalidating is one round trip; when the file has not changed the
CDN answers 304 and nothing is re-downloaded.

## What ships, and what does not

Only `frontend/` is served. The data, the model, the studies and the
documents are in the repository but are not part of the deployment.

The page makes **no external requests at all**. The two fonts are
self-hosted in `frontend/fonts/` (SIL Open Font License 1.1 - see
`frontend/fonts/NOTICE.txt`); they were loaded from Google Fonts until this
site became public, which would have sent every visitor's IP address to
Google before the page rendered.
