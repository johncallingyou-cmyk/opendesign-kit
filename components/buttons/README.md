# Buttons

Buttons trigger actions; links navigate to another location. Use the shared `.button` base class with a variant.

## Variants

- `.button-primary` — the main action in a section or flow.
- `.button-secondary` — a supporting action.
- `.button-quiet` — a low-emphasis action.
- `.button-danger` — a destructive action; pair it with clear wording.
- `:disabled` — communicates an unavailable action.

## Example

```html
<button class="button button-primary" type="button">Save changes</button>
<a class="button button-secondary" href="/docs">View documentation</a>
```

Use action-oriented labels, a real `type` on buttons, comfortable touch targets, and visible keyboard focus. Do not use a button for navigation.

See [live button examples](../../examples/components.html#buttons).
