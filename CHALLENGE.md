# Article Explorer: Codex UI Workshop Challenge

**Timebox: 15 minutes**

## Problem statement

Article Explorer works, but its interface needs a clearer visual hierarchy, more consistent controls, and a better experience across screen sizes. Improve a focused part of the interface using Wikimedia Codex while keeping the application functional.

## Task requirements

Make focused improvements to the existing React application:

1. Replace at least two custom UI elements with appropriate **Codex CSS-only components**. Use the documented markup and classes for each component.
2. Apply at least three Codex design tokens to relevant styles. Choose from areas such as color, typography, spacing, borders, and shadows.
3. Improve typography and visual hierarchy so article titles, descriptions, metadata, and actions are easier to scan.
4. Make buttons, inputs, and other interactive elements feel consistent.
5. Improve spacing and alignment between the page sections and article cards.
6. Make the layout usable on both narrow and wide screens.
7. Check keyboard navigation and provide visible focus states.
8. Preserve existing behavior: search, category filtering, article details, and bookmarks must continue to work.

## Constraints

- Keep the React + Vite + JavaScript + Tailwind CSS stack.
- Use Codex CSS-only markup in React; use `className` for JSX classes.
- Do **not** import or render Codex Vue components such as `CdxButton` in React.
- Keep the current article data and application features; do not add an external API.
- Work within the 15-minute timebox. Prioritize a small, complete improvement over a full redesign.
- Do not add a new UI framework or replace the existing application.

## Official Codex documentation

- [Codex documentation](https://doc.wikimedia.org/codex/main/)
- [Developing with Codex: npm packages, CSS-only components, and design tokens](https://doc.wikimedia.org/codex/main/using-codex/developing.html)
- [Component catalogue and Vue vs. CSS-only components](https://doc.wikimedia.org/codex/main/components/overview.html)
- [Button: CSS-only markup and supported variants](https://doc.wikimedia.org/codex/main/components/demos/button.html#css-only-version)
- [Checkbox: CSS-only markup](https://doc.wikimedia.org/codex/main/components/demos/checkbox.html#css-only-version)
- [Design tokens overview](https://doc.wikimedia.org/codex/main/design-tokens/overview.html)
- [Color tokens](https://doc.wikimedia.org/codex/main/design-tokens/color.html)
- [Font tokens](https://doc.wikimedia.org/codex/main/design-tokens/font.html)
- [Spacing tokens](https://doc.wikimedia.org/codex/main/design-tokens/spacing.html)
- [Border tokens](https://doc.wikimedia.org/codex/main/design-tokens/border.html)

Check the individual component page for a **CSS-only version** before using it. Codex components are not all available as CSS-only markup.

## Expected deliverables

- Updated React/CSS files with at least two Codex CSS-only components and three or more Codex tokens in use.
- A responsive interface with clearer hierarchy and consistent interactive controls.
- Existing search, filters, article details, and bookmarks still working.
- A short handoff listing the Codex components and tokens used, plus any functionality you verified.

Run the app with:

```bash
npm run dev
```

## Bonus challenges

- Check color contrast and improve it where needed.
- Verify that all actions can be reached and operated with a keyboard.
- Add accessible names or descriptions where an icon or control needs more context.
- Check the layout at an extra-small mobile width and a wide desktop width.
- Respect the user's reduced-motion preference if you introduce motion.
- Explain one design decision by linking it to a relevant Codex guideline.
