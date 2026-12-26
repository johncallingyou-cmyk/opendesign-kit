# Contributing to OpenDesign Kit

Thanks for helping improve OpenDesign Kit. Contributions can include a bug fix, clearer documentation, an accessibility improvement, a reusable component pattern, or a better example.

The project is intentionally lightweight: keep contributions approachable and avoid adding build tools or dependencies unless a proposal has been discussed first.

## Before you start

- Check existing documentation, components, and open issues so work does not overlap.
- For a substantial feature or a new dependency, open an issue first to discuss the need and scope.
- Keep pull requests focused. One coherent improvement is easier to review than a collection of unrelated changes.

## Suggested workflow

1. Fork the repository.
2. Create a descriptive branch from the latest `main`.
3. Make the smallest complete change that solves the problem.
4. Preview affected HTML pages in a current browser.
5. Check keyboard navigation, focus visibility, responsive behavior, and reduced-motion behavior where relevant.
6. Review your diff for broken links, accidental formatting changes, and unrelated edits.
7. Open a pull request against `main` and explain the problem, solution, and how you tested it.

Example branch names:

```text
docs/improve-setup-guide
feat/alert-component
fix/mobile-navigation
```

## Component and code guidelines

- Use semantic HTML elements and valid, readable markup.
- Prefer native browser behavior over custom JavaScript when it meets the need.
- Use existing design tokens and shared classes where practical.
- Keep styles scoped and avoid changing unrelated component behavior.
- Make layouts work on small screens as well as desktop.
- Provide visible focus states and accessible names.
- Do not use color alone to communicate meaning.
- Respect `prefers-reduced-motion`.
- Include concise usage examples and document limitations.
- Do not add external dependencies or a build step without prior discussion.

See the [component authoring guide](documentation/component-authoring.md) for the expected structure of a new component note.

## Documentation guidelines

- Write for someone opening the repository for the first time.
- Include the exact file paths and commands needed to follow a step.
- Keep code snippets consistent with the current source.
- Clearly label illustrative or sample data.
- Avoid claiming a feature is interactive, connected, or production-ready unless it is.

## Automated checks

Run `python scripts/validate_site.py` from the repository root to check local HTML links, fragment targets, and duplicate IDs. GitHub Actions runs this check on pushes and pull requests. This smoke test does not replace browser or accessibility testing.

## Pull request checklist

Before submitting, check the items that apply:

- [ ] The change has a clear purpose and focused scope.
- [ ] HTML and CSS follow existing conventions.
- [ ] Links and relative asset paths work.
- [ ] The affected page was previewed in a browser.
- [ ] Keyboard focus and navigation were checked.
- [ ] The layout was checked at a narrow viewport.
- [ ] Documentation explains usage and important limitations.
- [ ] No credentials, secrets, generated junk, or unrelated files are included.

If a check was not performed, say so in the pull request rather than marking it complete.

## Reporting issues

Include the page or file affected, the steps to reproduce, the expected result, the actual result, and screenshots where they help explain a visual issue. For accessibility issues, include the keyboard or assistive-technology path if known.

## Review and scope

Maintainers may ask for changes, clarification, or a smaller scope before accepting a contribution. Opening a pull request does not guarantee that it will be merged.

Thank you for making the project more useful for everyone.
