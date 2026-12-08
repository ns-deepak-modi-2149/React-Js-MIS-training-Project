# Implementation notes — how each requirement is met

## Part 1 — Component Development

### 1. `Card` — reusable functional component

`src/components/Card/Card.js`

```jsx
<Card
  image="/images/work.svg"
  imageAlt=""
  title={<Link to="/todos/t1">Prepare sprint demo</Link>}
  description="Collect screenshots for Friday's review"
  badge="Work"
  muted={todo.completed}
>
  {/* footer actions */}
</Card>
```

- Everything shown comes from **props**: `image`, `title`, `description`, plus optional `badge`,
  `muted`, `headingLevel` and `children`.
- **Generic by design.** It knows nothing about todos, Redux or routing. `title` accepts any node
  (plain text or a `<Link>`) and actions are passed as `children`, so the same Card could show
  products or articles.
- **Robust images.** `loading="lazy"`, fixed `width`/`height` so the layout doesn't jump, and a
  fallback image `onError`.
- Long descriptions are clamped to 3 lines.

### 2. `CardContainer` — composition + data from an API

`src/components/CardContainer/CardContainer.js`

- Renders one `<Card>` per todo in a responsive grid, mapping todo fields to Card props.
- **Data source:** sample todos are fetched over HTTP from a **mock REST endpoint**,
  `GET /api/todos.json` (`public/api/todos.json`, served by the dev server), through
  `src/api/todosApi.js` and a Redux async thunk.
  - TodoList passes the result down to CardContainer, which passes each item to a Card.
  - To use a real backend, change `TODOS_URL`.
- Handles every list state: **loading skeletons**, **error with "Try again"**, **empty**, and
  **no search results**.
- Stays presentational: toggle and delete are reported up through `onToggle` / `onDelete`.

## Part 2 — State Management

### 3. `TodoForm` — stateful component with `useState`

`src/components/TodoForm/TodoForm.js`

```jsx
const [values, setValues] = useState({ title: '', description: '', category: 'personal' });
const [touched, setTouched] = useState({});
const [submitAttempted, setSubmitAttempted] = useState(false);
const [message, setMessage] = useState('');
```

- Controlled inputs for **title** and **description** (plus category), with one generic `handleChange`.
- **Validation:**
  - title is required, 3–80 characters, and must be unique;
  - description is at most 240 characters, with a live counter.
  - Errors appear after a submit attempt, or after the user types and leaves the field.
    Simply tabbing past an empty field shows nothing.
- **After adding:** the form clears, focus returns to Title, and a confirmation is announced
  (`role="status"`).
- **Reused for editing** on the detail page (`initialValues`, `editingId`, `submitLabel`, `onCancel`).

**Why `useState` and not Redux here?** Half-typed form input is local UI state that no other
component needs. Global, shared data (the todos) goes in Redux.

### 4. State lift-up — `TodoList`

`src/components/TodoList/TodoList.js`

```
              TodoList  (owns the todos)
             /                         \
   todos ↓ onSubmit ↑            todos ↓ onToggle ↑ onDelete ↑
       TodoForm                      CardContainer → Card × n
```

- `TodoForm` does **not** keep its own list. It receives `todos` as a prop (used for the
  duplicate-title check) and calls `onSubmit` with the new values.
- `CardContainer` receives the (filtered) `todos` as a prop and reports actions through callbacks.
- **Evolution:** the lifted state started as `useState` in TodoList. Part 4 moved it into Redux
  without changing the children at all, because they only depend on props. That is the payoff of
  lifting state up.

  ```jsx
  // Part 2 version (before Redux)
  const [todos, setTodos] = useState([]);
  const handleAdd = (values) => setTodos((prev) => [{ id: crypto.randomUUID(), ...values }, ...prev]);

  // Part 4 version (current)
  const todos = useSelector(selectAllTodos);
  const handleAdd = (values) => dispatch(todoAdded(values));
  ```

## Part 3 — Routing and Navigation

### 5. Routing setup

```bash
npm install react-router-dom   # v7
```

- `src/index.js` wraps the app in `<BrowserRouter>`.
- `src/App.js` declares the routes inside a layout route.

| Path | Page | Notes |
|---|---|---|
| `/` | `HomePage` | Renders `TodoList` |
| `/about` | `AboutPage` | Project info |
| `/todos/:todoId` | `TodoDetailPage` | **Dynamic route.** `useParams()` gives `todoId`; the todo is looked up with `selectTodoById` |
| `*` | `NotFoundPage` | Unknown URLs |

- **Detail page:** view, mark completed or not, edit (reusing `TodoForm`), and delete. Delete
  navigates home with `replace`, so Back doesn't return to a deleted todo.
- **Direct visits work:** `/todos/t3` loads the data itself if needed (`useEnsureTodosLoaded`) and
  shows "Todo not found" for unknown ids.

### 6. Navigation menu with active highlighting

`src/components/Layout/Layout.js`

