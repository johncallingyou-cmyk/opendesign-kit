# Responsive layout recipes

Use these recipes when turning the Desktop and Mobile SVG page starters into production Figma frames.

## Breakpoint model

| Context | Reference frame | Layout |
|---|---:|---|
| Mobile | 390px | Single column, 16px side padding |
| Small mobile check | 360px | Single column, no horizontal overflow |
| Large mobile check | 430px | Single column; content may gain breathing room |
| Tablet | 834px | 2-column where useful, 24px side padding |
| Desktop | 1440px | 12-column grid, 32px side padding |
| Wide desktop | 1600px | Centered max-width content; avoid stretching text |

Treat these as starting frames, not rigid device detection rules. Let content and available width determine layout transitions.

## Component behaviour by platform

| Pattern | Desktop | Mobile |
|---|---|---|
| Buttons | Hug content; inline groups allowed | 48–52px high; primary actions may Fill |
| Forms | Two columns for related short fields where appropriate | One field per row; full-width controls |
| Cards | 2–3 columns; denser information | Single-column stack; simplified metadata |
| Navigation | Top navigation or sidebar | Compact top bar, bottom tabs or sheet |
| Tables | Full table with aligned columns | Prioritised columns or row cards; preserve key data |
| Dialogs | Centered modal | Full-height sheet or near-full-width dialog |
| Filters | Inline toolbar | Filter sheet or horizontal scroll chips |
| Page actions | Header or content toolbar | Sticky bottom action only when it does not obscure content |

## Auto Layout and constraints
- Use Auto Layout for all content groups and component internals.
- Use Fill container for responsive cards and fields; Hug contents for labels and icon buttons.
- Set text layers to Auto height and allow wrapping.
- Use min/max widths for desktop content columns instead of fixed widths.
- Use wrapping button groups on tablet; switch to stacked or full-width actions on narrow mobile.
- Keep sticky elements outside scroll content and annotate safe-area insets for mobile prototypes.

## Mobile usability checks
- No horizontal scrolling at 360px.
- Primary touch controls are at least 44×44px; 48px or larger is preferred.
- Form labels remain visible when fields are populated.
- Keyboard does not cover the focused field or primary action.
- Bottom navigation does not overlap page content; include bottom safe-area spacing.
- Content remains usable with long names, validation errors and larger text.
- Important actions are reachable one-handed where practical.

## Desktop usability checks
- Layout does not become excessively wide at 1600px.
- Keyboard focus order follows the visual hierarchy.
- Hover is never the only way to reveal an action.
- Sidebar and top navigation have clear active states.
- Dense data tables retain alignment and readable row spacing.
