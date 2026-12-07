import useCounter from '../../hooks/useCounter';
import './Counter.css';

/**
 * Counter — FUNCTIONAL component version (Part 3, Task 6).
 *
 * This is the class Counter (CounterClass.js) converted to a function.
 * State lives in the `useCounter` custom hook, which wraps `useState`.
 *
 * Class → Function mapping:
 *   this.state = { count: 0 }        →  const [count, setCount] = useState(0)
 *   this.setState(prev => ...)       →  setCount(prev => ...)
 *   handleIncrement = () => {...}    →  plain function / useCallback
 *   render() { return ... }          →  the function body returns JSX
 *
 * @param {object} props
 * @param {string} [props.label='Hooks Counter']
 * @param {number} [props.initialValue=0]
 * @param {number} [props.step=1]
 * @param {number} [props.min=0]   counter will not go below this
 * @param {number} [props.max=100] counter will not go above this
 */
function Counter({ label = 'Hooks Counter', initialValue = 0, step = 1, min = 0, max = 100 }) {
  const { count, increment, decrement, reset, canIncrement, canDecrement } = useCounter({
    initialValue,
    step,
    min,
    max,
  });

  return (
    <div className="counter">
      <p className="counter__label">{label}</p>
      <p className="counter__value" data-testid="hooks-count" aria-live="polite">
        {count}
      </p>
      <p className="counter__caption">
        Range {min} – {max} · step {step}
      </p>
      <div className="counter__actions">
        <button
          type="button"
          className="btn btn--ghost"
          onClick={decrement}
          disabled={!canDecrement}
          aria-label="Decrement"
        >
          −
        </button>
        <button
          type="button"
          className="btn btn--primary"
          onClick={increment}
          disabled={!canIncrement}
          aria-label="Increment"
        >
          +
        </button>
        <button
          type="button"
          className="btn btn--ghost"
          onClick={reset}
          disabled={count === initialValue}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default Counter;
