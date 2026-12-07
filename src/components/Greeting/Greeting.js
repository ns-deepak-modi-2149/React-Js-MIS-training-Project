import './Greeting.css';

/**
 * Returns a time-appropriate salutation for the given hour (0–23).
 * Exported separately so it can be unit-tested without rendering.
 */
export function getSalutation(hour) {
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

/**
 * Greeting — a functional (stateless) component.
 *
 * It receives everything it needs through props and simply describes the UI.
 * The same inputs always produce the same output, which makes it easy to
 * reason about and to test.
 *
 * @param {object} props
 * @param {string} [props.name='Guest'] name of the person to greet
 * @param {Date}   [props.date=new Date()] used to pick the salutation (injectable for tests)
 */
function Greeting({ name = 'Guest', date = new Date() }) {
  const displayName = name.trim() || 'Guest';
  const salutation = getSalutation(date.getHours());

  return (
    <div className="greeting" role="status" aria-live="polite">
      <h3 className="greeting__title">
        {salutation}, <span className="greeting__name">{displayName}</span>! 👋
      </h3>
      <p className="greeting__subtitle">Welcome to MyReactApp. Let's learn React together.</p>
    </div>
  );
}

export default Greeting;
