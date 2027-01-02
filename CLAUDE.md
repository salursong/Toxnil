# Working rules

## Usage optimization (always)

- Prefer the lowest-usage approach that gets the job done well.
- Do small tasks directly, and batch independent tool calls.
- Use subagents only for large independent jobs, with smaller models for simple subtasks.
- Ask before starting expensive work.
- Read only the parts of files you need, and don't redo finished work.
- Keep replies short, with results first.

## Multiple jobs

- Plan briefly first: group the jobs, mark dependencies and choose the cheapest method.
- Run independent jobs in parallel and dependent ones in order.
- Finish with one consolidated summary: what was done, results or links, and anything that needs the user.

# This repository

A snapshot of the TOXNIL Wellness website, https://toxnil.com, in `live-snapshot/site/`. It is deployed output with minified JavaScript and CSS, not source. The React source is not in this repository. Read `live-snapshot/README.md` for what was removed and what is missing.

- Do not edit the snapshot as if it were source, and do not deploy it.
- The live site is the Netlify project `toxnil-shop`. Its deploys are uploads and are not linked to this repository. The store is on Shopify at shop.toxnil.com.
- This repository is public. Do not commit keys, tokens or personal details.
- GitHub Pages is switched on. `_config.yml` keeps the snapshot out of it.

There are no dependencies, build step or automated tests. Preview from the repository root, then open http://localhost:8000:

```sh
python3 -m http.server 8000 --directory live-snapshot/site
```
