# OpenDesign Kit — Native Figma Component Builder

This folder contains a **Figma plugin** that creates real, editable Figma objects inside the currently open Figma Design file.

It generates:
- `ODK · 01 Foundations`: native color, spacing and radius Variables, color swatches, typography samples and spacing references.
- `ODK · 02 Components`: native component sets with Auto Layout and named variants for Buttons (type × size × state), Badges (tone) and Text fields (state).

The plugin only replaces pages whose names begin with `ODK ·`; it leaves all other pages alone. Rerunning is safe for its generated pages. It reuses matching OpenDesign Kit variables and updates their values/scopes.

## Existing native Figma file\n\nThe linked [OpenDesign Kit — Design System](https://www.figma.com/design/9xLQbO0tpwCHiXLN8obQnf) contains three editable pages and the existing component/pattern sets listed in the parity specification. The 42-family generator below is prepared in code but has not been run into that linked file.\n\n## Run in Figma

1. Download this repository or open the `figma/native-component-builder` folder locally.
2. Open the Figma desktop app and a Figma Design file where you want the library.
3. Open **Plugins → Development → Import plugin from manifest…**
4. Select this folder's `manifest.json`.
5. Run **OpenDesign Kit — Native Component Builder** from Plugins → Development.
6. The plugin creates three ODK pages, native Variables and the 42 component sets. For the first run, use a duplicate or new file so the existing library remains intact.
7. Inspect the component sets, refine any product-specific visual choices, then publish the file as a library from Figma Assets / Libraries if your workspace plan permits it.

## Important

- This is a local development plugin. It does not silently edit a Figma file or publish a library from GitHub.
- The generator creates 42 native component sets, each with Default and Disabled variants, Auto Layout and a text Label property. The SVG boards elsewhere in this repo remain reference sheets.
- The plugin needs to be run in Figma Design (desktop) by someone with edit access to the destination file. The manifest uses a local development placeholder ID; when creating/publishing a registered Figma plugin, replace it with the ID Figma assigns. The Starter plan may limit page count and plugin execution; run in a duplicate/new file and verify the resulting page count before publishing.
- Components are intentionally a foundation. Add more patterns using the same token and naming conventions; avoid generating every possible content permutation as a variant.
- Figma API support and layout behaviour can change; test in a duplicate/design-system file before publishing to a shared team library.

## Parity

The corresponding code tokens are in `src/design-tokens.css`; the interactive catalogue is at `examples/extended-components.html`; the implementation contract is `documentation/COMPONENT-PARITY.md`.

## Official API references

- https://developers.figma.com/docs/plugins/api/
- https://developers.figma.com/docs/plugins/api/properties/figma-combineasvariants/
- https://developers.figma.com/docs/plugins/api/properties/nodes-layoutmode/
- https://developers.figma.com/docs/plugins/api/properties/nodes-layoutsizinghorizontal/
