---
packages:
  "npm:next-validate-link": patch
---

### Fix nested routes on Windows

`scanURLs` no longer reads routes like `docs/[...slug]` and `(home)/about` as literal URLs on Windows.
