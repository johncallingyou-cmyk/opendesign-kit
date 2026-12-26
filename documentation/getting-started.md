# Getting started

OpenDesign Kit is a lightweight collection of HTML/CSS foundations, reusable interface patterns, and starter page templates. The current project has no package manager, build pipeline, JavaScript framework, or runtime dependency.

## 1. Get the project

Clone the repository:

```bash
git clone https://github.com/johncallingyou-cmyk/opendesign-kit.git
cd opendesign-kit
```

Or download the repository as a ZIP from GitHub and extract it locally.

## 2. Preview it

Open `examples/index.html` in a modern browser. From the homepage you can open the component showcase and the two page templates.

- [Component showcase](../examples/components.html)
- [Landing page template](../templates/landing-page/index.html)
- [Dashboard template](../templates/dashboard/index.html)

No local server is required for these static examples. If you prefer a local server, run one from the repository root, for example:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000/examples/`.

## 3. Use the stylesheet in your own page

The shared stylesheet lives at `src/styles.css`. The path in your HTML link must be relative to the HTML file:

```html
<link rel="stylesheet" href="src/styles.css">
```

For a page inside `examples/`, use:

```html
<link rel="stylesheet" href="../src/styles.css">
```

Copy the relevant markup from [the component showcase](../examples/components.html) or the component notes in `components/`. Keep semantic HTML and change the content to fit your use case.

## 4. Customize design tokens

The top of `src/styles.css` defines shared custom properties for color, typography, spacing, shape, and elevation. Override the values to establish your own theme:

```css
:root {
  --color-primary: #2563eb;
  --color-primary-hover: #1d4ed8;
  --color-primary-soft: #eff6ff;
  --radius-card: 14px;
}
```

Prefer reusing or overriding tokens instead of scattering unrelated one-off values through component styles. Check existing token names before adding new ones.

## Project structure

```text
opendesign-kit/
├── assets/                 # Shared visual assets
├── components/             # Component usage notes
│   ├── buttons/
│   ├── cards/
│   ├── forms/
│   └── navigation/
├── documentation/          # Project and authoring guides
├── examples/               # Homepage and live component showcase
├── scripts/validate_site.py # Local HTML link and anchor smoke test
├── .github/workflows/       # Automated validation workflow
├── src/styles.css          # Tokens and shared styles
└── templates/               # Responsive page starters
    ├── landing-page/
    └── dashboard/
```

## Accessibility baseline

- Use semantic landmarks and keep heading levels in a logical order.
- Give every form control a visible label associated through `for` and `id`.
- Keep keyboard focus visible; do not remove outlines without an equally visible replacement.
- Check text, controls, and focus indicators for sufficient contrast.
- Use descriptive link text and meaningful accessible names for navigation landmarks.
- Do not communicate status through color alone.
- Respect `prefers-reduced-motion` and avoid unnecessary animation.
- Test layouts at narrow viewport widths and with keyboard-only navigation.

## Troubleshooting

**Styles are not loading:** Check the relative path to `src/styles.css` from the current HTML file. A page under `examples/` needs `../src/styles.css`.

**A template looks different from the homepage:** Templates share the stylesheet but have their own page-specific markup and styles. Open the template's own `index.html` file.

**A form does not send information:** The showcase form is a local demonstration only. It validates in the browser and displays a local message; no data is sent or stored.

**Dashboard numbers do not update:** The dashboard uses illustrative sample content. It is not connected to an API or analytics service.

## Project maturity and production use

OpenDesign Kit is an early-stage starter library, not a production-tested component framework. Class names and examples may evolve. Before shipping adapted code, validate browser support, accessibility, responsive behavior, and any real interactions in your own product.

## Next steps

- Read the [component authoring guide](component-authoring.md) before adding a new pattern.
- Review the [contribution guide](../CONTRIBUTING.md) before opening a pull request.
- Browse the [component notes](../components/).
