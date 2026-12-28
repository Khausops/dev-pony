# dev-pony

One-page site on https://pony.nymio.es. A merge into `main` publishes it, a person merges.

## What CI expects (`.github/workflows/ci.yaml`)

- `package.json` and `package-lock.json` in the root, Node 24, scripts:
  - `lint`: linter and type check
  - `test`: unit tests, one run without watch mode
  - `build`: the site into `dist/`
  - `test:e2e`: Playwright, Chromium only; it starts the server itself (`webServer` in the config)
- `npm audit --audit-level=high` finds nothing.
- `Dockerfile` in the root, multi-stage: Node builds, nginx serves `dist/`. The container
  - listens on 8080 and runs as user 101 without root, with a read-only disk (only `/tmp` is writable) and 48 MB of memory;
    `nginxinc/nginx-unprivileged` fits,
  - serves files of `public/` from the root: CI writes `public/version.json` there before the build. `.dockerignore` must not exclude it.
- Lighthouse: Performance, Accessibility and Best Practices are 90 or more.

A pull request with code but without `package.json` is red. One with only `openspec/` and documents is green with a note.

## Not here

`.github/workflows` is changed by the owner only. `deploy/` holds the Deployment; namespace, Service, network policy, DNS and
certificate are in `Khausops/infra-k3s` (`docs/dev-pony.md`). The branch `release` is written by CI, never by hand.
