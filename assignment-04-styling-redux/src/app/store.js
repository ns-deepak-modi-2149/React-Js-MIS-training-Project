import { configureStore } from '@reduxjs/toolkit';
import counterReducer from '../features/counter/counterSlice';

/**
 * Redux store — Part 2, Task 5.
 *
 * configureStore sets up, with one call:
 *   - combineReducers from the `reducer` object (state.counter = counterReducer),
 *   - redux-thunk middleware (so createAsyncThunk actions work),
 *   - dev-only checks that catch accidental state mutation and non-serializable values,
 *   - Redux DevTools browser extension support.
 *
 * `makeStore` is a factory so tests can create a fresh, isolated store
 * (optionally with preloaded state) instead of sharing one global store.
 */
export function makeStore(preloadedState) {
  return configureStore({
    reducer: {
      counter: counterReducer,
    },
    preloadedState,
  });
}

const store = makeStore();

export default store;
