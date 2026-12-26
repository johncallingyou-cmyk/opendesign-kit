# Progress indicators

Use the native `progress` element to communicate completion. Always provide an associated visible label and meaningful value.

```html
<label for="upload-progress">Upload progress</label>
<progress id="upload-progress" value="72" max="100">72%</progress>
```

For indeterminate progress, omit the `value` attribute and explain the activity in text. Do not rely on the visual bar alone.

See [live progress examples](../../examples/components.html#progress).
