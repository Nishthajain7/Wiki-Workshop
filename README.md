# Article Explorer

A local article directory built with React, Vite, Tailwind CSS, and Lucide React. It includes sample topic data, live search, category filters, article details, and bookmarks.

## Experiment with Codex

The project includes Wikimedia Codex 2.9.0. The official npm packages are already installed:

```sh
npm install @wikimedia/codex@2.9.0 @wikimedia/codex-design-tokens@2.9.0
```

`src/index.css` loads `@wikimedia/codex/dist/codex.style.css` and the `theme-wikimedia-ui.css` token theme. `tailwind.config.js` maps common token values to Tailwind utilities. These additions make Codex available for experiments but do not apply Codex classes to the existing interface.

### React components

Codex documents two component forms: interactive Vue 3 components and CSS-only markup/styles. Do not import or render Vue components such as `CdxButton` in React. For a documented CSS-only version, use its semantic HTML markup and class names; in JSX, write `className`:

```jsx
<button
  className="cdx-button cdx-button--action-progressive cdx-button--weight-primary"
  type="button"
>
  Save
</button>
```

The CSS-only Button's documented classes are `cdx-button`, with optional action variants `cdx-button--action-default`, `cdx-button--action-progressive`, and `cdx-button--action-destructive`; weight variants `cdx-button--weight-normal`, `cdx-button--weight-primary`, and `cdx-button--weight-quiet`; and size variants `cdx-button--size-small`, `cdx-button--size-medium`, and `cdx-button--size-large`. Default, normal, and medium are the defaults. Use the native `disabled` attribute for its disabled state; icon-only buttons need an accessible name.

The official component catalogue includes the following groups (CSS-only support varies by component):

| Group | Components |
| --- | --- |
| Buttons | Button, ButtonGroup, MenuButton, ToggleButton, ToggleButtonGroup |
| Form elements | Checkbox, ChipInput, Combobox, Field, Label, Lookup, MultiselectLookup, Radio, Select, TextArea, TextInput, ToggleSwitch |
| Content and data | Accordion, Container, Card, Dialog, Menu, MenuItem, Popover, Table, Tooltip |
| Feedback | InfoChip, Message, ProgressBar, ProgressIndicator, Skeleton, Toast |
| Media | Icon, Image, Thumbnail |
| Navigation | Breadcrumb, Link, Tab, Tabs |
| Search | SearchInput, TypeaheadSearch |

The catalogue mixes Vue components, CSS-only implementations, and Less mixins: check each component page's **CSS-only version** section before using it in React. For example, [Button](https://doc.wikimedia.org/codex/main/components/demos/button.html#css-only-version) and [Checkbox](https://doc.wikimedia.org/codex/main/components/demos/checkbox.html#css-only-version) document CSS-only markup. CSS provides appearance only; implement behavior with React and preserve the documented native semantics and accessibility requirements.

### Design tokens

The imported Wikimedia UI theme makes Codex's CSS custom properties available throughout the app, including:

- **Color:** `--color-base`, `--color-subtle`, `--color-progressive`, `--color-destructive`, `--background-color-base`
- **Typography:** `--font-family-base`, `--font-family-serif`, `--font-family-monospace`, `--font-size-medium`, `--line-height-medium`, `--font-weight-bold`
- **Spacing and size:** `--spacing-50`, `--spacing-100`, `--spacing-200`, `--size-100`, `--size-icon-medium`
- **Borders and shadows:** `--border-color-base`, `--border-width-base`, `--border-width-thick`, `--box-shadow-small`, `--box-shadow-medium`
- **Other categories:** animation, box-sizing, breakpoints, cursor, opacity, outline, position, transitions, and z-index

Use the CSS variables directly or use the Tailwind aliases configured in `tailwind.config.js`. For example:

```jsx
<article className="bg-codex-background text-codex-base border-cdx border-codex-border p-cdx-100 font-codex text-cdx-base shadow-codex-small">
  Article content
</article>
```

The complete, versioned reference is the [Codex documentation](https://doc.wikimedia.org/codex/main/): [components](https://doc.wikimedia.org/codex/main/components/overview.html), [design tokens](https://doc.wikimedia.org/codex/main/design-tokens/overview.html), [color](https://doc.wikimedia.org/codex/main/design-tokens/color.html), [font](https://doc.wikimedia.org/codex/main/design-tokens/font.html), [spacing](https://doc.wikimedia.org/codex/main/design-tokens/spacing.html), [border](https://doc.wikimedia.org/codex/main/design-tokens/border.html), [size](https://doc.wikimedia.org/codex/main/design-tokens/size.html), and [box-shadow](https://doc.wikimedia.org/codex/main/design-tokens/box-shadow.html).

## Requirements

- Node.js 18 or newer
- npm

Codex 2.9.0's npm package metadata specifies Node.js 26.12.1 or newer. The existing app's Vite toolchain supports Node.js 18+, but using the installed Codex packages is only within their declared engine support on Node.js 26.12.1+.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production build, run:

```bash
npm run build
```
