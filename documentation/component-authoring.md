# Component authoring guide

Use this guide when adding a new reusable pattern to OpenDesign Kit.

## What belongs in the library?

A component should solve a recognizable interface need and be reusable beyond one specific page. Prefer a small, composable pattern over a large one-off section.

Before adding one, check whether an existing component or native HTML element already solves the problem.

## Recommended files

For a new component named `alerts`, use a focused folder:

```text
components/
└── alerts/
    └── README.md
```

Add the working example to `examples/components.html` and place shared styles in `src/styles.css`. Keep page-specific styles out of the global component layer.

## Component note structure

Each component README should explain:

1. **Purpose** — what the pattern is for and when to use it.
2. **Variants** — supported classes or states, including when not to use them.
3. **Markup** — a minimal, valid HTML example.
4. **Accessibility** — semantics, keyboard behavior, labels, and state communication.
5. **Limitations** — what the starter does not implement.
6. **Live example** — a relative link to the relevant showcase section.

## HTML and CSS conventions

- Use semantic elements and descriptive class names.
- Keep the markup minimal and avoid unnecessary wrapper elements.
- Reuse existing custom properties for color, spacing, typography, and shape.
- Include hover, focus-visible, disabled, and other relevant states.
- Do not remove the browser focus outline without a clear replacement.
- Make the pattern usable at narrow widths.
- Use native controls and browser behavior where practical.
- Avoid global element selectors for component-specific styling.

## Interaction and accessibility

Document whether a pattern is presentational or interactive. If it needs JavaScript, explain the expected behavior and keep the example understandable.

For interactive patterns, consider keyboard operation, focus order, accessible names, state announcements, and what happens when JavaScript is unavailable. Do not claim accessibility conformance based on visual styling alone.

## Sample content and integrations

Mark placeholder content and sample data clearly. Do not imply that a static example is connected to an API, stores data, or performs a real transaction.

## Before submitting

Preview the showcase page, test the component with a keyboard, check a narrow viewport, verify relative links, and follow the [contribution guide](../CONTRIBUTING.md).
