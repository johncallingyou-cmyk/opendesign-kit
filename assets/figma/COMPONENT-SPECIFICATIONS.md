# OpenDesign Kit — Figma component specifications

This document turns the SVG starter sheets into a consistent, production-oriented Figma library. Use the same component names on desktop and mobile; adapt dimensions and layout behaviour per platform.

## Figma page and section structure

Create these pages in a Figma file:

1. **00 — Cover & foundations**: library description, color variables, type styles, spacing, radii, breakpoints.
2. **01 — Desktop components**: desktop buttons, cards, fields, feedback, navigation.
3. **02 — Mobile components**: mobile buttons, cards, fields, feedback, app navigation.
4. **03 — Patterns**: forms, empty states, tables, dashboard panels, mobile commerce flow.
5. **04 — Templates**: landing page, dashboard, mobile app screens.
6. **99 — Playground**: scratch space for product-specific exploration.

## Naming convention

Use `Category/Component/Variant/State` for component sets and layers. Examples:

- `Action/Button/Primary`
- `Action/Button/Secondary`
- `Action/Button/Primary/Disabled`
- `Input/Text field/Default`
- `Input/Text field/Focused`
- `Navigation/Bottom tabs/Active`
- `Card/Metric/Positive`

Keep layer names meaningful: `Container`, `Leading icon`, `Label`, `Supporting text`, `Trailing icon`. Avoid names such as `Frame 42` or `Rectangle 8`.

## Component property model

| Component | Suggested Figma properties |
|---|---|
| Button | `Kind: Primary / Secondary / Tertiary / Destructive`; `Size: S / M / L`; `State: Default / Hover / Pressed / Focused / Disabled`; `Icon: None / Leading / Trailing`; `Width: Hug / Fill` |
| Text field | `State: Default / Focused / Filled / Error / Disabled`; `Label: On / Off`; `Leading icon: On / Off`; `Helper: On / Off` |
| Card | `Type: Content / Metric / Media / Featured`; `Density: Comfortable / Compact`; `Action: None / Link / Button` |
| Badge | `Tone: Neutral / Info / Success / Warning / Danger`; `Size: S / M` |
| Checkbox | `State: Unchecked / Checked / Indeterminate / Disabled` |
| Radio | `State: Unselected / Selected / Disabled` |
| Select | `State: Default / Focused / Open / Selected / Error / Disabled` |
| Navigation | `Platform: Desktop / Mobile`; `State: Default / Active` |

Use component properties and variants rather than duplicating visually identical components with different layer names.

## Auto Layout recipes

### Buttons
- Horizontal Auto Layout; center align; 8px icon-to-label gap.
- Hug contents by default; allow a Fill container width option.
- Desktop heights: 36px compact, 44px default, 48px large.
- Mobile heights: 48px default, 52px primary emphasis; do not go below 44px for primary touch controls.
- Horizontal padding: 16–20px; radius: 10–12px.

### Text fields
- Vertical label + control + helper stack; 6px label gap and 6px helper gap.
- Desktop control height: 44px; mobile: 52–54px.
- Field width: Fill container. Preserve visible labels; placeholders are not label replacements.
- Error message sits below the control and remains in the component's vertical flow.

### Cards
- Vertical Auto Layout; padding 16–24px desktop, 16px mobile.
- Desktop grid may use multiple columns; mobile cards stack in one column.
- Keep card actions in a predictable footer area. Avoid fixed heights where text can wrap.

### Navigation
- Desktop: horizontal top navigation or persistent sidebar depending on information architecture.
- Mobile: compact top bar plus bottom tabs (typically 3–5 destinations) or a menu sheet. Do not shrink desktop navigation labels into a cramped row.

## Responsive design rules

- Mobile design frame: 390px baseline; validate at 360px and 430px.
- Tablet frame: 834px baseline; validate at 768px and 1024px.
- Desktop frame: 1440px baseline; validate at 1280px and 1600px.
- Mobile content side padding: 16px; tablet: 24px; desktop: 32px.
- Mobile default grid: 1 column; tablet: 2 columns where content permits; desktop: 12-column layout.
- Use Fill container for flexible widths and Hug contents for labels/actions.
- Avoid fixed widths for text blocks and avoid fixed heights for content cards.
- Keep essential actions reachable without precision tapping; target at least 44×44px.
- Test long labels, translated strings, 200% text zoom and keyboard focus.

## Accessibility and states

Provide default, hover (where applicable), pressed, focus-visible, disabled, loading and error states for interactive controls. Do not communicate status using color alone. Keep text contrast readable and focus indicators visible. Respect reduced-motion preferences in the implemented web experience.

## Handoff checklist

- [ ] Desktop and mobile components share the same semantic names.
- [ ] Variants represent meaningful states, sizes and types.
- [ ] Auto Layout is used for content-driven components.
- [ ] Mobile controls meet touch-target guidance.
- [ ] Breakpoint behaviour is documented for each page pattern.
- [ ] Color and type styles reference shared tokens.
- [ ] Focus, disabled, error and loading states are included.
- [ ] Design annotations explain any behaviour that cannot be inferred from static artwork.

The SVG sheets are importable vector starting points. This specification describes how to assemble them into native Figma component sets; the SVG files themselves do not contain Figma Auto Layout or component metadata.
