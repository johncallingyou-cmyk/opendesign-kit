# Figma ↔ Developer Component Parity

OpenDesign Kit maintains one component contract across design and implementation. The Figma library is the visual source of truth for appearance and variants; the code library is the behavioural source of truth for semantics, keyboard support and runtime behaviour. Neither side is considered complete when the other is missing.

## Component coverage

| Category | Component | Figma asset specification | Developer implementation |
|---|---|---|---|
| Actions | Button | Type: primary/secondary/tertiary/destructive; size: sm/md/lg; icon-only; states: default/hover/focus/pressed/disabled/loading | Semantic `button` or link; disabled and busy semantics |
| Actions | Button group / segmented control | Horizontal and compact; selected state; wrapping rules | Group semantics; `aria-pressed` or tab semantics as appropriate |
| Actions | Icon button / FAB | Icon, hit-area, tooltip, placement | Accessible name; minimum touch target; tooltip optional |
| Inputs | Text field / search / textarea | Label, placeholder, helper, error, success, disabled, read-only | Label association, native input, validation and live error text |
| Inputs | Select / combobox | Closed, open, selected, disabled, error; option density | Native select/datalist where suitable; custom combobox only when needed |
| Inputs | Checkbox / radio group | Checked, unchecked, mixed, focus, disabled, error | Native controls and fieldset/legend |
| Inputs | Switch / toggle | On/off, focus, disabled, label placement | Checkbox with switch semantics |
| Inputs | Number field / stepper | Min/max, increment/decrement, disabled | Numeric input; bounded step actions |
| Inputs | Slider / range | Track, thumb, min/max, ticks, value label | Native range with accessible name and output |
| Inputs | Date / time picker | Calendar, selected date, range, time field, mobile/native variant | Native date/time by default; custom calendar only with full keyboard model |
| Inputs | File upload / drop zone | Empty, drag-over, selected, error, progress | File input, drag/drop, size/type validation |
| Inputs | Chips / tags | Default, selected, removable, disabled | Buttons or list items with clear remove labels |
| Navigation | Breadcrumbs | Current, linked, truncated | Navigation landmark and ordered list |
| Navigation | Tabs | Selected, hover, focus, disabled; horizontal/scrollable | Tablist, tabs, panels, arrow-key support |
| Navigation | Pagination | Current, previous/next, disabled, compact | Navigation landmark, current page and real links/actions |
| Navigation | Menu / dropdown menu | Trigger, open, item, separator, destructive, disabled | Button trigger, menu keyboard model and dismissal |
| Overlays | Dialog / alert dialog | Sizes, header/body/footer, confirmation/destructive | Native dialog or accessible dialog pattern; focus management |
| Overlays | Drawer / bottom sheet | Left/right/bottom, mobile full-height, drag handle, scrim | Modal/non-modal semantics, focus and escape handling |
| Overlays | Popover / tooltip | Placement, trigger, open, dismiss | Keyboard and pointer behaviour; tooltip is non-interactive |
| Disclosure | Accordion | Single/multiple open, disabled, icon placement | Details/summary or APG-compliant disclosure |
| Data | Table | Header, sortable, selected, density, empty/loading | Table semantics, sort buttons, responsive overflow |
| Data | List / list item | Leading/trailing content, selectable, interactive | Lists and buttons/links with correct semantics |
| Data | Progress / meter | Determinate/indeterminate, size, label, thresholds | Progressbar/meter semantics and value text |
| Data | Skeleton | Text, avatar, card, table rows | Decorative loading placeholders; announce loading status separately |
| Data | Carousel / scroller | Slides, controls, pagination, mobile swipe | Buttons, labels, focusable slides, reduced-motion handling |
| Feedback | Badge / status | Neutral/success/warning/danger/info | Text status; do not rely on colour alone |
| Feedback | Alert / banner | Severity, inline/page, dismissible | Alert/status role based on urgency |
| Feedback | Toast / snackbar | Success/info/error, action, duration | Live region; pause/dismiss policy |
| Feedback | Empty state | No data, no results, error, first-use | Helpful explanation and next action |
| Feedback | Loading / spinner | Inline, button, page; size | Accessible loading label and reduced motion |
| People | Avatar / avatar group | Image, initials, fallback, presence, overflow | Alt/fallback, group label and presence text |
| People | Rating | Read-only and interactive, half-step if needed | Accessible radio group or labelled output |
| Navigation | Breadcrumbs / links | Current page, hierarchy, internal/external | Navigation landmark, ordered list and safe external-link attributes |
| Inputs | Date/time picker | Native desktop/mobile, min/max, disabled, error | Native date/time controls by default |
| Inputs | File upload / drop zone | Empty, drag-over, selected, error, disabled | Native file input, drag/drop callback; transport remains app-owned |
| Actions | Segmented control / button group / FAB | Selected, disabled, compact, touch target | Button group with pressed state and accessible FAB name |
| Data | List / meter / carousel | Density, thresholds, slide states and controls | Semantic lists, native meter, labelled manual carousel |
| Utilities | Search / tooltip / popover / divider / spinner | Clear, open/closed, placement, loading | Native search input, tooltip fallback, Escape-dismissible popover, separator and status |

## Responsive contracts

- Desktop: roomy layouts, inline form fields where space supports scanning, full data table and side navigation.
- Tablet: reduce columns and gutters; preserve control size and reading order.
- Mobile: stack forms, use full-width primary actions when helpful, use bottom sheets for suitable modal tasks, allow horizontal table scrolling with a visible affordance, and make tab/navigation overflow deliberate.
- Touch targets: aim for at least 44 × 44 CSS px for primary touch controls.
- Never solve mobile by merely shrinking desktop components.

