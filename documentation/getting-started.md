# Getting started

Open `examples/index.html` in a browser to preview the starter page. The current project is plain HTML and CSS, so no package installation, build tool, or framework is required.

## Project structure

- `src/styles.css` — design tokens, responsive foundations, and reusable styles.
- `components/` — usage notes for individual UI patterns.
- `templates/` — starter layouts for common product pages.
- `examples/index.html` — the live demonstration page.

## Using the styles

Add the stylesheet to your HTML document:

```html
<link rel="stylesheet" href="src/styles.css">
```

Reuse the provided classes or extend the CSS custom properties in `:root` to match your product brand. Prefer changing tokens over adding one-off values throughout your stylesheets.

## Design tokens

The stylesheet groups tokens for color, typography, spacing, shape, and elevation. Examples:

```css
:root {
  --color-primary: #4f46e5;
  --space-4: 16px;
  --radius-card: 18px;
}

.custom-panel {
  padding: var(--space-4);
  border-radius: var(--radius-card);
}
```

Keep token names meaningful and reuse existing values where possible so interfaces remain consistent.

## Accessibility checklist

- Use semantic landmarks and a logical heading order.
- Give every form control a visible, programmatically associated label.
- Keep keyboard focus clearly visible; do not remove outlines without an accessible replacement.
- Ensure text and interactive elements have sufficient color contrast.
- Make touch targets comfortable to use on small screens.
- Do not rely on color alone to communicate state.
- Respect the user's reduced-motion preference.

## Browser support

The starter uses modern CSS features including custom properties, Grid, Flexbox, and `:focus-visible`. Test in current evergreen browsers when adapting it for production.

## Production note

This repository is an early-stage starter, not a tested component framework. Validate accessibility, browser support, and interaction behavior in your own product before shipping.
