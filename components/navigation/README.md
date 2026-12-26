# Navigation

Use a semantic `nav` landmark with a descriptive accessible name. Keep link labels meaningful out of context and ensure links remain keyboard accessible.

## Example

```html
<nav aria-label="Main navigation">
  <a href="/work">Work</a>
  <a href="/about">About</a>
  <a href="/contact">Contact</a>
</nav>
```

The showcase includes a wrapping navigation pattern that adapts to narrow screens. For complex menus, add an explicit interaction model and test keyboard and screen-reader behavior rather than relying on visual styling alone.

See [live navigation example](../../examples/components.html#navigation).
