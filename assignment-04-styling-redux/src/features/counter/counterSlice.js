import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

/**
 * counterSlice — Part 2, Task 6.
 *
 * createSlice generates, from one object:
 *   - the reducer function,
 *   - action creators (counterSlice.actions.increment, …),
 *   - action type strings ("counter/increment", …).
 *
 * Reducers are written in a "mutating" style (state.value += 1). Redux Toolkit
 * uses Immer under the hood, so this produces a new immutable state object —
 * no manual spreading or copying needed.
 */

export const MIN_STEP = 1;
export const MAX_STEP = 10;

export const initialState = {
  value: 0,
  step: 1,
  status: 'idle', // 'idle' | 'loading' — used by incrementAsync
  lastAction: null, // short description of the last change, shown in the UI
};

/**
 * incrementAsync — an async action built with createAsyncThunk (another
 * built-in Redux Toolkit tool). It simulates waiting for a server, and
 * automatically dispatches pending / fulfilled / rejected actions.
 */
export const incrementAsync = createAsyncThunk(
  'counter/incrementAsync',
  async ({ amount, delay = 800 }) => {
    await new Promise((resolve) => setTimeout(resolve, delay));
    return amount;
  }
);

const clampStep = (n) => Math.min(MAX_STEP, Math.max(MIN_STEP, Math.round(Number(n) || MIN_STEP)));

const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment(state) {
      state.value += state.step;
      state.lastAction = `+${state.step}`;
    },
    decrement(state) {
      state.value -= state.step;
      state.lastAction = `−${state.step}`;
    },
    incrementByAmount(state, action) {
      state.value += action.payload;
      state.lastAction = `+${action.payload}`;
    },
    reset(state) {
      state.value = initialState.value;
      state.lastAction = 'reset';
    },
    setStep(state, action) {
      state.step = clampStep(action.payload);
    },
  },
  // extraReducers respond to actions defined outside this slice (the thunk).
  extraReducers: (builder) => {
    builder
      .addCase(incrementAsync.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(incrementAsync.fulfilled, (state, action) => {
        state.status = 'idle';
        state.value += action.payload;
        state.lastAction = `+${action.payload} (async)`;
      })
      .addCase(incrementAsync.rejected, (state) => {
        state.status = 'idle';
      });
  },
});

export const { increment, decrement, incrementByAmount, reset, setStep } = counterSlice.actions;

/* Selectors — components read state through these, so the state shape can
   change in one place without touching every component. */
export const selectCount = (state) => state.counter.value;
export const selectStep = (state) => state.counter.step;
export const selectStatus = (state) => state.counter.status;
export const selectLastAction = (state) => state.counter.lastAction;

export default counterSlice.reducer;
