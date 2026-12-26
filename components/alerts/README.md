# Alerts & feedback

Alerts present contextual information that deserves attention. Keep copy short, specific, and actionable when possible.

## Variants

- `.alert-info` — general information.
- `.alert-success` — successful outcome.
- `.alert-warning` — caution or action needed.
- `.alert-danger` — error or critical issue.

## Example

```html
<div class="alert alert-info" role="status">
  <strong>Heads up</strong>
  <span>A short, useful message.</span>
</div>
```

Use `role="status"` for non-urgent updates and `role="alert"` only for important, time-sensitive messages. Avoid announcing the same information repeatedly.

See [live alert examples](../../examples/components.html#alerts).
