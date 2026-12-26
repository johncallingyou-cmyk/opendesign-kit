# Forms

Associate every form control with a visible `label`. Use native input types and constraints where they fit the task.

## Example

```html
<div class="field">
  <label for="email">Email address</label>
  <input id="email" name="email" type="email" required>
</div>
```

The `.field` class provides consistent label, input, and hint spacing. Use `required`, suitable input types, and native validation as a baseline. In production, explain errors in text and connect messages to fields with `aria-describedby` where appropriate.

The showcase form demonstrates browser validation and a local success message; it does not send or store data.

See [live form example](../../examples/components.html#forms).
