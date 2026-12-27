# Quality checks

OpenDesign Kit uses layered checks. A passing check means only the scope described here passed.

## Static checks

```bash
python scripts/validate_site.py
python scripts/validate_components.py
node --check figma/native-component-builder/code.js
node --input-type=module --check < src/components.js
```

The site validator checks local HTML links, same-site anchors, and duplicate IDs. The component validator checks exported API names, generator inventory, example imports, responsive CSS presence, and parity documentation.

## Browser smoke tests

Install the runner and Chromium:

```bash
npm install --no-save playwright
npx playwright install chromium
python -m http.server 4173
```

In another terminal, run:

```bash
node scripts/e2e-smoke.mjs
```

The suite opens the homepage, component showcases, documentation, designer resources, motion studio, and templates at desktop (1440px) and mobile (390px) widths. It checks successful responses, page titles/content, JavaScript page errors, horizontal overflow, and the theme toggle where present.

GitHub Actions runs the same checks and uploads screenshots when browser checks fail.

## What these checks do not prove

- They do not replace manual visual review across browsers and real devices.
- They do not certify WCAG conformance or test every screen-reader combination.
- They do not validate every possible component state or application integration.
- The Figma plugin must still be run inside Figma to verify its generated native objects.

Treat automated checks as a safety net, not a blanket production-readiness certification.
