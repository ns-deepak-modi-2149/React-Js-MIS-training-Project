# Assignment 4 — Styling & Redux Toolkit

> Part of [react-js-training](../README.md)

Styling approaches in React (inline styles, CSS files, CSS Modules, Sass) and global state
management with Redux Toolkit, all wired together around a shared counter.

![Assignment 4 screenshot](docs/screenshot.png)

## Assessment coverage

| Part | Task | Where to find it |
|------|------|------------------|
| 1 | 1. Styling approaches: inline, CSS files, CSS-in-JS, preprocessors | [docs/01-styling.md](docs/01-styling.md) |
| 1 | 2. `StyledComponent` with inline styles + a CSS file | `src/components/StyledComponent/legacy/` |
| 1 | 3. CSS Modules explained; `StyledComponent` converted | `src/components/StyledComponent/StyledComponent.js` + `.module.css` |
| 2 | 4. Purpose, benefits and key features of Redux Toolkit | [docs/02-redux-toolkit.md](docs/02-redux-toolkit.md) |
| 2 | 5. Install RTK; store with `configureStore` | `src/app/store.js` · `src/index.js` |
| 2 | 6. `counterSlice` with `createSlice`: initial state, increment, decrement | `src/features/counter/counterSlice.js` |
| 3 | 7. Components read the store with `useSelector` | `StyledComponent`, `StyledComponentLegacy`, `Header`, `StateInspector`, `CounterControls` |
| 3 | 8. Event handlers dispatch actions with `useDispatch` | `src/components/CounterControls/CounterControls.js` |
| 4 | 9. GitHub submission | [Submission](#submission) below |

## Getting started

```bash
git clone https://github.com/<your-username>/react-js-training.git
cd react-js-training/assignment-04-styling-redux
npm install
npm start          # http://localhost:3000
```

| Script | What it does |
|--------|--------------|
| `npm start` | Dev server with hot reload |
| `npm test` | Jest + React Testing Library in watch mode |
| `npm run test:ci` | All tests once, with coverage |
| `npm run build` | Production build in `build/` |

Dependencies added: `@reduxjs/toolkit`, `react-redux`, `sass`.

## Project structure

```
assignment-04-styling-redux/
├── docs/                                  # Written answers + screenshot
└── src/
    ├── app/store.js                       # configureStore (makeStore factory)
    ├── features/counter/
    │   ├── counterSlice.js                # createSlice, async thunk, selectors
    │   └── counterSlice.test.js
    ├── components/
    │   ├── StyledComponent/
    │   │   ├── legacy/                    # BEFORE: inline styles + global CSS file
    │   │   ├── StyledComponent.js         # AFTER: CSS Modules + Redux
    │   │   └── StyledComponent.module.css
    │   ├── CounterControls/               # useDispatch handlers, Sass CSS Module (.module.scss)
    │   ├── Header/                        # useSelector far from the counter (CSS Module)
    │   ├── StateInspector/                # live JSON view of Redux state
    │   └── SectionCard/
    ├── test-utils/renderWithStore.js      # render with a fresh store
    ├── App.js
    ├── index.css                          # global reset + CSS variables (design tokens)
    └── index.js                           # <Provider store={store}>
```

## Highlights

- **Before and after on one screen.** The same component styled with inline styles plus a global
  CSS file, next to its CSS Modules version, which shows its live generated class name (e.g.
  `StyledComponent_card__1P5y-`) as proof of scoping.
- **Every styling approach used where it fits best:**
  - inline styles for dynamic values (via a CSS variable),
  - a plain CSS file for globals,
  - CSS Modules for components, including `composes`,
  - Sass modules with variables, mixins and nesting.
- **Idiomatic Redux Toolkit:**
  - `configureStore` with a store factory,
  - `createSlice` with Immer-style reducers,
  - `createAsyncThunk` with a loading state,
  - selectors and a feature-folder layout.
- **Five connected components** share one store; a test proves they stay in sync.
- **24 tests across 4 suites, about 97% statement coverage:** pure reducer tests, the thunk
  lifecycle, connected components, and the full app.

## Testing

```bash
npm run test:ci
```

| Suite | Covers |
|-------|--------|
| `counterSlice.test.js` | initial state, generated actions, increment/decrement by step, reset, step clamping, immutability, async thunk, selectors |
| `StyledComponent.test.js` | reads the store, CSS Module tone classes, re-renders on dispatch, legacy inline styles + global classes |
| `CounterControls.test.js` | dispatch increment/decrement, step slider, reset, async thunk loading state |
| `App.test.js` | all connected components stay in sync; sections render |

## Submission

```bash
cd react-js-training
git add assignment-04-styling-redux README.md
git commit -m "Assignment 4: Styling approaches, CSS Modules and Redux Toolkit"
git tag assignment-4
git push && git push --tags
```

Link to share:

```
https://github.com/<your-username>/react-js-training/tree/main/assignment-04-styling-redux
```
