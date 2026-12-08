import { createAsyncThunk, createSelector, createSlice, nanoid } from '@reduxjs/toolkit';
import { fetchTodosFromApi } from '../../api/todosApi';
import { DEFAULT_CATEGORY, categoryImage } from './categories';

/**
 * todosSlice — Part 4, Task 7.
 *
 * State shape:
 *   items   – array of todos
 *   status  – 'idle' | 'loading' | 'succeeded' | 'failed' (initial API load)
 *   error   – message when the load fails
 *   filter  – 'all' | 'active' | 'completed'
 *   search  – free-text search query
 */

export const FILTERS = Object.freeze(['all', 'active', 'completed']);

export const initialState = {
  items: [],
  status: 'idle',
  error: null,
  filter: 'all',
  search: '',
};

/**
 * Loads the initial todos from the mock API.
 * `condition` skips the request if data is already loading or loaded — this
 * makes it safe to dispatch from several components (and under StrictMode).
 */
export const fetchTodos = createAsyncThunk(
  'todos/fetchTodos',
  (_, { signal }) => fetchTodosFromApi({ signal }),
  {
    condition: (_, { getState }) => {
      const { status } = getState().todos;
      return status === 'idle' || status === 'failed';
    },
  }
);

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    /** ADD — `prepare` builds the full todo (id, timestamps) so the reducer stays pure. */
    todoAdded: {
      reducer(state, action) {
        state.items.unshift(action.payload); // newest first
      },
      prepare({ title, description = '', category = DEFAULT_CATEGORY }) {
        return {
          payload: {
            id: nanoid(),
            title: title.trim(),
            description: description.trim(),
            category,
            image: categoryImage(category),
            completed: false,
            createdAt: new Date().toISOString(),
          },
        };
      },
    },

    /** UPDATE — merges `changes` into the todo (edit fields or mark completed). */
    todoUpdated(state, action) {
      const { id, changes } = action.payload;
      const todo = state.items.find((t) => t.id === id);
      if (!todo) return;

      Object.assign(todo, changes);
      if (typeof changes.title === 'string') todo.title = changes.title.trim();
      if (typeof changes.description === 'string') todo.description = changes.description.trim();
      if (changes.category) todo.image = categoryImage(changes.category);
      todo.updatedAt = new Date().toISOString();
    },

    /** DELETE */
    todoDeleted(state, action) {
      state.items = state.items.filter((t) => t.id !== action.payload);
    },

    completedCleared(state) {
      state.items = state.items.filter((t) => !t.completed);
    },

    filterChanged(state, action) {
      if (FILTERS.includes(action.payload)) state.filter = action.payload;
    },

    searchChanged(state, action) {
      state.search = action.payload;
    },

    /** Drops all local changes so the sample data can be fetched again. */
    todosReset() {
      return initialState;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        if (action.meta.aborted) {
          state.status = 'idle';
          return;
        }
        state.status = 'failed';
        state.error = action.error.message || 'Something went wrong.';
      });
  },
});

export const {
  todoAdded,
  todoUpdated,
  todoDeleted,
  completedCleared,
  filterChanged,
  searchChanged,
  todosReset,
} = todosSlice.actions;

export default todosSlice.reducer;

/* ---------------- Selectors ---------------- */

export const selectAllTodos = (state) => state.todos.items;
export const selectTodosStatus = (state) => state.todos.status;
export const selectTodosError = (state) => state.todos.error;
export const selectFilter = (state) => state.todos.filter;
export const selectSearch = (state) => state.todos.search;

export const selectTodoById = (state, id) => state.todos.items.find((t) => t.id === id);

/** Memoised (createSelector): only recalculates when items/filter/search change. */
export const selectVisibleTodos = createSelector(
  [selectAllTodos, selectFilter, selectSearch],
  (items, filter, search) => {
    const query = search.trim().toLowerCase();
    return items.filter((todo) => {
      if (filter === 'active' && todo.completed) return false;
      if (filter === 'completed' && !todo.completed) return false;
      if (!query) return true;
      return (
        todo.title.toLowerCase().includes(query) || todo.description.toLowerCase().includes(query)
      );
    });
  }
);

export const selectTodoStats = createSelector([selectAllTodos], (items) => {
  const completed = items.filter((t) => t.completed).length;
  return { total: items.length, completed, active: items.length - completed };
});
