import { useState } from 'react';
import ChildComponent from '../ChildComponent/ChildComponent';
import './ParentComponent.css';

export const DEFAULT_MESSAGE = 'Hello from Parent!';

/**
 * ParentComponent — owns the data and passes it DOWN to ChildComponent as props.
 *
 * The message lives in the parent's state, so editing it here re-renders the
 * child with the new prop value (one-way data flow: parent → child).
 */
function ParentComponent() {
  const [message, setMessage] = useState(DEFAULT_MESSAGE);
  const [isHighPriority, setIsHighPriority] = useState(false);

  return (
    <div className="parent">
      <p className="parent__label">
        <span className="tag">ParentComponent</span> state → props
      </p>

      <div className="parent__controls">
        <label className="field">
          <span className="field__label">message</span>
          <input
            className="field__input"
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            maxLength={60}
          />
        </label>
        <label className="parent__check">
          <input
            type="checkbox"
            checked={isHighPriority}
            onChange={(e) => setIsHighPriority(e.target.checked)}
          />
          priority = &quot;high&quot;
        </label>
        <button
          type="button"
          className="btn btn--ghost"
          onClick={() => setMessage(DEFAULT_MESSAGE)}
          disabled={message === DEFAULT_MESSAGE}
        >
          Reset
        </button>
      </div>

      {/* Passing props: message (required), sender and priority (optional) */}
      <ChildComponent
        message={message}
        sender="ParentComponent"
        priority={isHighPriority ? 'high' : 'normal'}
      />
    </div>
  );
}

export default ParentComponent;
