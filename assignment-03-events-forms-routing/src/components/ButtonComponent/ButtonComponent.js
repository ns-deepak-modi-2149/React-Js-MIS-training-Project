import { useRef, useState } from 'react';
import './ButtonComponent.css';

export const CLICK_MESSAGE = 'Button clicked!';

/**
 * ButtonComponent — Part 1, Task 2.
 *
 * Clicking the button logs a message to the browser console using React's
 * event system:
 *  - the handler is passed as a function reference: onClick={handleClick}
 *    (NOT onClick={handleClick()} — that would call it during render);
 *  - React calls it with a SyntheticEvent `event`, a cross-browser wrapper
 *    around the native event (event.type, event.target, event.nativeEvent…).
 *
 * The same entries are shown on screen so the behaviour is visible without
 * opening DevTools.
 */
function ButtonComponent({ label = 'Click me' }) {
  const [clicks, setClicks] = useState([]);
  const totalClicks = useRef(0); // survives re-renders without causing one

  const handleClick = (event) => {
    totalClicks.current += 1;
    const entry = {
      id: totalClicks.current,
      time: new Date().toLocaleTimeString(),
      type: event.type, // "click"
      target: event.currentTarget.tagName.toLowerCase(), // "button"
    };

    console.log(CLICK_MESSAGE, entry);
    setClicks((prev) => [entry, ...prev].slice(0, 5)); // keep the 5 most recent
  };

  return (
    <div className="button-component">
      <div className="button-component__row">
        <button type="button" className="btn btn--primary" onClick={handleClick}>
          {label}
        </button>
        <span className="button-component__hint">
          Open DevTools → Console to see <code>console.log</code> output
        </span>
      </div>

      <ol className="console-log" aria-label="Console output" reversed>
        {clicks.length === 0 ? (
          <li className="console-log__empty">No clicks yet…</li>
        ) : (
          clicks.map((c) => (
            <li key={c.id}>
              <span className="console-log__time">{c.time}</span> {CLICK_MESSAGE}{' '}
              <span className="console-log__meta">
                #{c.id} · type: {c.type} · target: {c.target}
              </span>
            </li>
          ))
        )}
      </ol>
    </div>
  );
}

export default ButtonComponent;
