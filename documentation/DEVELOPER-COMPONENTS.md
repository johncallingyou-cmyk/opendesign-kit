# OpenDesign Kit — Developer component primitives

A dependency-free browser component layer that mirrors the native Figma library. Import from `src/components.js` and include `src/design-tokens.css` plus `src/components.css`.

```html
<link rel="stylesheet" href="./src/design-tokens.css">
<link rel="stylesheet" href="./src/components.css">
<script type="module">
  import { Button, Badge, TextField, Dialog } from "./src/components.js";
  document.querySelector("#app").append(
    Button({label:"Save changes"}),
    Badge({label:"Published",tone:"success"}),
    TextField({label:"Email",type:"email",required:true})
  );
</script>
```

## Component inventory

| Figma component set | Developer export | Variants / key props |
|---|---|---|
| Button / Primary, Button / Secondary | `Button` | variant, size, loading, disabled, label |
| Badge | `Badge` | neutral, success, warning, danger, info |
| Text field | `TextField` | default, focus, error, disabled; help/error |
| Checkbox | `Checkbox` | checked, disabled |
| Switch | `Switch` | checked, disabled |
| Avatar | `Avatar`, `AvatarGroup` | size, image/initials, overflow |
| Alert | `Alert` | info, success, warning, error |
| Progress | `Progress` | determinate / indeterminate |
| Tabs | `Tabs` | active index and change callback |
| Menu item | `Menu` | items, disabled, selection callback |
| Pagination item | `Pagination` | page, total, callback |
| Accordion | `Accordion` | single/multiple open |
| Dialog action footer | `Dialog` | confirm/cancel |
| Drawer / bottom sheet | `Drawer` | right or bottom placement |
| Data table row | `Table` | columns, rows, caption |
| Skeleton loading | `Skeleton` | text, avatar, card |
| Toast / snackbar | `Toast` | tone, duration |
| Empty state | `EmptyState` | title, message, action |
| Rating | `Rating` | value, max, callback |
| Stepper | `Stepper` | value, min, max, callback |
| Input utilities | `TextArea`, `Select`, `RadioGroup`, `Slider`, `Chip`, `IconButton` | semantic native controls |

## Behaviour and accessibility

- Controls use native buttons, labels, inputs, fieldsets, tables, details/summary and dialog elements where appropriate.
- Callbacks return values; application state and data fetching remain the consuming application's responsibility.
- Dialog uses the native `<dialog>` element; call `showModal()` on the returned node.
- Drawer returns an overlay node; append it to `document.body` or your app root.
- Toast appends itself to `document.body` and removes itself after its duration.
- Tabs and pagination expose ARIA state. Production applications should add arrow-key tab navigation and route-aware pagination as required by their product.
- All components respect `prefers-reduced-motion` in the stylesheet.
- Components are framework-free DOM factories, not React/Vue wrappers.

## Responsive contract

Use full-width fields and stacked actions on narrow screens, keep touch controls at least 44px where practical, place bottom sheets on mobile, and allow data tables to scroll horizontally rather than crushing columns. The Figma component library documents the same responsive intent.
