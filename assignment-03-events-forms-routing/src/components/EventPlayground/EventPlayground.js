import { useRef, useState } from 'react';
import './EventPlayground.css';

/**
 * EventPlayground — extra examples of common React event-handling patterns
 * (referenced from docs/01-event-handling.md).
 */
function EventPlayground() {
  const [log, setLog] = useState([]);
  const nextId = useRef(0);
  const [stopBubbling, setStopBubbling] = useState(true);
  const [keyInfo, setKeyInfo] = useState('Type here and press Enter…');

  const add = (text) => {
    nextId.current += 1;
    const entry = { id: nextId.current, text };
    setLog((prev) => [entry, ...prev].slice(0, 6));
  };

  // 1. Passing arguments: wrap the handler in an arrow function.
  const handleGreet = (name) => add(`Hello, ${name}! (argument passed to handler)`);

  // 2. preventDefault: stop the browser's default action (following the link).
  const handleLinkClick = (event) => {
    event.preventDefault();
    add('Link default navigation prevented with event.preventDefault()');
  };

  // 3. Event bubbling & stopPropagation.
  const handleParentClick = () => add('Parent <div> onClick fired (event bubbled up)');
  const handleChildClick = (event) => {
    if (stopBubbling) event.stopPropagation();
    add(`Child button onClick fired${stopBubbling ? ' — propagation stopped' : ''}`);
  };

  // 4. Keyboard events.
  const handleKeyDown = (event) => {
    setKeyInfo(`Last key: "${event.key}"${event.shiftKey ? ' + Shift' : ''}`);
    if (event.key === 'Enter') add(`Enter pressed with value "${event.currentTarget.value}"`);
  };

  return (
    <div className="playground">
      <div className="playground__grid">
        <div className="playground__item">
          <span className="tag">Arguments</span>
          <div className="playground__actions">
            <button type="button" className="btn btn--ghost" onClick={() => handleGreet('Deepak')}>
              Greet Deepak
            </button>
            <button type="button" className="btn btn--ghost" onClick={() => handleGreet('Priya')}>
              Greet Priya
            </button>
          </div>
        </div>

        <div className="playground__item">
          <span className="tag">preventDefault</span>
          <div className="playground__actions">
            <a href="https://react.dev" onClick={handleLinkClick}>
              react.dev (won&apos;t navigate)
            </a>
          </div>
        </div>

        <div className="playground__item">
          <span className="tag">Bubbling</span>
          <div className="playground__parent" onClick={handleParentClick} data-testid="parent">
            <button type="button" className="btn btn--ghost" onClick={handleChildClick}>
              Child button
            </button>
          </div>
          <label className="playground__check">
            <input
              type="checkbox"
              checked={stopBubbling}
              onChange={(e) => setStopBubbling(e.target.checked)}
            />
            Call stopPropagation()
          </label>
        </div>

        <div className="playground__item">
          <span className="tag">Keyboard</span>
          <input
            className="field__input"
            aria-label="Keyboard event input"
            placeholder="Type and press Enter"
            onKeyDown={handleKeyDown}
          />
          <p className="playground__note">{keyInfo}</p>
        </div>
      </div>

      <ul className="playground__log" aria-label="Event log" aria-live="polite">
        {log.length === 0 ? <li className="muted">Interact with the examples above…</li> : null}
        {log.map((entry) => (
          <li key={entry.id}>{entry.text}</li>
        ))}
      </ul>
    </div>
  );
}

export default EventPlayground;
