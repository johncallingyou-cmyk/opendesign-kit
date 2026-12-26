# Tooltips

Tooltips provide brief supplementary context on hover and keyboard focus.

## Example

```html
<span class="tooltip-wrap">
  <button type="button" aria-describedby="tip">More info</button>
  <span role="tooltip" id="tip">Helpful context.</span>
</span>
```

Keep tooltip content short. The trigger references the tooltip with `aria-describedby`. Do not put essential instructions or interactive controls inside a tooltip; keep important information visible in the page. This CSS-only pattern does not implement touch-specific disclosure behavior.

See [live tooltip examples](../../examples/components.html#tooltips).
