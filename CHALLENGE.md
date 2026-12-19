# Article Explorer: Codex UI Workshop

**Suggested time: 60–90 minutes**

## The brief

Turn Article Explorer into a cohesive, accessible knowledge-browsing experience using Wikimedia Codex. This is a small product-design and implementation exercise, not a component-swap checklist: make the interface feel like one system, use Codex patterns appropriately, and keep every control connected to working React behavior.

The starter is a working React application with local article data, search, topic filters, article details, and bookmarks. The Codex stylesheet, Wikimedia UI theme, and Tailwind token aliases are already configured. Your job is to learn how those pieces fit together and extend the experience deliberately.

## Learning goals

- Tell the difference between Codex's Vue components and CSS-only markup.
- Build CSS-only components with semantic HTML and React-managed behavior.
- Choose design tokens instead of scattering literal colors, spacing, and typography values.
- Compose controls into a responsive interface with keyboard and assistive-technology support.
- Explain a design decision using Codex documentation.

## Workshop path

### 1. Explore the foundation (10 minutes)

Run the app and trace one interaction from JSX to CSS:

- Find where the Codex stylesheet and theme are imported.
- Follow a button or input from its React component to its Codex class and styles.
- Inspect `tailwind.config.js` and identify which utilities resolve to Codex variables.
- In the component catalogue, check whether a component has a CSS-only version before using it. CSS styles appearance; they do not supply Vue behavior.

### 2. Establish a token system (15 minutes)

Audit the interface for one-off visual values and improve the system:

- Use at least **eight Codex tokens** across color, typography, spacing, and borders or shadows.
- Apply tokens to shared page structure as well as article cards; avoid a handful of tokenized controls surrounded by unrelated styling.
- Use direct CSS variables or the configured Tailwind aliases, and keep responsive values intentional.
- Keep contrast and hierarchy clear in default, hover, selected, disabled, and focus states.

### 3. Compose CSS-only controls (20 minutes)

Use at least **three documented CSS-only Codex components**, including:

- **Button** for primary and secondary actions.
- **Checkbox** for the saved-only filter.
- **Select** for article sorting.

You may also improve the search field with documented TextInput or SearchInput markup. Preserve native semantics, labels, and accessible names. Do not copy Vue component templates into React or invent classes that are not in the component's CSS-only documentation.

### 4. Connect the product behavior (15 minutes)

Implement or refine a useful browsing workflow:

- Search article titles and descriptions.
- Combine search, category, and saved-only filters.
- Sort the current results by newest, oldest, or title.
- Provide a clear way to remove active filters without losing unrelated state.
- Keep article details and bookmark actions working from both cards and the dialog.
- Give loading, failure, and no-results states a clear explanation and next step.

### 5. Verify the experience (10–20 minutes)

- Check narrow mobile, tablet, and wide desktop layouts.
- Complete the main workflow with keyboard only; confirm focus remains visible.
- Check labels, pressed/checked states, live result announcements, and dialog closing.
- Respect `prefers-reduced-motion` if adding motion.
- Run `npm run build` and fix any issues introduced by the work.
- Share one Codex component decision and one token decision, with links to the relevant guidance.

## Definition of done

- [ ] At least three CSS-only Codex components use their documented markup.
- [ ] At least eight design tokens span four token families.
- [ ] Search, categories, saved-only filtering, sorting, article details, and bookmarks work together.
- [ ] Loading, error, and empty states remain usable.
- [ ] Responsive layout and keyboard focus have been checked.
- [ ] `npm run build` succeeds.
- [ ] A short handoff explains the component and token choices.

## Constraints

- Keep React, Vite, JavaScript, and Tailwind CSS.
- Do not add a UI framework, external API, or new article data source.
- Do not import or render Codex Vue components in React.
- Use native HTML semantics and keep behavior in React.
- Prefer Codex tokens and documented CSS-only markup over one-off imitation styles.

## Suggested review rubric (100 points)

| Area | Points | Evidence |
| --- | ---: | --- |
| Codex component use | 25 | Correct CSS-only markup, variants, and semantics |
| Token consistency | 20 | Useful tokens across the system, not just isolated controls |
| Behavior | 20 | Combined filters, sorting, bookmarks, details, and states |
| Accessibility | 20 | Labels, keyboard flow, focus, announcements, and dialog |
| Responsive design and explanation | 15 | Layout at multiple widths and a documented design rationale |

## Stretch goals

- Add a reusable Codex-styled field pattern for labels, descriptions, and validation.
- Add persistent bookmarks with a clear fallback when browser storage is unavailable.
- Compare a second Codex theme or language direction without hard-coding component colors.
- Add focused tests for filter composition, sort order, or dialog interactions.

## Codex references

- [Developing with Codex](https://doc.wikimedia.org/codex/main/using-codex/developing.html)
- [Component catalogue](https://doc.wikimedia.org/codex/main/components/overview.html)
- [Button CSS-only version](https://doc.wikimedia.org/codex/main/components/demos/button.html#css-only-version)
- [Checkbox CSS-only version](https://doc.wikimedia.org/codex/main/components/demos/checkbox.html#css-only-version)
- [Select CSS-only version](https://doc.wikimedia.org/codex/main/components/demos/select.html#css-only-version)
- [Design tokens](https://doc.wikimedia.org/codex/main/design-tokens/overview.html)
- [Color](https://doc.wikimedia.org/codex/main/design-tokens/color.html) · [Font](https://doc.wikimedia.org/codex/main/design-tokens/font.html) · [Spacing](https://doc.wikimedia.org/codex/main/design-tokens/spacing.html) · [Border](https://doc.wikimedia.org/codex/main/design-tokens/border.html)
