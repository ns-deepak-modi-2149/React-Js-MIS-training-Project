# Part 2 — Introduction to Hooks

## Task 4: Understanding Hooks

### What are Hooks?

**Hooks** are functions, introduced in **React 16.8 (2019)**, that let function components "hook
into" React features such as state, lifecycle/side effects, context and refs, without writing a class.
Their names start with `use`.

| Hook | Purpose |
|---|---|
| `useState` | Local state |
| `useEffect` | Side effects: data fetching, subscriptions, timers, DOM updates |
| `useContext` | Read a context value |
| `useRef` | Mutable value / DOM reference that persists across renders without re-rendering |
| `useMemo` / `useCallback` | Memoise expensive values / stable function references |
| `useReducer` | Complex state transitions |
| Custom hooks (`useFetch`, `useUser`, …) | Reusable stateful logic built from the above |

### Why were they introduced?

Before hooks, state and lifecycle were only available in class components, which caused:

1. **Hard-to-reuse stateful logic** — sharing logic needed Higher-Order Components or render props,
   leading to "wrapper hell" in the component tree.
2. **Complex components** — related logic was split across `componentDidMount`,
   `componentDidUpdate` and `componentWillUnmount`, while unrelated logic got mixed in the same method.
3. **Classes confuse people and tools** — `this` binding, constructor boilerplate, and classes
   minify and optimise less well.

### Rules of Hooks

1. Only call hooks **at the top level** — not inside loops, conditions or nested functions — so
   React can match state to hooks by call order on every render.
2. Only call hooks **from React function components or custom hooks**.

These are enforced by `eslint-plugin-react-hooks`, which is part of Create React App's lint config.

### Benefits compared with class components

| Class components | Function components + Hooks |
|---|---|
| `this.state`, `this.setState`, binding `this` | `const [x, setX] = useState()` — no `this` |
| Logic split by lifecycle method | Logic grouped by concern (one `useEffect` per concern) |
| Reuse via HOCs / render props | Reuse via **custom hooks** (e.g. `useFetch` here) |
| More boilerplate | Shorter, easier to read |
| Harder to test in isolation | Hooks can be tested alone (`renderHook`) |
| Older API | All new React features are hook-based (`useTransition`, `useOptimistic`, `use`, …) |

Classes still work and aren't deprecated, but function components with hooks are the
recommended approach for new code.

---

## Task 5: `useState` — `Counter`

File: `src/components/Counter/Counter.js`

```jsx
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <>
      <p>{count}</p>
      <button onClick={() => setCount((prev) => prev - 1)}>− Decrement</button>
      <button onClick={() => setCount((prev) => prev + 1)}>+ Increment</button>
    </>
  );
}
```

- `useState(0)` returns the current value and a setter; calling the setter re-renders the component.
- The **functional update** `prev => prev + 1` is used because the next value depends on the previous
  one. It stays correct when React batches several updates together.
- Extras: `Reset`, an optional `min` (Decrement is disabled at the limit), `step` and
  `initialValue` props validated with PropTypes, plus `aria-label` / `aria-live` for accessibility.

---

## Task 6: `useEffect` — `DataFetcher`

Files: `src/components/DataFetcher/DataFetcher.js` and `src/hooks/useFetch.js`

**API:** `https://jsonplaceholder.typicode.com/users`, a free public REST API returning 10 users.

```jsx
useEffect(() => {
  const controller = new AbortController();

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(url, { signal: controller.signal });
      if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
      setData(await res.json());
    } catch (err) {
      if (err.name !== 'AbortError') setError(err);
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  }

  load();
  return () => controller.abort(); // cleanup
}, [url, reloadKey]);
```

### How it maps to the component lifecycle

| Class lifecycle | `useEffect` equivalent |
|---|---|
| `componentDidMount` | Effect runs after the first render → fetch on mount |
| `componentDidUpdate` (when url changes) | Dependency array `[url, reloadKey]` → re-fetch only when these change |
| `componentWillUnmount` | Returned cleanup function → abort the request |

### Best practices applied

- **Dependency array** — `[]` would mean "mount only". Here `url` is included so the effect is
  honest about what it uses, and `reloadKey` powers the Refresh / Try again buttons.
- **Cleanup with `AbortController`** — cancels the request on unmount or before a re-fetch. This
  avoids updating an unmounted component and prevents race conditions where an older, slower response
  overwrites a newer one. It also handles React 18+ StrictMode, which mounts → unmounts → remounts
  effects in development: the first request is aborted and only one result is used.
- **`response.ok` check** — `fetch` only rejects on network failure, so HTTP 4xx/5xx must be
  checked manually.
- **All UI states** — loading spinner → data list → empty search result → error with retry.
- **Custom hook (`useFetch`)** — fetching logic is reusable and kept separate from the UI.
- **Derived state** — the search filter is computed during render from `users` + `query`, not
  stored separately.

In production apps, a data-fetching library such as **TanStack Query** or **SWR** adds caching,
deduplication and background refresh on top of this pattern.
