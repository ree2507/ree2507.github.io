---
title: Speculum
date: 2024-07-01
period: Jul 2024 - Sep 2024
role: Personal tool
stack:
  - Python
  - httpx
  - pytest
  - uv
  - GitHub Actions
summary: Passive scanner that reports secrets and endpoints found in JavaScript, with the source file, line and context for every hit.
repo: https://github.com/ree2507/speculum
---

## Context

Web applications ship their logic in JavaScript, and API keys, tokens and internal endpoints regularly ship with it. SecretFinder and LinkFinder already do the regex work, but they print matches without a source line, and neither separates a real key from an asset URL, so one scan across a few dozen bundles leaves a human to sort the output by hand.

I wanted one pass over a page that says where each hit came from and how far to trust it, and stays quiet about everything else. Passive by design: no active validation, no call to the provider, no request outside the target host.

## What I did

- Split the pipeline into fetch, discover, detect and report. Input can be a page URL, a `.js` file, or a directory scanned recursively. Fetching uses httpx with repeatable `-H`, `--cookie`, a timeout and redirects followed; discovery reads inline `<script>` tags and same-host `src` files, counting third-party scripts instead of downloading them.
- Ported the SecretFinder provider table into three tiers, 21 HIGH, 3 MEDIUM and 7 LOW, where LOW stays hidden unless `--all` is passed, and added opt-in Shannon entropy detection at a 3.5-bit threshold with `data:` URIs excluded.
- Reused LinkFinder's endpoint regex behind denylists for asset extensions, MIME types and XML namespaces, with `--filter` as the allowlist for endpoints worth keeping.
- Made provenance the output: every finding carries its source file, line number and surrounding line, grouped per file in text mode and emitted as a parseable array under `--json`.
- Fixed the false positives the fixtures exposed instead of widening the regexes. A JWT needs three segments, `authorization_api` needs an assignment separator, and `<script>` tags that are not JavaScript, such as JSON-LD blocks, are skipped during discovery.
- Covered the tool with 25 pytest tests over local fixtures with no network access, run by GitHub Actions on Python 3.12 and 3.14.

## Result

The CLI extracts clean application route maps and credentials while eliminating the minified-JS and JSON-LD false positives seen during initial live scans. Because it relies on static HTTP fetching and regex heuristics rather than full JavaScript AST parsing or headless browser execution, it cannot discover dynamically loaded runtime routes and can still surface occasional false positives on generic keywords inside SSR hydration data.

```text
target: tests/fixtures/sample.js
files: 1; third-party scripts skipped: 0

tests/fixtures/sample.js
  HIGH   google_api line 2
         AIzaAA...AAAA
         google: "AIzaAA...AAAA",
  HIGH   stripe_standard_api line 3
         sk_liv...bbbb
         stripe: "sk_liv...bbbb",
  LOW    endpoint [assets.s3.amazonaws.com] line 4  https://assets.s3.amazonaws.com/file
  LOW    endpoint line 6  /api/v1/users

summary: HIGH 2, MEDIUM 0, LOW 2
```
