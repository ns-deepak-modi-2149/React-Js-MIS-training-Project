import { Component } from 'react';
import './Counter.css';

/**
 * Counter — CLASS component version (Part 2, Task 4).
 *
 * Counts how many times the button has been clicked.
 * Demonstrates:
 *  - state initialised as a class field (`state = { ... }`)
 *  - event handlers as arrow-function class fields (no manual `.bind(this)`)
 *  - functional `setState(prev => ...)` so updates never depend on stale state
 *
 * See Counter.js for the same component rewritten with hooks (Part 3, Task 6).
 */
class Counter extends Component {
  state = { count: 0 };

  handleIncrement = () => {
    this.setState((prevState) => ({ count: prevState.count + 1 }));
  };

  handleReset = () => {
    this.setState({ count: 0 });
  };

  render() {
    const { count } = this.state;
    const { label = 'Class Counter' } = this.props;

    return (
      <div className="counter">
        <p className="counter__label">{label}</p>
        <p className="counter__value" data-testid="class-count" aria-live="polite">
          {count}
        </p>
        <p className="counter__caption">
          Button clicked {count} {count === 1 ? 'time' : 'times'}
        </p>
        <div className="counter__actions">
          <button type="button" className="btn btn--primary" onClick={this.handleIncrement}>
            Click me
          </button>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={this.handleReset}
            disabled={count === 0}
          >
            Reset
          </button>
        </div>
      </div>
    );
  }
}

export default Counter;
