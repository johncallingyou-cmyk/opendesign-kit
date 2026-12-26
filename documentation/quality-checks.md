# Quality checks

OpenDesign Kit includes a dependency-free smoke test for local HTML references.

## Run locally

From the repository root:

```bash
python scripts/validate_site.py
```

The script checks HTML files for duplicate IDs, missing local files referenced by `href` or `src`, and missing same-site fragment targets. It understands the repository's `/opendesign-kit/` GitHub Pages base path as well as ordinary relative and root-relative local paths. It uses Python's standard library and does not require package installation.

## Continuous integration

GitHub Actions runs the same check for pushes and pull requests. A passing check is a useful baseline, not a full quality certification.

The check does not replace browser testing, responsive review, keyboard testing, screen-reader testing, contrast checks, or validation of remote links. Review those manually before a production release.
