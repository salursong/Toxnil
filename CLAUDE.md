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

The TOXNIL Wellness website, stored as one archive: `toxnil_website_package.zip`. It contains a single `index.html`, a static page with inline CSS and Products, About and Contact sections. There are no scripts, dependencies, build step or automated tests.

Preview it from the repository root, then open http://localhost:8000:

```sh
unzip -o toxnil_website_package.zip -d /tmp/toxnil-site
python3 -m http.server 8000 --directory /tmp/toxnil-site
```

After editing `/tmp/toxnil-site/index.html`, check it in a browser, then update the archive from the repository root:

```sh
zip -j toxnil_website_package.zip /tmp/toxnil-site/index.html
```
