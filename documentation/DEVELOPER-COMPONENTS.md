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
| Navigation | `Breadcrumbs`, `Link` | current-page semantics, internal/external destinations |
| Data display | `List`, `Meter`, `Carousel` | ordered/unordered, thresholds, keyboard-operable slides |
| Actions | `SegmentedControl`, `ButtonGroup`, `FloatingActionButton` | pressed state, grouped actions, accessible FAB name |
| Utilities | `Spinner`, `Tooltip`, `Popover`, `Divider` | status label, native tooltip fallback, dismissible disclosure, separator |
| Stepper | `Stepper` | value, min, max, callback |
| Input utilities | `TextArea`, `Select`, `RadioGroup`, `Slider`, `Chip`, `IconButton`, `SearchField`, `DateTimeField`, `FileUpload` | native input semantics, validation hooks, file selection/drop callbacks |

## Behaviour and accessibility

- Controls use native buttons, labels, inputs, fieldsets, tables, details/summary and dialog elements where appropriate.
- Callbacks return values; application state and data fetching remain the consuming application's responsibility.
- Dialog uses the native `<dialog>` element; call `showModal()` on the returned node.
- Drawer returns an overlay node; append it to `document.body` or your app root.
- Toast appends itself to `document.body` and removes itself after its duration.
- Tabs expose selected state, support Left/Right/Home/End keyboard navigation, and accept text or DOM-node panel content. Pagination provides previous/next actions and a page status; route-aware page links remain application-owned.
- Date and time controls deliberately use native browser inputs; use platform-native pickers rather than shipping a custom calendar without a complete keyboard and screen-reader model.
- File upload handles selection and drag/drop presentation only; dropped files are surfaced through the same callback. Upload transport, server validation, security scanning and progress are application responsibilities.
- Carousel is manually controlled (no autoplay), exposes slide labels and previous/next controls, and responds to left/right arrow keys while focused.
- Popover closes with Escape, returns focus to its trigger, and scopes its keyboard listener to the component rather than registering a document-wide listener.
- All components respect `prefers-reduced-motion` in the stylesheet.
- Components are framework-free DOM factories, not React/Vue wrappers.

## Responsive contract

Use full-width fields and stacked actions on narrow screens, keep touch controls at least 44px where practical, place bottom sheets on mobile, and allow data tables to scroll horizontally rather than crushing columns. The Figma component library documents the same responsive intent.


## Advanced component families

The API also exports `DatePicker`, `MultiSelect`, `Combobox`, `CommandPalette`, `TreeView`, `NotificationCenter`, and `Sparkline`. These are code-side additions; the current linked Figma file does not yet contain matching native sets for every advanced pattern. Use native date and multi-select controls where possible, and provide meaningful labels and callbacks.

```js
import { Combobox, CommandPalette, DatePicker, MultiSelect, NotificationCenter, Sparkline, TreeView } from "../src/components.js";
```
