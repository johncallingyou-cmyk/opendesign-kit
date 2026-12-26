# Breadcrumbs

Breadcrumbs show a page's location in a hierarchy and provide links to parent locations.

```html
<nav aria-label="Breadcrumb">
  <ol class="breadcrumbs">
    <li><a href="/projects">Projects</a></li>
    <li aria-current="page">Current project</li>
  </ol>
</nav>
```

Mark the current page with `aria-current="page"`. Keep the trail short and omit it when the hierarchy is shallow.

See [live breadcrumb example](../../examples/components.html#breadcrumbs).