## Component definition of done

1. Figma main component exists with named, independent properties (type, size, state, icon, density, responsive mode).
2. Variants include all meaningful states; do not create a variant for every arbitrary content value.
3. Component has usage guidance, anatomy, spacing and accessibility notes.
4. Coded counterpart exists and uses semantic HTML; JavaScript is only added where native browser behaviour is insufficient.
5. Keyboard, focus, screen-reader name/state, error and disabled behaviours are defined.
6. Desktop, tablet and mobile examples are documented.
7. Figma and code use the same token names and component terminology.
8. A parity row links to the corresponding Figma source and code/demo.

## Source references

- Figma libraries, components and variables: https://help.figma.com/hc/en-us/articles/360041051154-Guide-to-libraries-in-Figma
- Figma variants and component sets: https://help.figma.com/hc/en-us/articles/39636737843735-Components-collection-Variants-and-component-set-fundamentals
- Fluent 2 Figma-to-code UI kits: https://fluent2.microsoft.design/get-started/design
- Material Design components: https://m3.material.io/components
- Carbon components: https://carbondesignsystem.com/components/overview/
- Adobe Spectrum Web Components: https://opensource.adobe.com/spectrum-web-components/
- Atlassian components: https://atlassian.design/components
- Radix primitives: https://www.radix-ui.com/primitives/docs/components
- WAI-ARIA Authoring Practices: https://www.w3.org/WAI/ARIA/apg/patterns/

This is a curated, product-useful baseline, not a claim to include every component ever published on the internet. Platform-specific system UI, niche enterprise widgets and highly specialized domain components should be added when a real use case requires them.


## Native Figma generation

The native Figma library is available at [OpenDesign Kit — Design System](https://www.figma.com/design/9xLQbO0tpwCHiXLN8obQnf). The repository also includes an optional local generator at [figma/native-component-builder](../figma/native-component-builder/README.md). The developer token export is [src/design-tokens.css](../src/design-tokens.css). The expanded live developer catalogue is [Extended Components](../examples/extended-components.html), and the new component parity examples are in [Component Families](../examples/component-families.html).


## Implemented native library

- [OpenDesign Kit — Figma Design System](https://www.figma.com/design/9xLQbO0tpwCHiXLN8obQnf) is the editable native Figma file. It contains the Foundations page (semantic color specimens, typography ramp, spacing and radius), Components page (Button, Badge, Text field, Checkbox, Switch, Avatar, Alert, Progress), and Patterns page (Tabs, Menu item, Pagination item, Accordion, Dialog action footer, Drawer/bottom sheet, Data table row, Skeleton, Toast, Empty state).
- The Figma file is on a Starter plan, which limits this file to three pages and one mode per variable collection. The Foundations, Components and Patterns pages fit within that limit.
- The matching framework-free developer API is in [src/components.js](../src/components.js) and [src/components.css](../src/components.css), with usage guidance in [DEVELOPER-COMPONENTS.md](DEVELOPER-COMPONENTS.md).
- The Figma library uses native Variables and component sets; component sets are named to match developer exports.
- The current linked Figma file contains the component and pattern sets listed above. Additional component families are not yet native sets in that file. The expanded local Figma plugin generator now defines 49 editable native component families (each with Default and Disabled variants and an exposed Label property); it must be run in a duplicate/new Figma file to materialize those sets.\n- Code Connect mappings are still not attached. The Figma MCP Starter-plan call limit blocked the required live-file reads and writes in this session; the repository-side generator and parity checks are complete, but the Figma file and Code Connect are not being represented as finished.


## Current completion status

| Layer | Status | Evidence |
|---|---|---|
| Developer API | Implemented | 42 framework-free exports in `src/components.js` |
| Interactive examples | Implemented | [Component Families](../examples/component-families.html) and [Extended Components](../examples/extended-components.html) |
| Shared visual tokens | Implemented | [CSS tokens](../src/design-tokens.css) and [component styles](../src/components.css) |
| Figma native library (linked file) | Partial | 19 documented component/pattern sets across the existing three pages |
| Figma native library (generator) | Prepared, not run in the linked file | [Native builder](../figma/native-component-builder/README.md) defines 49 component families |
| Code Connect | Pending | Requires live Figma node IDs and an available Figma MCP write allowance |
| CI contract checks | Implemented | `scripts/validate_components.py` plus JavaScript syntax and local-link checks |

The plugin generator is an editable Figma Design plugin, not a remote API shortcut. Run it in a duplicate or new Design file first: it replaces only its own `ODK ·` pages and creates a 49-family component library with two state variants per family. The existing linked library is not silently modified by a GitHub commit.


## Advanced code-side additions

The developer API now includes native-control patterns for date selection and multi-selection, plus Combobox, CommandPalette, TreeView, NotificationCenter and Sparkline. These additions are documented as code-side coverage until matching native component sets are generated and reviewed in the linked Figma library. This distinction is intentional: parity is not claimed solely because an item exists in JavaScript.


The latest developer API includes seven additional advanced patterns: DatePicker, MultiSelect, Combobox, CommandPalette, TreeView, NotificationCenter and Sparkline. The Figma generator inventory also includes these families plus a Kanban Column foundation. The generated sets are prepared in repository code; they are not asserted to exist in the linked Figma file until the plugin is run and verified there.
