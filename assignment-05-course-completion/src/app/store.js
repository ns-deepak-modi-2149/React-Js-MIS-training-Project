import { configureStore } from '@reduxjs/toolkit';
import todosReducer, { initialState as todosInitialState } from '../features/todos/todosSlice';
import { loadJSON, saveJSON } from '../utils/storage';

export const STORAGE_KEY = 'taskboard.todos.v1';

/**
 * Rebuilds the preloaded state from localStorage, so the user's todos survive
 * a page refresh. If nothing is saved, the app loads the sample data from the API.
 */
function loadPersistedState() {
  const items = loadJSON(STORAGE_KEY);
  if (!Array.isArray(items)) return undefined;
  return { todos: { ...todosInitialState, items, status: 'succeeded' } };
}

/**
 * Creates the Redux store — Part 4, Task 7.
 * A factory so tests get a fresh store each time; `persist` is off in tests.
 */
export function makeStore({ preloadedState, persist = false } = {}) {
  const store = configureStore({
    reducer: { todos: todosReducer },
    preloadedState: preloadedState ?? (persist ? loadPersistedState() : undefined),
  });

  if (persist) {
    // Save todos whenever they change (but not on filter/search changes).
    let lastItems = store.getState().todos.items;
    store.subscribe(() => {
      const { items, status } = store.getState().todos;
      if (items !== lastItems && status === 'succeeded') {
        lastItems = items;
        saveJSON(STORAGE_KEY, items);
      }
    });
  }

  return store;
}

const store = makeStore({ persist: true });

export default store;
