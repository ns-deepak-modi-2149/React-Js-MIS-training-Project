# Part 2 — Handling Forms and Form Elements

## Task 3: Controlled vs Uncontrolled Components

### Controlled components

In a **controlled component**, the form element's value is driven by **React state**. The input
displays whatever is in state, and every change goes through a handler that updates the state:

```jsx
const [username, setUsername] = useState('');

<input value={username} onChange={(e) => setUsername(e.target.value)} />
```

React state is the **single source of truth**. The DOM input just reflects it.

### Uncontrolled components

In an **uncontrolled component**, the **DOM keeps the value** itself. React reads it only when needed,
usually on submit, through a **ref**:

```jsx
const usernameRef = useRef(null);

const handleSubmit = (e) => {
  e.preventDefault();
  console.log(usernameRef.current.value);
};

<input ref={usernameRef} defaultValue="" />
```

Note `defaultValue` (initial value only) instead of `value`.

### Comparison

| | Controlled | Uncontrolled |
|---|---|---|
| Value lives in | React state | The DOM |
| Read value | Any time, from state | On demand, via `ref.current.value` |
| Props used | `value` + `onChange` (`checked` for checkboxes) | `defaultValue` / `defaultChecked` + `ref` |
| Re-renders | On every keystroke | None while typing |
| Instant validation / formatting | ✅ Easy | ❌ Manual |
| Conditionally disable submit, dependent fields | ✅ Easy | ❌ Awkward |
| Best for | Most app forms | Very simple forms, file inputs (`<input type="file">` is always uncontrolled), integrating non-React libraries, very large performance-sensitive forms |

### Why controlled components matter

- **Single source of truth.** The UI always matches state, so there are no "what's actually in the
  input?" bugs.
- **Instant validation and feedback.** Errors can show on blur or as the user types (as `LoginForm` does).
- **Input transformation.** You can trim, mask, format or limit input as it is entered.
- **Conditional UI.** Disable the submit button, show or hide fields, or toggle password visibility
  based on current values.
- **Predictable and testable.** State changes are explicit and easy to assert in tests.
- **Easy reset and prefill.** Just set state.

Form libraries such as **React Hook Form** use refs (uncontrolled) internally for performance, while
still giving a controlled-style API. That is worth considering for very large forms.

---

## Task 4: `LoginForm`

File: `src/components/LoginForm/LoginForm.js` (on the **Login** page, `/login`)

### State management

```jsx
const [values, setValues] = useState({ username: '', password: '', remember: false });

// One generic handler for every field, keyed by the input's `name`
const handleChange = (event) => {
  const { name, value, type, checked } = event.target;
  setValues((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
};

<input name="username" value={values.username} onChange={handleChange} />
<input name="password" type="password" value={values.password} onChange={handleChange} />
<input name="remember" type="checkbox" checked={values.remember} onChange={handleChange} />
```

Other state: `touched` (which fields were visited), `isSubmitting`, `submitError`, `showPassword`.

### Features and best practices

| Feature | How |
|---|---|
| Controlled username, password, "remember me" | `value` / `checked` + one `handleChange` |
| Validation | Pure function `validate.js` (unit-tested). Errors are **derived** on each render, not stored |
| Errors appear at the right time | After a field loses focus (`onBlur` → `touched`) or on submit, not while the user is still typing |
| Focus management | On an invalid submit, focus moves to the first invalid field (`useRef`) |
| Accessible errors | `<label htmlFor>`, `aria-invalid`, `aria-describedby`, `role="alert"` for server errors |
| No page reload | `event.preventDefault()` in `onSubmit`, and `noValidate` to use our own messages |
| Async submit | Button shows "Signing in…" and inputs are disabled while waiting; re-enabled on error |
| Separation of concerns | The form only collects and validates; `onSubmit` (from `LoginPage`) does auth and navigation |
| Show/hide password | Toggle button with `aria-pressed` |
| Correct autofill | `autoComplete="username"` / `"current-password"` |

### Demo accounts (mock auth, no backend)

| Username | Password |
|---|---|
| `deepak` | `react@123` |
| `admin` | `admin@123` |

"Remember me" stores the session in `localStorage`, so it survives closing the browser. Otherwise it
uses `sessionStorage`, which lasts for this tab only.
