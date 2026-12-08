import { Link, useLocation } from 'react-router-dom';
import { PATHS } from '../routes/paths';
import useDocumentTitle from '../hooks/useDocumentTitle';
import './pages.css';

/** NotFoundPage — catch-all "*" route for unknown URLs. */
function NotFoundPage() {
  useDocumentTitle('Page not found');
  const { pathname } = useLocation();

  return (
    <div className="auth-card">
      <h1>404 — Page not found</h1>
      <p className="auth-card__sub">
        There&apos;s no page at <code>{pathname}</code>.
      </p>
      <Link to={PATHS.HOME} className="btn btn--primary btn--link">
        Back to home
      </Link>
    </div>
  );
}

export default NotFoundPage;
