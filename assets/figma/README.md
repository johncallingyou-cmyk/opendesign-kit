# OpenDesign Kit — Figma-ready resources

The design library is split into **Desktop** and **Mobile** sets. Both use the same component language and semantic tokens, but each has its own layout, sizing and interaction patterns.

## Desktop component library
- [Buttons](components/buttons.svg)
- [Cards](components/cards.svg)
- [Forms](components/forms.svg)
- [Feedback](components/feedback.svg)

## Mobile component library
- [Touch-first buttons](mobile/buttons.svg)
- [Stacked cards](mobile/cards.svg)
- [Mobile forms](mobile/forms.svg)
- [Mobile navigation](mobile/navigation.svg)

## Page layout starters
- [Desktop product landing page](layouts/landing-page.svg)
- [Desktop analytics dashboard](layouts/dashboard.svg)
- [Mobile app starter screens](layouts/mobile-app.svg)
- [Mobile commerce flow](mobile/layouts/commerce-flow.svg)

## Shared responsive tokens
- [Design tokens JSON](tokens.json)

Includes viewport guidance for mobile (360–430px), tablet (768–1024px), desktop (1280–1440px), and touch target guidance (44px minimum, 48px comfortable).

## Import into Figma
1. Download an SVG and drag it onto a Figma canvas, or use File → Place image.
2. Ungroup the imported SVG artwork to edit individual vector objects.
3. Create native Figma components from the elements you reuse; add variants for states and sizes.
4. Apply Auto Layout and responsive constraints in Figma to suit your actual product breakpoints.
5. Recreate the shared token values as Figma variables.

SVGs are editable vector assets, not native .fig files or preconfigured Figma component sets. The desktop and mobile sheets are starting patterns; use Auto Layout and constraints when turning them into production-ready components.

## Production-ready Figma setup
- [Component specifications](COMPONENT-SPECIFICATIONS.md): naming, component properties, variants and Auto Layout recipes.
- [Responsive layout guidelines](RESPONSIVE-GUIDELINES.md): desktop, tablet and mobile behaviours and validation checklists.