- `<NavLink>` for Home and About. Its `className` callback receives `isActive`, which adds the
  `.active` class.
- `end` on Home, so "/" isn't active on every page.
- NavLink also sets `aria-current="page"`, so screen readers announce the current page; tests
  check this.
- Every card title and "View" button links to `/todos/:id`.
- **Extras:** skip-to-content link, sticky header with live active/done counts, scroll-to-top on
  page change, and a per-page `document.title`.

## Part 4 — Redux Integration

### 7. Redux Toolkit configuration

- **Store** — `src/app/store.js`: `configureStore({ reducer: { todos } })`, built by a `makeStore`
  factory so tests get isolated stores.
- **Slice** — `src/features/todos/todosSlice.js`:

| Action | Purpose |
|---|---|
| `todoAdded` | **Add.** The `prepare` callback creates `id` (nanoid), `createdAt`, `image` and `completed: false`, so the reducer stays pure |
| `todoUpdated({ id, changes })` | **Update.** Edit fields or toggle `completed`; re-derives the image when the category changes; sets `updatedAt` |
| `todoDeleted(id)` | **Delete** |
| `completedCleared` | Remove all completed todos |
| `filterChanged`, `searchChanged` | Search and filter state |
| `todosReset` | Back to sample data |
| `fetchTodos` (createAsyncThunk) | Load from the API; `condition` prevents duplicate requests, including under StrictMode |

- **Selectors:**
  - `selectVisibleTodos` and `selectTodoStats` are **memoised** with `createSelector`.
  - `selectTodoById` and the other simple ones are plain functions.
- **Persistence:** a store subscription saves todos to `localStorage` (only when `items` change),
  and they are restored on start-up. Changes survive a refresh. "Reset to sample data" clears them.

### 8. Connecting components

`TodoList` uses `useSelector` to read todos, stats, filter and search, and `useDispatch` for:

```js
dispatch(todoAdded(values));                                            // add
dispatch(todoUpdated({ id, changes: { completed: !todo.completed } })); // update
dispatch(todoDeleted(id));                                              // delete
```

`TodoDetailPage` (edit, toggle, delete) and `Layout` (header stats) are connected as well.

## Part 5 — Styling and UI/UX

- **CSS Modules** for every component (`*.module.css`), including `composes`.
- One global `index.css` holds design tokens (CSS variables), the reset, and shared `.btn` /
  `.input` classes.
- **Responsive:**
  - card grid with `repeat(auto-fill, minmax(min(100%, 260px), 1fr))`, giving 1 column on phones
    and 2–3 on desktop;
  - the form switches to two columns at 640px, the detail layout at 820px;
  - fluid headings use `clamp()`;
  - touch targets are at least 44px.
- **Accessibility:**
  - Landmarks and labels:
    - semantic landmarks (`header`, `nav`, `main`, `footer`, `article`) and a skip link;
    - every input has a `<label>`; the search label is visually hidden.
  - Announcements:
    - errors are linked with `aria-invalid` and `aria-describedby`;
    - `role="alert"` for load errors;
    - `role="status"` / `aria-live` for "Added …" and result counts.
  - Controls:
    - filter buttons use `aria-pressed`; active nav uses `aria-current`;
    - icon-like buttons have descriptive labels, e.g. `Delete "Buy groceries"`.
  - Visuals:
    - visible `:focus-visible` outlines;
    - muted text colour meets WCAG AA contrast;
    - `prefers-reduced-motion` turns off animations;
    - decorative images use `alt=""`.

## Part 6 — Additional Features

- ✅ **Mark as completed**: checkbox on each card and a button on the detail page. Completed cards
  are greyed out with a struck-through title.
- ✅ **Search**: title and description, case-insensitive, live.
- ✅ **Filter**: All / Active / Completed, with counts.
- ✅ **Clear completed**, **edit** on the detail page, **categories** with illustrations,
  **localStorage persistence**, **reset to sample data**, and a **404** page.

## Testing

**58 tests across 7 suites, about 96% statement coverage.**

| Suite | What it covers |
|---|---|
| `todosSlice.test.js` | Every reducer, selectors (incl. memoisation), and the thunk: success, no duplicate fetch, HTTP error, bad response |
| `store.test.js` | localStorage save and restore |
| `Card.test.js` | Props rendering, placeholder, badge/children/heading level, image fallback |
| `CardContainer.test.js` | One Card per todo, links, callbacks, loading, error/retry, empty state |
| `TodoForm.test.js` | Controlled input, validation, duplicate check via the lifted prop, edit mode |
| `TodoList.test.js` | API fetch on mount, error/retry, add/update/delete dispatch, filter, search, clear completed, reset |
| `App.test.js` | Active nav, About, dynamic route, edit/toggle/delete on detail, not found, 404, header stats |

**Jest notes.** React Router v7 needs two small settings with CRA's Jest 27:
`jest.moduleNameMapper` in `package.json` and a `TextEncoder` polyfill in `setupTests.js`.
