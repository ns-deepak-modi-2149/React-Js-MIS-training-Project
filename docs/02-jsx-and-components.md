# Part 2 — JSX Syntax and Components

## Task 3: Understanding JSX

### What is JSX?

**JSX (JavaScript XML)** is a syntax extension for JavaScript that lets us write HTML-like markup
directly inside JavaScript. It is not HTML and browsers cannot run it directly — a compiler
(**Babel**, configured automatically by Create React App) turns JSX into plain JavaScript function
calls that create React elements.

### Why is it used?

- **Readable & declarative** — the UI structure looks like the output it produces.
- **Logic and markup together** — a component keeps its rendering and behaviour in one place,
  instead of splitting them across template files.
- **Full power of JavaScript** — use variables, functions, `map()`, ternaries, etc. inside `{ }`.
- **Safety** — values embedded with `{ }` are escaped automatically, which helps prevent XSS.
- **Better tooling** — compile-time errors, linting, auto-complete and type-checking.

JSX is optional — everything can be written with `React.createElement` — but JSX is far easier to
read and maintain.

### How JSX translates to JavaScript

Since React 17 the "automatic JSX runtime" compiles JSX to `jsx()` calls from `react/jsx-runtime`
(which is why we no longer need `import React from 'react'` in every file). The classic form,
`React.createElement`, shows the idea more clearly:

**Example 1 — a simple element**

```jsx
const heading = <h1 className="title">Hello, React!</h1>;
```

```js
// compiles to
const heading = React.createElement('h1', { className: 'title' }, 'Hello, React!');
// automatic runtime: jsx('h1', { className: 'title', children: 'Hello, React!' })
```

The result is a plain object (a *React element*) roughly like
`{ type: 'h1', props: { className: 'title', children: 'Hello, React!' } }`.

**Example 2 — embedding expressions**

```jsx
const user = { name: 'Deepak' };
const el = <p>Welcome, {user.name.toUpperCase()}!</p>;
```

```js
const el = React.createElement('p', null, 'Welcome, ', user.name.toUpperCase(), '!');
```

**Example 3 — nested elements and components**

```jsx
<div>
  <Greeting name="Deepak" />
  <button onClick={handleClick}>Click</button>
</div>
```

```js
React.createElement(
  'div',
  null,
  React.createElement(Greeting, { name: 'Deepak' }),
  React.createElement('button', { onClick: handleClick }, 'Click')
);
```

Note: lowercase tags (`'div'`) become strings (DOM elements); capitalised tags (`Greeting`) are
passed as references to the component function/class. That is why component names must start with
a capital letter.

**Example 4 — conditional rendering and lists**

```jsx
<ul>
  {isLoggedIn ? <li>Logout</li> : <li>Login</li>}
  {items.map((item) => <li key={item.id}>{item.title}</li>)}
</ul>
```

`if` statements cannot go inside JSX (only *expressions* can), so we use ternaries, `&&`, or compute
values before the `return`. Lists need a stable, unique `key` so React can track items between renders.

### Key JSX rules

| Rule | Example |
|------|---------|
| Return a single root element (or a Fragment) | `<>...</>` |
| `class` → `className`, `for` → `htmlFor` | `<label htmlFor="name">` |
| Attributes & events are camelCase | `onClick`, `tabIndex` |
| All tags must be closed | `<img />`, `<input />` |
| `style` takes an object | `style={{ color: 'red' }}` |
| Comments use braces | `{/* comment */}` |

Live examples of all of the above are in
[`src/components/JsxShowcase/JsxShowcase.js`](../src/components/JsxShowcase/JsxShowcase.js).

---

## Task 4: Creating and Using React Components

| Requirement | File |
|-------------|------|
| Functional component `Greeting` | [`src/components/Greeting/Greeting.js`](../src/components/Greeting/Greeting.js) |
| Class component `Counter` (counts button clicks) | [`src/components/Counter/CounterClass.js`](../src/components/Counter/CounterClass.js) |
| Both used in the main `App` component | [`src/App.js`](../src/App.js) |

### `Greeting` (functional)

- Pure function of its props: `name` (defaults to `"Guest"`) and an injectable `date`.
- Shows a time-of-day salutation ("Good morning / afternoon / evening").
- `App` owns the `name` state and passes it down, demonstrating one-way data flow.

### `Counter` (class)

```jsx
class Counter extends Component {
  state = { count: 0 };

  handleIncrement = () => {
    this.setState((prevState) => ({ count: prevState.count + 1 }));
  };

  render() {
    return (
      <>
        <p>Button clicked {this.state.count} times</p>
        <button onClick={this.handleIncrement}>Click me</button>
      </>
    );
  }
}
```

Best practices applied:

- State declared as a class field — no constructor boilerplate needed.
- Handlers are arrow-function class fields, so `this` is bound automatically.
- `setState` uses the **updater function** because the next value depends on the previous one.
