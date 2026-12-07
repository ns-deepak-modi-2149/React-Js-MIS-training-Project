import { act, renderHook } from '@testing-library/react';
import useCounter from './useCounter';

describe('useCounter', () => {
  it('uses sensible defaults', () => {
    const { result } = renderHook(() => useCounter());
    expect(result.current.count).toBe(0);
  });

  it('applies functional updates so batched calls are not lost', () => {
    const { result } = renderHook(() => useCounter());
    act(() => {
      result.current.increment();
      result.current.increment();
      result.current.increment();
    });
    expect(result.current.count).toBe(3);
  });

  it('clamps to min and max and reports can* flags', () => {
    const { result } = renderHook(() => useCounter({ initialValue: 1, min: 0, max: 2 }));

    act(() => result.current.decrement());
    act(() => result.current.decrement());
    expect(result.current.count).toBe(0);
    expect(result.current.canDecrement).toBe(false);

    act(() => {
      result.current.increment();
      result.current.increment();
      result.current.increment();
    });
    expect(result.current.count).toBe(2);
    expect(result.current.canIncrement).toBe(false);
  });

  it('reset returns to the initial value', () => {
    const { result } = renderHook(() => useCounter({ initialValue: 7 }));
    act(() => result.current.increment());
    act(() => result.current.reset());
    expect(result.current.count).toBe(7);
  });
});
