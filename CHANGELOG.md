## next-validate-link@1.6.8

### Scan routes in a stable order

When multiple dynamic routes match a link, the same one is always used to validate its hash and query.

### Fix nested routes on Windows

`scanURLs` no longer reads routes like `docs/[...slug]` and `(home)/about` as literal URLs on Windows.

## next-validate-link@1.6.7

### Bump deps

# next-validate-link

## 1.6.6

### Patch Changes

- e2fc67e: Support custom config for external link validation

## 1.6.5

### Patch Changes

- 8b96b9a: Fix whitelist for external links

## 1.6.4

### Patch Changes

- e8b1df1: Improve error message format to support editor jumping

## 1.6.3

### Patch Changes

- d050d9b: Support Waku & React Router presets

## 1.6.2

### Patch Changes

- 77ba13e: Switch to `tinyglobby`
- 77ba13e: support `checkRelativePaths` & `checkRelativeUrls` options
- 8b84c15: Support custom remark plugins

## 1.6.1

### Patch Changes

- db5a302: Support customising Markdown validator

## 1.6.0

### Minor Changes

- d9d6cec: Make `validateFiles` return `ValidateResult[]` instead of `ValidateError[]`

### Patch Changes

- d9d6cec: Add frontmatter offset to parsed Markdown files

## 1.5.2

### Patch Changes

- 6542e16: Support relative file path in Markdown files

## 1.5.1

### Patch Changes

- 6b5adcc: Improve Next.js route group support

## 1.5.0

### Minor Changes

- a793a99: Support Nuxt framework preset
- 19ce49f: Support Astro preset in `scanURLs`

## 1.4.2

### Patch Changes

- 1cf530b: update deps

## 1.4.1

### Patch Changes

- 7f327ee: Bump deps
- 7f327ee: Improve Page Router compatibility

## 1.4.0

### Minor Changes

- aa13fb6: Support base url of markdown files
- 235e7ca: Support custom `whitelist`

### Patch Changes

- 94dcef1: Exclude emails `mailto:` protocol

## 1.3.0

### Minor Changes

- d290e80: Support custom page extensions

## 1.2.0

### Minor Changes

- 7e76b08: Support pages router usage in `scanURLs`

### Patch Changes

- 873a9a3: parse frontmatter only with files

## 1.1.0

### Minor Changes

- 3ad408f: Support checking external links
- a5493f8: Support multiple params
- 7905275: Support GFM style links

## 1.0.2

### Patch Changes

- b1552ba: Update github repo information

## 1.0.1

### Patch Changes

- 6070b03: Support auto stop process when validation error occurred

## 1.0.0

### Major Changes

- 837b434: Mark as stable
