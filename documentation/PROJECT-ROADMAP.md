# OpenDesign Kit — delivery roadmap

Last updated: 29 December 2026

This page records implementation status separately from items that still require external Figma access or manual review.

## Phase status

| Phase | Scope | Status | Evidence |
|---|---|---|---|
| 1. Foundation and quality | Static checks, browser checks, responsive and interaction smoke tests | Implemented | `scripts/validate_site.py`, `scripts/validate_components.py`, Playwright CI |
| 2. Visual experience | Homepage redesign, interactive token studio, live responsive preview, navigation and motion polish | Implemented in repository | `index.html`, `src/home-lab.js`, shared responsive styles |
| 3. Component expansion | Advanced reusable controls and patterns | Implemented in code | 49 framework-free exports; advanced showcase |
| 4. Figma parity | Native components, shared tokens, variants and Code Connect | Partial | Repository generator defines 49 families; the linked Figma file has not been updated to all 49 and Code Connect remains pending |
| 5. Templates | Reusable product and website starters | Implemented | Landing page, analytics dashboard, CRM workspace, storefront and creative portfolio |
| 6. Release quality | CI, browser automation, accessibility checks and regression safety net | Implemented with scope limits | Desktop/mobile Playwright checks and axe scan on advanced component showcase |

## Latest experience improvements\n\n- Homepage now opens with a clearer design-to-code proposition and a live studio for accent colour, corner radius and desktop/mobile preview.\n- Token values can be copied as CSS custom properties; the studio provides local feedback and does not silently edit project files.\n- Component catalogue includes instant search across patterns and examples, with a keyboard shortcut (`/`) and Escape-to-clear behaviour.\n- Motion remains progressive and respects the operating-system reduced-motion preference.\n\n## What is included

- 49 framework-free JavaScript component exports.
- Shared CSS tokens and component styles.
- Interactive component catalogues, including advanced patterns.
- A 49-family native Figma component generator in `figma/native-component-builder/`.
- A template gallery and five starter templates.
- GitHub Actions static, API-contract, browser and targeted accessibility checks.

## Remaining release gates

### Live Figma library

The repository-side Figma generator is prepared, but it has not been executed into the linked Figma file. The Figma MCP connection returned a Starter-plan tool-call limit when the library audit was attempted. The linked file therefore remains the previously documented three-page library with a smaller set of native component/pattern sets. The generator must be run in a new or duplicate Figma Design file, inspected, and then reconciled with the existing file. Code Connect mappings are also not attached.

### Manual visual and accessibility review

Automated checks cover Chromium at desktop and mobile viewport sizes and run axe against the advanced component showcase. They are not a substitute for visual review on real devices, Safari/Firefox checks, screen-reader testing, or a complete WCAG audit.

## Definition of done

The repository implementation is ready for a release candidate when the main-branch CI is green. The complete design-to-code system should only be called fully finished after the generated native Figma library is run and visually inspected, component parity is reconciled against the actual Figma file, and the remaining manual accessibility/browser checks are completed.
