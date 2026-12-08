import reducer, {
  decrement,
  increment,
  incrementAsync,
  incrementByAmount,
  initialState,
  reset,
  selectCount,
  selectStep,
  setStep,
} from './counterSlice';
import { makeStore } from '../../app/store';

describe('counterSlice reducer', () => {
  it('returns the initial state', () => {
    expect(reducer(undefined, { type: '@@INIT' })).toEqual(initialState);
  });

  it('generates action creators with namespaced types', () => {
    expect(increment()).toEqual({ type: 'counter/increment', payload: undefined });
    expect(incrementByAmount(5)).toEqual({ type: 'counter/incrementByAmount', payload: 5 });
  });

  it('increments and decrements by the current step', () => {
    let state = reducer(initialState, increment());
    expect(state.value).toBe(1);
    state = reducer({ ...state, step: 5 }, decrement());
    expect(state.value).toBe(-4);
    expect(state.lastAction).toBe('−5');
  });

  it('increments by an arbitrary amount', () => {
    expect(reducer(initialState, incrementByAmount(7)).value).toBe(7);
  });

  it('resets the value but keeps the step', () => {
    const state = reducer({ ...initialState, value: 42, step: 3 }, reset());
    expect(state.value).toBe(0);
    expect(state.step).toBe(3);
  });

  it.each([
    [4, 4],
    ['6', 6],
    [0, 1],
    [99, 10],
    ['abc', 1],
  ])('setStep(%p) clamps to %p', (input, expected) => {
    expect(reducer(initialState, setStep(input)).step).toBe(expected);
  });

  it('does not mutate the previous state (Immer)', () => {
    const before = { ...initialState };
    const after = reducer(before, increment());
    expect(before.value).toBe(0);
    expect(after).not.toBe(before);
  });
});

describe('incrementAsync thunk', () => {
  it('sets loading while pending, then adds the amount', async () => {
    const store = makeStore();
    const promise = store.dispatch(incrementAsync({ amount: 3, delay: 0 }));
    expect(store.getState().counter.status).toBe('loading');
    await promise;
    expect(store.getState().counter).toMatchObject({ status: 'idle', value: 3, lastAction: '+3 (async)' });
  });

  it('returns to idle if rejected', () => {
    const state = reducer({ ...initialState, status: 'loading' }, { type: incrementAsync.rejected.type });
    expect(state.status).toBe('idle');
  });
});

describe('selectors', () => {
  it('read from the root state', () => {
    const root = { counter: { ...initialState, value: 9, step: 2 } };
    expect(selectCount(root)).toBe(9);
    expect(selectStep(root)).toBe(2);
  });
});
