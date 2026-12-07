# MyReactApp — React JS Beginner Assessment

A small, production-style React app that covers every part of the React JS Beginner assessment:
environment setup, JSX, functional and class components, and state management with hooks.

![MyReactApp screenshot](docs/screenshot.png)

## Assessment coverage

| Part | Task | Where to find it |
|------|------|------------------|
| 1 | 1. Install Node.js & npm (steps) | [docs/01-setup.md](docs/01-setup.md#task-1-installing-nodejs-and-npm) |
| 1 | 2. Create React app with CRA & verify | [docs/01-setup.md](docs/01-setup.md#task-2-creating-the-react-app) |
| 2 | 3. What JSX is + how it compiles | [docs/02-jsx-and-components.md](docs/02-jsx-and-components.md) · live demo `JsxShowcase` |
| 2 | 4. `Greeting` functional component | `src/components/Greeting/Greeting.js` |
| 2 | 4. `Counter` class component | `src/components/Counter/CounterClass.js` |
| 2 | 4. Use both in `App` | `src/App.js` |
| 3 | 5. What state is, why & when it matters | [docs/03-state.md](docs/03-state.md) |
| 3 | 6. Counter converted to a function with `useState` | `src/components/Counter/Counter.js` + `src/hooks/useCounter.js` |
| 4 | 7. GitHub submission | [Submission](#submission) below |

## Getting started

Prerequisites: **Node.js 18+** (LTS recommended) and npm.

```bash
git clone <your-repo-url>
cd my-react-app
npm install
npm start          # http://localhost:3000
```

| Script | What it does |
|--------|--------------|
| `npm start` | Runs the dev server with hot reload |
| `npm test` | Runs Jest + React Testing Library in watch mode |
| `npm run test:ci` | Runs all tests once with a coverage report |
| `npm run build` | Creates an optimised production build in `build/` |

## Project structure

```
my-react-app/
├── docs/                       # Written answers for Parts 1–3 + screenshot
├── public/                     # index.html, manifest (branded "MyReactApp")
└── src/
    ├── components/
    │   ├── Counter/
    │   │   ├── CounterClass.js      # Class component (Part 2 · Task 4)
    │   │   ├── Counter.js           # Functional component w/ hooks (Part 3 · Task 6)
    │   │   ├── Counter.css
    │   │   └── *.test.js
    │   ├── Greeting/                # Functional component (Part 2 · Task 4)
    │   ├── JsxShowcase/             # JSX features demo (Part 2 · Task 3)
    │   └── SectionCard/             # Layout wrapper (composition via children)
    ├── hooks/
    │   ├── useCounter.js            # Custom hook wrapping useState
    │   └── useCounter.test.js
    ├── App.js                       # Composes everything
    ├── App.css / index.css          # Design tokens (CSS variables) + layout
    └── index.js                     # Entry point (React 18+ createRoot, StrictMode)
```

## Design decisions

- **Feature-folder structure** — each component keeps its JS, CSS and tests together.
- **Logic separated from UI** — counter behaviour lives in the `useCounter` custom hook, so it is
  reusable and testable without rendering.
- **Functional state updates** (`prev => prev + 1`) in both the class and hook versions, so batched
  updates never read stale state.
- **Lifting state up** — `App` owns the name typed by the user and passes it to `Greeting` as a prop.
- **Derived state is computed, not stored** — e.g. the filtered list in `JsxShowcase`.
- **Accessibility** — semantic headings and `<section aria-labelledby>`, labelled inputs,
  `aria-label` on icon buttons, `aria-live` for changing values, visible focus styles, disabled
  states at limits.
- **Testing** — 21 tests across 5 suites (React Testing Library + Jest), written from the user's
  point of view (roles, labels, visible text).
- **No extra dependencies** beyond what Create React App provides.

## Testing

```bash
npm run test:ci
```

| Suite | Covers |
|-------|--------|
| `Greeting.test.js` | salutation by hour, name rendering, "Guest" fallback |
| `CounterClass.test.js` | initial value, click counting, pluralisation, reset |
| `Counter.test.js` | increment, decrement, min/max bounds, custom step, reset |
| `useCounter.test.js` | hook defaults, batched updates, clamping, reset |
| `App.test.js` | all sections render, props flow from input to Greeting |

## Submission

```bash
# 1. Create an empty repository on GitHub named my-react-app (no README / .gitignore)
# 2. From the project folder (run `git init` first if the folder is not a git repo yet):
git add .
git commit -m "Complete React JS beginner assessment"
git branch -M main
git remote add origin https://github.com/<your-username>/my-react-app.git
git push -u origin main
```

Then share `https://github.com/<your-username>/my-react-app` for evaluation.

## Note on the project name

npm does not allow capital letters in package names, so `create-react-app MyReactApp` is rejected.
The package/folder is `my-react-app`; the application is branded **MyReactApp** in the page title,
manifest and heading.
