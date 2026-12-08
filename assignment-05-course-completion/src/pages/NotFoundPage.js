import { Link, useLocation } from 'react-router-dom';
import { PATHS } from '../routes/paths';
import useDocumentTitle from '../hooks/useDocumentTitle';
import styles from './pages.module.css';

/** NotFoundPage — catch-all route for unknown URLs. */
function NotFoundPage() {
  useDocumentTitle('Page not found');
  const { pathname } = useLocation();

  return (
    <div className={styles.notFound}>
      <h1>404 — Page not found</h1>
      <p>
        Nothing lives at <code>{pathname}</code>.
      </p>
      <Link to={PATHS.HOME} className="btn btn--primary">
        Go home
      </Link>
    </div>
  );
}

export default NotFoundPage;
