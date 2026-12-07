# Part 3 — State and Managing State in Functional Components

## Task 5: Introduction to State

### What is state?

**State** is data that a component owns and that can change over time. When state changes,
React automatically re-renders the component (and its children) so the UI always reflects the
current data.

> **UI = f(state)** — the UI is a function of the current state.

| | Props | State |
|---|---|---|
| Owned by | Parent component | The component itself |
| Mutable? | Read-only for the child | Changed via `setState` / setter from `useState` |
| Purpose | Configure a component from outside | Remember information between renders |

### Why it matters for dynamic UIs

- **Interactivity** — clicks, typing and toggles need somewhere to store what the user did.
- **Automatic re-rendering** — we update data; React works out the minimal DOM changes. No manual
  `document.getElementById(...).innerText = ...`.
- **Predictability** — state is updated through a single API, never mutated directly, so changes
  are traceable and debuggable (e.g. with React DevTools).
- **Single source of truth** — e.g. a controlled `<input>` whose value lives in state stays in sync
  with everything else that reads it.

### Scenarios where state management becomes crucial

1. **Forms** — controlled inputs, validation errors, dirty/touched flags, submit status.
2. **Async data** — `loading` / `error` / `data` while calling an API.
3. **UI toggles** — modals, dropdowns, tabs, accordions, dark mode.
4. **Shared state across components** — a logged-in user, a shopping cart, or filter criteria
   used by both a sidebar and a results list. Solved by **lifting state up** to the nearest common
   parent (as `App` does for the Greeting name), then by **Context**, and for large apps by a store
   such as **Redux Toolkit / Zustand**.
5. **Server-cache state** — lists that must stay in sync with the backend (pagination, refetching,
   caching) → libraries such as **TanStack Query / RTK Query**.
6. **Real-time updates** — chat, notifications, live dashboards via WebSockets.
7. **Derived state** — totals and filtered lists should be *computed* from existing state during
   render, not stored separately, to avoid the two drifting out of sync (see `visibleTopics` in
   `JsxShowcase.js`).

---

## Task 6: Converting the Class Counter to a Functional Component

Files:
[`src/components/Counter/Counter.js`](../src/components/Counter/Counter.js) and
[`src/hooks/useCounter.js`](../src/hooks/useCounter.js)

### Minimal conversion (what the task literally asks)

```jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <>
      <p>Current count: {count}</p>
      <button onClick={() => setCount((prev) => prev + 1)}>Increment</button>
    </>
  );
}
```

### Class → hooks mapping

| Class component | Functional component |
|---|---|
| `class Counter extends Component` | `function Counter()` |
| `state = { count: 0 }` | `const [count, setCount] = useState(0)` |
| `this.state.count` | `count` |
| `this.setState(prev => ({ count: prev.count + 1 }))` | `setCount(prev => prev + 1)` |
| `handleIncrement = () => {...}` | inline arrow or `useCallback` |
| `render() { return ... }` | the function body `return ...` |
| no `this` binding concerns | — |

### Production-style version in this repo

The final `Counter` goes one step further, as you would in a real codebase:

- **Custom hook `useCounter`** holds all state logic (increment, decrement, reset, min/max bounds,
  step). The component only renders. The hook is unit-tested on its own with `renderHook`.
- **Functional updates** (`setCount(prev => ...)`) so several updates in the same event are never lost.
- **`useCallback`** keeps handler references stable, which matters when they are passed to
  memoised children.
- **Configurable via props** — `initialValue`, `step`, `min`, `max`, `label`.
- **Accessibility** — `aria-label` on icon buttons, `aria-live` on the value, disabled states at the limits.

### Why prefer functional components + hooks today?

- Less boilerplate, no `this`.
- Logic is reusable through custom hooks (class components needed HOCs / render props).
- Related logic stays together instead of being split across lifecycle methods.
- All new React features (e.g. `useTransition`, `use`, Server Components) are hook/function based.
