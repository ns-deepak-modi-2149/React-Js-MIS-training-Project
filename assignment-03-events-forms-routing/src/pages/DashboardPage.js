import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { PATHS } from '../routes/paths';
import useDocumentTitle from '../hooks/useDocumentTitle';
import './pages.css';

const STATS = [
  { label: 'Assignments done', value: '3 / 6' },
  { label: 'Routes configured', value: '5' },
  { label: 'Tests passing', value: '100%' },
];

/**
 * DashboardPage — route "/dashboard" (protected).
 * Loaded lazily with React.lazy, so its code is only downloaded after sign-in.
 */
function DashboardPage() {
  useDocumentTitle('Dashboard');
  const { user } = useAuth();

  return (
    <div className="stack">
      <header className="page-header">
        <h1>Welcome back, {user.name} 👋</h1>
        <p>
          Signed in as <code>{user.username}</code> · {user.role}
        </p>
      </header>

      <ul className="stats">
        {STATS.map((s) => (
          <li key={s.label} className="stat">
            <span className="stat__value">{s.value}</span>
            <span className="stat__label">{s.label}</span>
          </li>
        ))}
      </ul>

      <section className="panel">
        <h2>What you can do</h2>
        <ul>
          <li>
            <Link to={PATHS.EVENTS}>Explore event handling</Link> — ButtonComponent and more event patterns.
          </li>
          <li>
            <Link to={PATHS.HOME}>Go back home</Link> — the nav keeps your session.
          </li>
          <li>Use the browser&apos;s Back / Forward buttons — routing keeps history in sync.</li>
          <li>Log out from the header — you&apos;ll be returned home and /dashboard will be locked again.</li>
        </ul>
      </section>
    </div>
  );
}

export default DashboardPage;
