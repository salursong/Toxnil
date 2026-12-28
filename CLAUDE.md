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

The TOXNIL Wellness website: a plain static site in `site/` with no dependencies, build step or automated tests.

- `site/index.html`: all the content, including the product panels
- `site/styles.css`: the design
- `site/config.js`: the public contact email and WhatsApp number for the enquiry form
- `site/enquiry.js`: the enquiry form, which opens WhatsApp or email with the message filled in

`toxnil_website_package.zip` is the original page, kept for reference. Do not edit it.

Preview from the repository root, then open http://localhost:8000:

```sh
python3 -m http.server 8000 --directory site
```

Content rules:

- Product facts come from the TOXNIL store (shop.toxnil.com) or from Satya. Mark anything unknown with `<span class="todo">` instead of guessing.
- Make no claim to treat, cure or prevent a condition, and keep "Not for medicinal use" on the page.
- Four products (Men's Multivitamin, Vitamin D3 + K2, Joint Care, CoQ10) hold draft values. Check each against its test report, then remove its "test report awaited" tag. Do not go live before that.
- The page carries a `noindex` tag while it is a draft. Remove it only when Satya approves going live.
