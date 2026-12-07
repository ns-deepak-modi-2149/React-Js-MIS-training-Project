import { useState } from 'react';
import PropTypes from 'prop-types';
import checkProps from '../../utils/checkProps';
import './Counter.css';

/**
 * Counter — functional component managing `count` with the useState hook.
 *
 * - `useState(initialValue)` returns [currentValue, setterFunction].
 * - Updates use the functional form `setCount(prev => prev + step)` because the
 *   new value depends on the previous one; this stays correct even when React
 *   batches several updates together.
 */
function Counter(props) {
  checkProps(Counter, props);
  const { initialValue = 0, step = 1, min = -Infinity } = props;
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount((prev) => prev + step);
  const decrement = () => setCount((prev) => Math.max(prev - step, min));
  const reset = () => setCount(initialValue);

  return (
    <div className="counter">
      <p className="counter__value" data-testid="count" aria-live="polite">
        {count}
      </p>
      <div className="counter__actions">
        <button
          type="button"
          className="btn btn--ghost"
          onClick={decrement}
          disabled={count - step < min}
          aria-label="Decrement"
        >
          − Decrement
        </button>
        <button type="button" className="btn btn--primary" onClick={increment} aria-label="Increment">
          + Increment
        </button>
        <button type="button" className="btn btn--ghost" onClick={reset} disabled={count === initialValue}>
          Reset
        </button>
      </div>
    </div>
  );
}

Counter.propTypes = {
  initialValue: PropTypes.number,
  step: PropTypes.number,
  /** Lowest value the counter can reach. Omit to allow negatives. */
  min: PropTypes.number,
};

export default Counter;
