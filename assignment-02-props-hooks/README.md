# Assignment 2 — Props & Hooks

> Part of [react-js-training](../README.md)

Props, PropTypes, props drilling vs Context, `useState` and `useEffect`, built as a small,
tested React app.

![Assignment 2 screenshot](docs/screenshot.png)

## Assessment coverage

| Part | Task | Where to find it |
|------|------|------------------|
| 1 | 1. What props are; props drilling & how to avoid it | [docs/01-props.md](docs/01-props.md#task-1-understanding-props) · live demo `PropsDrilling` |
| 1 | 2. `ParentComponent` passes `message="Hello from Parent!"` to `ChildComponent` | `src/components/ParentComponent/` · `src/components/ChildComponent/` |
| 1 | 3. Why PropTypes matter + `message` validated as a string | [docs/01-props.md](docs/01-props.md#task-3-proptypes) · `ChildComponent.propTypes` |
| 2 | 4. What hooks are, why they were introduced, benefits vs classes | [docs/02-hooks.md](docs/02-hooks.md#task-4-understanding-hooks) |
| 2 | 5. `Counter` with `useState` (increment / decrement) | `src/components/Counter/Counter.js` |
| 2 | 6. `DataFetcher` fetching from an API on mount with `useEffect` | `src/components/DataFetcher/` · `src/hooks/useFetch.js` |
| 3 | 7. GitHub submission | [Submission](#submission) below |

## Getting started

```bash
git clone https://github.com/<your-username>/react-js-training.git
cd react-js-training/assignment-02-props-hooks
npm install
npm start          # http://localhost:3000
```

| Script | What it does |
|--------|--------------|
| `npm start` | Dev server with hot reload |
| `npm test` | Jest + React Testing Library in watch mode |
| `npm run test:ci` | All tests once, with coverage |
| `npm run build` | Production build in `build/` |

`DataFetcher` calls `https://jsonplaceholder.typicode.com/users`, so the app needs internet access.
If the request fails, the error state with a **Try again** button is shown.

## Project structure

```
assignment-02-props-hooks/
├── docs/                         # Written answers + screenshot
└── src/
    ├── components/
    │   ├── ParentComponent/      # Owns `message` state, passes it down (Task 2)
    │   ├── ChildComponent/       # Displays `message`, declares propTypes (Tasks 2–3)
    │   ├── PropsDrilling/        # Drilling vs Context, side by side (Task 1)
    │   ├── Counter/              # useState counter (Task 5)
    │   ├── DataFetcher/          # useEffect data fetching UI (Task 6)
    │   └── SectionCard/          # Layout wrapper (composition via children)
    ├── context/UserContext.js    # createContext + useUser() hook
    ├── hooks/useFetch.js         # fetch-on-mount with loading/error/abort/refetch
    ├── utils/checkProps.js       # runs PropTypes checks on React 19 (see note)
    └── App.js                    # Composes all sections
```

## Highlights

- **PropTypes that actually run on React 19.** React 19 ignores `Component.propTypes`, so a small
  dev-only helper calls `PropTypes.checkPropTypes`. Tests assert that the warnings appear for a wrong
  type, a missing required prop, and an invalid enum value.
- **Props drilling vs Context shown side by side.** The same user reaches a nested badge through
  forwarded props in one tree and through `UserContext` in the other.
- **Production-grade `useEffect`.** `AbortController` cleanup, `response.ok` check, loading, error
  and retry states, StrictMode-safe, and logic extracted into a reusable `useFetch` hook.
- **Functional state updates** in `Counter` (`prev => prev + 1`).
- **Accessibility.** Labelled inputs, `aria-live` regions, `role="alert"` for errors,
  `aria-pressed` toggle buttons.
- **17 tests across 6 suites, about 97% statement coverage.** `fetch` is mocked, and unmount abort is verified.

## Testing

```bash
npm run test:ci
```

| Suite | Covers |
|-------|--------|
| `ChildComponent.test.js` | renders `message`; PropTypes warnings for wrong type, missing prop, invalid enum |
| `ParentComponent.test.js` | passes "Hello from Parent!"; child updates when parent state changes; reset |
| `PropsDrilling.test.js` | both trees show and update the user; `useUser` throws outside a provider |
| `Counter.test.js` | increment, decrement, negatives, min / step / reset |
| `DataFetcher.test.js` | fetch on mount + loading, render data, search filter, error + retry, abort on unmount |
| `App.test.js` | every section renders |

## Submission

```bash
cd react-js-training
git add assignment-02-props-hooks
git commit -m "Assignment 2: Props, PropTypes, useState and useEffect"
git tag assignment-2
git push && git push --tags
```

Link to share:

```
https://github.com/<your-username>/react-js-training/tree/main/assignment-02-props-hooks
```
