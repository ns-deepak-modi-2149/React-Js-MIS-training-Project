# Parts 2 & 3 — Redux Toolkit

## Task 4: Introduction to Redux Toolkit

### Purpose

**Redux** is a predictable, centralised state container: the whole app's shared state lives in one
**store**, changes only by dispatching **actions**, and is computed by pure **reducer** functions.

**Redux Toolkit (RTK)** is the **official, recommended way to write Redux**. It packages the best
practices and removes the boilerplate that made "classic" Redux tedious.

### Benefits compared with traditional Redux

| Traditional Redux | Redux Toolkit |
|---|---|
| Separate files for action types, action creators and reducers | **`createSlice`** generates all three from one object |
| Hand-written immutable updates (`{ ...state, value: state.value + 1 }`), easy to get wrong | "Mutating" syntax (`state.value += 1`), made safe by **Immer** |
| Manual store setup: `createStore` + `combineReducers` + `applyMiddleware` + DevTools enhancer | **`configureStore`** in one call, with good defaults |
| Install and wire up `redux-thunk` yourself | Thunk middleware included; **`createAsyncThunk`** generates pending, fulfilled and rejected actions |
| No protection against accidental mutation | Dev-only **immutability** and **serializability** checks |
| Lots of boilerplate for small features | Far less code, the same predictable model |
| Data fetching written by hand | **RTK Query** for fetching and caching (optional) |

The classic `createStore` is now marked deprecated in favour of RTK's `configureStore`.

### Key features

| Feature | What it does |
|---|---|
| `configureStore` | Creates the store; combines slice reducers; adds thunk, dev checks and Redux DevTools |
| `createSlice` | One place for slice name, initial state and reducers, producing actions and a reducer |
| Immer | Write simple mutating logic that produces new immutable state |
| `createAsyncThunk` | Async logic (API calls) with automatic lifecycle actions |
| `createSelector` (Reselect) | Memoised derived data |
| `createEntityAdapter` | Normalised collections (CRUD helpers) |
| `createListenerMiddleware` | React to actions with side effects |
| RTK Query | Declarative data fetching and caching, auto-generated hooks |
| TypeScript | First-class types with minimal annotations |

### Data flow

```
UI event → dispatch(increment()) → store runs counterReducer → new state
    ↑                                                              ↓
    └──────── components re-render ← useSelector(selectCount) ←────┘
```

---

## Task 5: Setting Up Redux Toolkit

### Installation

```bash
npm install @reduxjs/toolkit react-redux
```

(`sass` was also installed for the Sass CSS Module in Part 1.)

### Store: `src/app/store.js`

```js
import { configureStore } from '@reduxjs/toolkit';
import counterReducer from '../features/counter/counterSlice';

export function makeStore(preloadedState) {
  return configureStore({
    reducer: { counter: counterReducer }, // state.counter
    preloadedState,
  });
}

export default makeStore();
```

`makeStore` is a factory so each test gets a fresh, isolated store.

### Provide it to React: `src/index.js`

```jsx
import { Provider } from 'react-redux';
import store from './app/store';

<Provider store={store}>
  <App />
</Provider>
```

---

## Task 6: `counterSlice`

File: `src/features/counter/counterSlice.js`

```js
export const initialState = { value: 0, step: 1, status: 'idle', lastAction: null };

const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment(state) { state.value += state.step; },
    decrement(state) { state.value -= state.step; },
    incrementByAmount(state, action) { state.value += action.payload; },
    reset(state) { state.value = initialState.value; },
    setStep(state, action) { state.step = clamp(action.payload); },
  },
  extraReducers: (builder) => { /* incrementAsync pending / fulfilled / rejected */ },
});

export const { increment, decrement, incrementByAmount, reset, setStep } = counterSlice.actions;
export const selectCount = (state) => state.counter.value;
export default counterSlice.reducer;
```

- **Required:** `initialState` plus `increment` and `decrement` reducers.
- **Extras:**
  - `incrementByAmount`, `reset`, and `setStep` (clamped to 1–10).
  - An async `incrementAsync` thunk (createAsyncThunk) that sets `status: 'loading'` while pending.
  - **Selectors**, so components don't depend on the state shape.
- `increment()` produces `{ type: 'counter/increment' }`; the type is namespaced by the slice `name`.

---

## Task 7: Connecting Components — `useSelector`

`useSelector(selector)` reads from the store and re-renders the component **only when the selected
value changes**.

| Component | Reads |
|---|---|
| `StyledComponent` (CSS Modules) | `selectCount`, `selectLastAction` |
| `StyledComponentLegacy` (inline + CSS) | `selectCount` |
| `Header` | `selectCount`, in a completely separate part of the tree with no props passed |
| `CounterControls` | `selectCount`, `selectStep`, `selectStatus` |
| `StateInspector` | the whole `state.counter` (shown as JSON) |

All five show the same value at the same time, which `App.test.js` verifies.

## Task 8: Dispatching Actions — `useDispatch`

File: `src/components/CounterControls/CounterControls.js`

```jsx
const dispatch = useDispatch();

const handleIncrement = () => dispatch(increment());
const handleDecrement = () => dispatch(decrement());
const handleReset = () => dispatch(reset());
const handleStepChange = (e) => dispatch(setStep(e.target.value));
const handleIncrementAsync = () => dispatch(incrementAsync({ amount: step }));

<button onClick={handleIncrement}>+ {step}</button>
<button onClick={handleDecrement}>− {step}</button>
```

Each click dispatches an action. The slice reducer returns the new state, and every component
subscribed with `useSelector` updates.

**Tip:** install the **Redux DevTools** browser extension. `configureStore` connects to it
automatically, so you can see every action, the state diff, and time-travel.

### Best practices followed

- **Feature folder** (`features/counter/`) keeps the slice and its selectors together.
- **Selectors** instead of `state.counter.value` scattered across components.
- Only **global, shared** state goes in Redux; local UI state stays in components.
- Reducers stay **pure**; async work lives in a thunk.
- **Store factory** for isolated tests; reducers are tested as pure functions, components with a
  real store.
