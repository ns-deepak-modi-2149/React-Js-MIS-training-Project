import { useCallback, useState } from 'react';

/**
 * Reusable counter logic built on the useState hook.
 *
 * Keeping the state logic in a custom hook separates "how the counter works"
 * from "how the counter looks", so the same logic can be unit-tested on its
 * own and reused by any component.
 *
 * @param {object} [options]
 * @param {number} [options.initialValue=0] value the counter starts at and resets to
 * @param {number} [options.step=1]         amount added / removed per action
 * @param {number} [options.min=-Infinity]  lower bound (inclusive)
 * @param {number} [options.max=Infinity]   upper bound (inclusive)
 */
export default function useCounter({
  initialValue = 0,
  step = 1,
  min = -Infinity,
  max = Infinity,
} = {}) {
  const [count, setCount] = useState(initialValue);

  // Functional updates (prev => next) always read the latest state,
  // so rapid clicks or batched updates never lose a value.
  const increment = useCallback(
    () => setCount((prev) => Math.min(prev + step, max)),
    [step, max]
  );

  const decrement = useCallback(
    () => setCount((prev) => Math.max(prev - step, min)),
    [step, min]
  );

  const reset = useCallback(() => setCount(initialValue), [initialValue]);

  return {
    count,
    increment,
    decrement,
    reset,
    canIncrement: count + step <= max,
    canDecrement: count - step >= min,
  };
}
