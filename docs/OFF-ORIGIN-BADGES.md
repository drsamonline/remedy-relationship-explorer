# What the published pages ask for and do not have

Found by `node gate-kit.js links` on 2026-12-22: 7 references across 1 pages.

| Page | Broken | First few |
|---|---|---|
| `docs/index.html` | 7 | `https://img.shields.io/badge/686-remedies-blue.svg`, `https://img.shields.io/badge/7%2C786-relationships-informational.svg`, `https://img.shields.io/badge/4-public--domain%20sources-orange.svg`, `https://img.shields.io/badge/works-100%25%20offline-success.svg` |

**The copies link to the repository root, not to themselves.** The `docs/play/` copy
of the app sits below the root and its relative references still say `assets/…`, which resolves to
`docs/play/assets/…`, where nothing is; every file it names exists at the repository root. It is the
same defect `holistic`, `kinemorph` and `LARGE_GLOBE` carry.

**Why it is recorded rather than rewritten.** Re-basing the references is mechanical, but whether the
copy is produced by a build or hand-made decides where the fix belongs — a hand edit to a generated
file is undone by the next build. That question is the owner's.

**5 load from another origin.** Some are claims this repository owns and
`badge-kit` can draw locally; the ones it does not own — stars, last commit, issues — cannot be drawn
locally without freezing a number on the day it was drawn.

Until the question is answered, `links` stays red. **A blocked red beats a false green.**
