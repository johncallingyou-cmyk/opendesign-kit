# OpenDesign Kit

A lightweight, open-source starter library of reusable interface patterns, design tokens, and responsive HTML/CSS examples.

OpenDesign Kit is an early-stage project for exploring practical, accessible UI foundations that can be reused and adapted across digital products.

## Explore the project

- **Project roadmap and completion status:** [See the six-phase delivery and remaining external dependencies](documentation/PROJECT-ROADMAP.md)

- **Live demo:** https://johncallingyou-cmyk.github.io/opendesign-kit/\n- **Live design studio:** [Tune accent colour, radius and responsive preview](https://johncallingyou-cmyk.github.io/opendesign-kit/#studio)\n- **Searchable component catalogue:** [Find a component or pattern](https://johncallingyou-cmyk.github.io/opendesign-kit/examples/extended-components.html)
- **Documentation:** [Browse the guides](documentation/index.html)
- **Design tokens:** [Customize the visual foundations](documentation/design-tokens.html)
- **Getting started:** [Set up and use the library](documentation/getting-started.md)
- **Component playground:** [Try interactive examples](examples/components.html)
- **Designer resources:** [Download Figma-ready SVGs, layouts and design tokens](designers/index.html)
- **Native Figma design system:** [Open the editable Figma library](https://www.figma.com/design/9xLQbO0tpwCHiXLN8obQnf) (existing three-page library)
- **Figma component builder:** [Generate 49 native component families](figma/native-component-builder/README.md) in a duplicate or new Figma Design file
- **Developer components:** [Reusable vanilla JS component API](documentation/DEVELOPER-COMPONENTS.md)
- **Component styles:** [Token-aligned CSS](src/components.css)
- **Shared developer tokens:** [CSS design tokens](src/design-tokens.css)
- **Component authoring:** [Add a reusable pattern](documentation/component-authoring.md)
- **Contributing:** [How to contribute](CONTRIBUTING.md)

## What's included

- CSS custom properties for color, typography, spacing, borders, and elevation
- 49 reusable framework-free JavaScript component exports and interactive examples
- Figma-native component-set generator with Default/Disabled variants and shared token foundations
- Figma-ready editable SVG components, landing/dashboard/mobile layouts, and shared design tokens
- Responsive layout foundations and reusable component classes
- Examples for buttons, cards, forms, navigation, feedback, data display, and disclosure patterns
- Responsive landing page and dashboard starters
- Accessibility and contribution guidance

## Quick start

Clone or download the repository:

```bash
git clone https://github.com/johncallingyou-cmyk/opendesign-kit.git
cd opendesign-kit
```

Open `index.html` in a browser. No package installation, build step, or framework is required for the current static HTML/CSS examples.

For a local web server, run `python -m http.server 8000` from the repository root and open `http://localhost:8000`.

## Project structure

- `src/styles.css` — shared site foundations and page styles
- `src/design-tokens.css` — semantic developer tokens
- `src/components.js` / `src/components.css` — reusable framework-free component API and styles
- `examples/` — starter, extended and advanced interactive showcases
- `documentation/` — setup, API, parity, quality and project status guides
- `figma/native-component-builder/` — editable native Figma library generator
- `templates/` — template gallery, analytics dashboard, landing page, CRM, storefront and portfolio starters
- `scripts/` — static validation and browser smoke tests

## Project status

OpenDesign Kit is a framework-free design system starter. The repository includes reusable CSS foundations, 49 JavaScript component exports, interactive examples, responsive templates, and a Figma component generator. Automated browser checks cover key routes and responsive layout; they do not replace product-specific accessibility review or assistive-technology testing.

## Quality checks

Run `python scripts/validate_site.py` for local links, anchors, and duplicate IDs. For browser checks, install Playwright with `npm install --no-save playwright @axe-core/playwright`, install Chromium with `npx playwright install chromium`, start `python -m http.server 4173`, then run `node scripts/e2e-smoke.mjs`. See [quality checks](documentation/quality-checks.md) for scope and limitations.

## Contributing

Issues, feedback, documentation improvements, and focused pull requests are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) before proposing a substantial change.

## License

Released under the [MIT License](LICENSE).
