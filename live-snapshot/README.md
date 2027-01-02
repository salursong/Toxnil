# Snapshot of toxnil.com (deployed output, not source)

`site/` is a copy of the files that https://toxnil.com served on 2 January 2027
(Netlify project `toxnil-shop`, deploy of 31 December 2026). The JavaScript and
CSS are minified build output. The React source they were built from is not in
this repository.

Use it as a reference and a backup. Do not edit it as source or deploy it.

## Preview

From the repository root, then open http://localhost:8000:

```sh
python3 -m http.server 8000 --directory live-snapshot/site
```

The pages still load Google Analytics from the live site's property, so block
`googletagmanager.com` if you don't want a preview to reach it.

## Differences from the live site

- The Shopify Storefront token is replaced with `REMOVED_STOREFRONT_TOKEN` in
  `site/assets/app-48e0dbd364.js`, because this repository is public. Anything
  that asks the store for data, such as the cart, does not work in the preview.
- The script that Netlify adds to the end of each page is removed.

## Not included

- The React source and its build setup.
- The live site's header rules and its one edge function. Netlify does not serve
  those files, so they could not be copied.
- Files that no page, script or product list refers to.
- The store at shop.toxnil.com, which Shopify hosts.
