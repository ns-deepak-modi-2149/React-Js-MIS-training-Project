# Part 1 — Event Handling in React

## Task 1: Understanding Event Handling

### What is event handling?

**Event handling** is how a React component responds to user actions and browser events: clicks,
typing, form submission, focus, hover, key presses, and so on. A handler function is attached to an
element through a camelCase prop (`onClick`, `onChange`, `onSubmit`, …). When the event happens,
React calls the function with an event object.

```jsx
function ButtonComponent() {
  const handleClick = (event) => {
    console.log('Button clicked!', event.type); // "click"
  };

  return <button onClick={handleClick}>Click me</button>;
}
```

### Why it matters for interactive UIs

- It is the bridge between **user input** and **state changes**: event → handler → `setState` →
  re-render. Without event handling a React app is just static markup.
- It enables forms, navigation, drag-and-drop, keyboard shortcuts, and any other interaction.
- Handlers sit right next to the JSX they belong to, so behaviour is easy to find and reason about.

### Traditional DOM vs React event handling

| Aspect | Traditional DOM | React |
|---|---|---|
| Attaching | `el.addEventListener('click', fn)` or the HTML attribute `onclick="fn()"` | JSX prop: `onClick={fn}` |
| Naming | lowercase: `onclick`, `onchange` | camelCase: `onClick`, `onChange` |
| Handler value | String of code in HTML (`onclick="doIt()"`) | A **function reference** (`onClick={doIt}`), not a call |
| Event object | Native browser `Event`, with differences between browsers | **SyntheticEvent**: a cross-browser wrapper with the same API everywhere; the native event is at `event.nativeEvent` |
| Preventing default | `return false` works in inline HTML handlers | Must call `event.preventDefault()` explicitly |
| Where listeners live | On each element you attach to | **Event delegation**: React attaches one listener per event type at the **root container** (React 17+) and dispatches to your components |
| Cleanup | You must call `removeEventListener` | Automatic when the component unmounts |
| `onChange` for inputs | Fires on blur | Fires on **every keystroke** (behaves like the native `input` event) |
| `this` | Refers to the element | No `this` in function components; just use closures |

Common mistakes to avoid:

```jsx
<button onClick={handleClick()}>   // ❌ calls it during render
<button onClick={handleClick}>     // ✅ passes the function
<button onClick={() => remove(id)}> // ✅ pass arguments with an arrow function
```

### Patterns demonstrated in the app (Events page → "More event patterns")

| Pattern | Code |
|---|---|
| Passing arguments | `onClick={() => handleGreet('Deepak')}` |
| Preventing default behaviour | `event.preventDefault()` on a link |
| Bubbling & `stopPropagation()` | child button inside a clickable parent `<div>`, with a toggle |
| Keyboard events | `onKeyDown` reading `event.key`, `event.shiftKey`, handling Enter |
| Form submission | `onSubmit` + `preventDefault()` in `LoginForm` |
| Change events | one generic `onChange` handler for all form fields (`LoginForm`) |

---

## Task 2: Implementing Event Handlers — `ButtonComponent`

File: `src/components/ButtonComponent/ButtonComponent.js` (shown on the **Events** page, `/events`)

- A functional component with a button whose `onClick` calls `handleClick`.
- `handleClick` receives the SyntheticEvent and logs `"Button clicked!"` to the console with
  details: click number, time, `event.type`, and the target tag.
- The same entries appear in an on-screen console panel (latest 5), so the behaviour is visible
  without opening DevTools.
- The total click count is kept in a `useRef`, so it survives re-renders without causing one.

**How to verify:** run `npm start`, open **Events**, open DevTools → Console, click **Click me**.

Covered by `ButtonComponent.test.js`, which spies on `console.log` and asserts the message and its details.
