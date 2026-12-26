# Cards

Use `.card` to group related content. A card should communicate one idea and have a clear heading hierarchy.

## Variants

- `.card` — standard content container.
- `.card-featured` — highlighted content when one option genuinely needs emphasis.
- `.card-grid` — responsive grid wrapper for a group of cards.

## Example

```html
<article class="card">
  <h3>Card title</h3>
  <p>A concise description of the content.</p>
</article>
```

Use semantic elements such as `article` when the card can stand independently. Avoid making a whole card clickable unless the interaction and keyboard behavior are implemented deliberately.

See [live card examples](../../examples/components.html#cards).
