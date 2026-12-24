---
packages:
  "npm:next-validate-link": patch
---

### Scan routes in a stable order

When multiple dynamic routes match a link, the same one is always used to validate its hash and query.
