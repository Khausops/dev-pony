# dev-pony

Pony Play Valencia: demo one-page site of a fictional club, built by agents. https://pony.nymio.es

Checks, scripts and the container: [CLAUDE.md](CLAUDE.md).

- Publish: merge into `main`. The workflow `ci` tests, builds the image and writes its digest to the branch `release`; Argo CD applies it.
- Roll back: revert the merge in `main`.
- To make a red CI block the merge: Settings -> Rules -> Rulesets -> New branch ruleset for `main` -> Require status checks -> `ci`.
