import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { PATHS } from '../routes/paths';
import useDocumentTitle from '../hooks/useDocumentTitle';
import './pages.css';

const FEATURES = [
  { title: 'Event handling', text: 'ButtonComponent logs clicks via React’s SyntheticEvent system.', to: PATHS.EVENTS },
  { title: 'Controlled forms', text: 'LoginForm keeps username & password in React state with validation.', to: PATHS.LOGIN },
  { title: 'React Router', text: 'Home, Login and a protected Dashboard with smooth client-side navigation.', to: PATHS.DASHBOARD },
];

/** HomePage — route "/". Links onward to the login page (Part 4, Task 7). */
function HomePage() {
  useDocumentTitle('Home');
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="stack">
      <section className="hero">
        <h1>Events, Forms &amp; Routing</h1>
        <p>
          React JS Assignment 3 — a small single-page app demonstrating event handlers, a controlled
          login form, and navigation with React Router.
        </p>
        <div className="hero__actions">
          {isAuthenticated ? (
            <Link to={PATHS.DASHBOARD} className="btn btn--primary btn--link">
              Go to your dashboard, {user.name} →
            </Link>
          ) : (
            <Link to={PATHS.LOGIN} className="btn btn--primary btn--link">
              Login to continue →
            </Link>
          )}
          <Link to={PATHS.EVENTS} className="btn btn--ghost btn--link">
            Try event handling
          </Link>
        </div>
      </section>

      <ul className="feature-grid">
        {FEATURES.map((f) => (
          <li key={f.title}>
            <Link to={f.to} className="feature-card">
              <h2>{f.title}</h2>
              <p>{f.text}</p>
              <span aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default HomePage;
