# Part 1 — Props in React

## Task 1: Understanding Props

### What are props?

**Props** (short for *properties*) are the inputs of a React component. A parent passes them to a
child as JSX attributes, and the child receives them as a single object argument:

```jsx
// Parent
<ChildComponent message="Hello from Parent!" priority="high" />

// Child
function ChildComponent({ message, priority }) {
  return <p className={priority}>{message}</p>;
}
```

Key characteristics:

- **One-way data flow** — data moves *down* the tree, from parent to child. This makes it easy to
  trace where a value comes from.
- **Read-only** — a component must never modify its own props. If a value has to change, the
  *owner* (the parent) keeps it in state and passes the new value down. To let a child request a
  change, the parent passes a **callback** prop (e.g. `onChange`).
- **Any JavaScript value** — strings, numbers, booleans, objects, arrays, functions, and other
  React elements (including the special `children` prop).
- **Re-render trigger** — when a parent re-renders with new prop values, the child re-renders with them.

| | Props | State |
|---|---|---|
| Owned by | Parent | The component itself |
| Writable by the component? | No (read-only) | Yes, via its setter |
| Purpose | Configure / pass data into a component | Remember data that changes over time |

### Props drilling

**Props drilling** happens when data needed by a deeply nested component has to be passed through
several intermediate components that don't use it themselves — they only forward it.

```
App (owns user)
 └─ Layout      ← receives user, only forwards it
     └─ Sidebar ← receives user, only forwards it
         └─ UserBadge  ← actually uses user
```

Problems it causes:

- Intermediate components get props they don't care about, making them harder to read and reuse.
- Renaming or reshaping the data means editing every level.
- Easy to break the chain and hard to see where data really comes from.

### How to mitigate it

1. **Context API** (built into React) — a Provider makes a value available to *any* descendant,
   which reads it with `useContext`. Best for app-wide, rarely-changing data: logged-in user,
   theme, locale, permissions. Demonstrated in this project in `src/context/UserContext.js` and
   `src/components/PropsDrilling/PropsDrilling.js` (drilling and context side by side).

   ```jsx
   const UserContext = createContext(null);

   <UserContext.Provider value={user}>
     <Layout />            {/* no user prop needed */}
   </UserContext.Provider>

   function UserBadge() {
     const user = useContext(UserContext);
     return <strong>{user.name}</strong>;
   }
   ```

   Wrapping `useContext` in a custom hook (`useUser`) that throws outside a Provider gives a clear
   error message instead of a confusing `undefined`.

2. **Component composition** — pass the *element* instead of the data, so middle layers don't need
   to know about it:

   ```jsx
   <Layout sidebar={<UserBadge user={user} />} />
   ```

   Often the simplest fix, and it needs no extra API.

3. **State-management libraries** — Redux Toolkit, Zustand, Jotai, etc. for large, frequently
   updated global state, with selectors so components only re-render for the slice they use.

4. **Server-state libraries** — TanStack Query / RTK Query, so any component can read cached API
   data directly instead of it being passed down.

**When *not* to use context:** for data only one or two levels deep, plain props are clearer.
Every consumer re-renders when a context value changes, so very frequently changing values are
better split into separate contexts or handled by a store.

---

## Task 2: Creating and Passing Props

| Requirement | Where |
|---|---|
| `ParentComponent` | `src/components/ParentComponent/ParentComponent.js` |
| `ChildComponent` | `src/components/ChildComponent/ChildComponent.js` |
| Pass `message="Hello from Parent!"` | `ParentComponent` stores it in state (initial value `"Hello from Parent!"`) and renders `<ChildComponent message={message} />` |
| Display `message` in the child | `<p className="child__message">{message}</p>` |

The core of it:

```jsx
function ParentComponent() {
  return <ChildComponent message="Hello from Parent!" />;
}

function ChildComponent({ message }) {
  return <p>{message}</p>;
}
```

In the app the message is editable, so you can see the child re-render as the parent's state
(and therefore the prop) changes. The parent also passes optional `sender` and `priority` props.

---

## Task 3: PropTypes

### Why PropTypes matter

JavaScript is dynamically typed, so nothing stops a parent from passing `message={42}` or
forgetting a required prop. PropTypes add **runtime type-checking in development**:

- **Catch bugs early** — a clear console warning names the component, the prop, and the expected type.
- **Self-documenting API** — `propTypes` lists exactly what a component accepts and what is required.
- **Safer refactoring and teamwork** — other developers see the contract without reading the implementation.
- **Zero production cost** — checks are skipped in production builds.

For larger codebases, **TypeScript** gives the same benefits at compile time (in the editor,
before the code runs) and is the modern standard; PropTypes remain useful in plain-JS projects.

### Implementation

```jsx
import PropTypes from 'prop-types';

ChildComponent.propTypes = {
  message: PropTypes.string.isRequired,          // must be a string, and must be passed
  sender: PropTypes.string,                       // optional string
  priority: PropTypes.oneOf(['normal', 'high']),  // optional, restricted values
};
```

Example warnings (verified by `ChildComponent.test.js`):

```
Warning: Failed prop type: Invalid prop `message` of type `number` supplied to `ChildComponent`, expected `string`.
Warning: Failed prop type: The prop `message` is marked as required in `ChildComponent`, but its value is `undefined`.
```

### Note on React 19

React 19 **removed** the built-in `propTypes` check — on React 19 `Component.propTypes` is silently
ignored. This project uses React 19, so a tiny helper (`src/utils/checkProps.js`) calls the official
`PropTypes.checkPropTypes()` from inside each component in development. The `propTypes` declarations
are unchanged and standard; on React 18 the helper simply isn't needed. This keeps the assignment
requirement working on the current React version instead of declaring checks that never run.
