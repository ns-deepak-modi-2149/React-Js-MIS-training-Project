# Part 1 — Styling in React

## Task 1: Approaches to Styling React Applications

### 1. Inline styles

Pass a JavaScript object to the `style` prop. Property names are camelCase, and numbers become `px`
for most properties.

```jsx
<p style={{ color: count > 0 ? 'green' : 'red', fontSize: 24, marginTop: '1rem' }}>{count}</p>
```

| ✅ Pros | ❌ Cons |
|---|---|
| Scoped to the element, no naming conflicts | No pseudo-classes (`:hover`), media queries, or animations |
| Great for **dynamic values** computed from state or props | Mixes styling into component logic, harder to maintain |
| No extra files or tooling | New object each render unless hoisted; can't be cached as CSS |

**Use for:** truly dynamic values (positions, widths, colours from data), ideally by setting a CSS
variable (`style={{ '--progress': 0.4 }}`) and letting CSS do the rest.

### 2. Plain CSS files

Write normal `.css` files and import them: `import './Button.css'`. CRA bundles them.

| ✅ Pros | ❌ Cons |
|---|---|
| Familiar; full CSS power (pseudo-classes, media queries, animations) | **Global scope**: every class can clash with or override another |
| Cached by the browser; zero runtime cost | Hard to tell which CSS is still used (dead CSS) |
| Works with every tool | Needs naming conventions (BEM: `.card__title--active`) to stay sane |

### 3. CSS Modules

Files named `*.module.css`. Class names are **locally scoped**: the build renames them to unique names.

```jsx
import styles from './Card.module.css';
<div className={styles.card} />   // → class="Card_card__a1B2c"
```

| ✅ Pros | ❌ Cons |
|---|---|
| No naming collisions, so simple names (`.title`) are safe | Dynamic styles still need inline styles or CSS variables |
| Real CSS, zero runtime, cached | Combining classes needs template strings or a helper like `clsx` |
| Built into CRA, Vite and Next.js, no setup | Global styles (resets, theme) still need a regular CSS file |
| Unused classes are easy to spot | |

### 4. CSS-in-JS libraries

Libraries such as **styled-components** and **Emotion** let you write CSS inside JavaScript, usually
as components:

```jsx
const Button = styled.button`
  background: ${(props) => (props.primary ? '#4f46e5' : '#fff')};
  &:hover { opacity: 0.9; }
`;
```

| ✅ Pros | ❌ Cons |
|---|---|
| Scoped automatically; styles live next to the component | **Runtime cost**: styles are generated in the browser |
| Easy dynamic styling from props; theming built in | Extra dependency; larger bundle |
| Full CSS features (nesting, pseudo-classes) | Friction with React Server Components / SSR streaming |

There is a trend toward **zero-runtime** CSS-in-JS (vanilla-extract, Panda CSS, StyleX), which
extracts static CSS at build time.

### 5. CSS preprocessors (Sass/SCSS, Less)

They extend CSS with **variables, nesting, mixins, functions and partials**, then compile to plain
CSS. CRA supports Sass after `npm install sass`, and they combine with CSS Modules
(`*.module.scss`).

```scss
$brand: #4f46e5;
@mixin button-variant($bg) {
  background: $bg;
  &:hover { background: color.adjust($bg, $lightness: -8%); }
}
.primary { @include button-variant($brand); }
```

| ✅ Pros | ❌ Cons |
|---|---|
| Less repetition: variables, mixins, loops | Build step; another syntax to learn |
| Nesting keeps related rules together | Native CSS now has variables, nesting and `color-mix()`, which reduces the need |
| Mature, widely used | Deep nesting can create over-specific selectors |

### 6. Utility-first CSS (e.g. Tailwind CSS)

Not required by the assignment, but very common today: style with small utility classes directly in
JSX (`className="p-4 rounded-lg bg-indigo-600 text-white"`). It is fast to build with, produces
small CSS, and keeps design tokens consistent, at the cost of long class lists.

### Summary: which to use when

| Need | Good choice |
|---|---|
| A value computed at runtime | Inline style, ideally a CSS variable |
| Global reset, fonts, theme tokens | Plain CSS file (`index.css`) |
| Component styles, no collisions, no runtime | **CSS Modules** (optionally with Sass) |
| Heavy prop-driven theming | CSS-in-JS |
| Fast prototyping with a design system | Tailwind |

**This project uses:** inline styles, a plain CSS file, CSS Modules, a Sass CSS Module, and global
CSS variables in `index.css`.

---

## Task 2: `StyledComponent` with inline styles + a CSS file

File: `src/components/StyledComponent/legacy/StyledComponentLegacy.js` and `StyledComponent.css`

- **Inline styles:**
  - A static `badgeStyle` object, defined outside the component so it isn't re-created on every render.
  - A dynamic `valueStyle`: colour (green / red / grey) and scale based on the counter value.
- **CSS file:** `StyledComponent.css` with BEM-style **global** classes (`.styled-card`,
  `.styled-card__title`, …).

This version is kept in the project as the "before" of the conversion and shown next to the CSS
Modules version in the app.

## Task 3: CSS Modules

### Concept

A **CSS Module** is a CSS file whose class names are **scoped locally** to the component that imports it.

- Name the file `Something.module.css` (or `.module.scss`).
- `import styles from './Something.module.css'` gives an object mapping your class names to
  generated unique ones.
- Use them as `className={styles.card}`.
- At build time `.card` becomes something like `StyledComponent_card__1P5y-`, so two components can
  both have `.card` or `.title` without ever clashing.

Extra features:

- **`composes`** — reuse another class: `.caption { composes: mutedText; }`
- **`:global(.some-class)`** — opt out of scoping when needed.
- In Jest, CRA maps CSS Modules to `identity-obj-proxy`, so `styles.card === 'card'`. Tests stay readable.

### Conversion

File: `src/components/StyledComponent/StyledComponent.js` and `StyledComponent.module.css`

| Before (global CSS) | After (CSS Module) |
|---|---|
| `import './StyledComponent.css'` | `import styles from './StyledComponent.module.css'` |
| `className="styled-card"` | `className={styles.card}` |
| `className="styled-card__value"` | `className={styles.value}`: short names are now safe |
| Colour switched via an inline `style` object | Colour via **modifier classes** (`styles.positive` / `negative` / `neutral`) that set CSS variables |
| Inline styles for most visuals | Inline style only for the one dynamic number: `style={{ '--progress': progress }}` |
| — | `composes: mutedText` reuses a shared text style |

The app displays the **generated class name** live, e.g. `StyledComponent_card__1P5y-`, as proof of scoping.

The control panel (`CounterControls.module.scss`) shows a **Sass CSS Module**: `$variables`, a
`@mixin` with `@include`, nesting with `&:hover`, and `color.adjust()`, all still locally scoped.
