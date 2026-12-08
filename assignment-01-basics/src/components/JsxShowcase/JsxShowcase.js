import { useState } from 'react';
import './JsxShowcase.css';

const TOPICS = [
  { id: 1, title: 'JSX expressions', done: true },
  { id: 2, title: 'Components & props', done: true },
  { id: 3, title: 'State with useState', done: true },
  { id: 4, title: 'useEffect & side effects', done: false },
];

/**
 * JsxShowcase — live examples of the JSX features explained in docs/02-jsx.md.
 * Each block is labelled with the concept it demonstrates.
 */
function JsxShowcase() {
  const [showCompleted, setShowCompleted] = useState(true);
  const user = { firstName: 'Deepak', role: 'Frontend Developer' };
  const visibleTopics = showCompleted ? TOPICS : TOPICS.filter((t) => !t.done);
  const completedCount = TOPICS.filter((t) => t.done).length;

  return (
    <div className="jsx-showcase">
      {/* 1. Embedding JavaScript expressions with { } */}
      <div className="jsx-showcase__item">
        <span className="tag">Expressions</span>
        <p>
          Hello {user.firstName} ({user.role}) — today is{' '}
          {new Date().toLocaleDateString('en-IN', { weekday: 'long' })}.
        </p>
      </div>

      {/* 2. Conditional rendering with ternary and && */}
      <div className="jsx-showcase__item">
        <span className="tag">Conditional rendering</span>
        <p>
          {completedCount === TOPICS.length
            ? 'All topics completed 🎉'
            : `${completedCount} of ${TOPICS.length} topics completed`}
        </p>
      </div>

      {/* 3. Rendering lists with map() and a stable key */}
      <div className="jsx-showcase__item">
        <span className="tag">Lists &amp; keys</span>
        <label className="jsx-showcase__toggle">
          <input
            type="checkbox"
            checked={showCompleted}
            onChange={(e) => setShowCompleted(e.target.checked)}
          />
          Show completed topics
        </label>
        <ul className="jsx-showcase__list">
          {visibleTopics.map((topic) => (
            <li key={topic.id} className={topic.done ? 'is-done' : undefined}>
              {topic.done && <span aria-hidden="true">✔ </span>}
              {topic.title}
            </li>
          ))}
        </ul>
      </div>

      {/* 4. Attributes: className, inline style object, camelCase events */}
      <div className="jsx-showcase__item">
        <span className="tag">Attributes &amp; styles</span>
        <p style={{ fontStyle: 'italic', color: 'var(--text-muted)' }}>
          JSX uses <code>className</code>, camelCase events like <code>onClick</code>, and style
          objects.
        </p>
      </div>
    </div>
  );
}

export default JsxShowcase;
