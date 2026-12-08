import { Link, useLocation, useNavigate } from 'react-router-dom';
import LoginForm from '../components/LoginForm/LoginForm';
import { DEMO_USERS, useAuth } from '../context/AuthContext';
import { PATHS } from '../routes/paths';
import useDocumentTitle from '../hooks/useDocumentTitle';
import './pages.css';

/**
 * LoginPage — route "/login".
 *
 * On successful login it navigates programmatically with useNavigate():
 * back to the page the user originally requested (saved by ProtectedRoute
 * in location.state.from), or to the dashboard by default.
 */
function LoginPage() {
  useDocumentTitle('Login');
  const { login, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from?.pathname || PATHS.DASHBOARD;

  const handleLogin = async (values) => {
    await login(values); // throws on invalid credentials → LoginForm shows the error
    navigate(redirectTo, { replace: true });
  };

  if (isAuthenticated) {
    return (
      <div className="auth-card">
        <h1>You&apos;re signed in</h1>
        <p className="auth-card__sub">Signed in as {user.name}.</p>
        <Link to={PATHS.DASHBOARD} className="btn btn--primary btn--link">
          Continue to dashboard →
        </Link>
      </div>
    );
  }

  return (
    <div className="auth-card">
      <h1>Sign in</h1>
      <p className="auth-card__sub">
        {location.state?.from
          ? 'Please sign in to view that page.'
          : 'Sign in to access your dashboard.'}
      </p>

      <LoginForm onSubmit={handleLogin} />

      <div className="auth-card__hint">
        <strong>Demo accounts</strong>
        <ul>
          {Object.entries(DEMO_USERS).map(([username, u]) => (
            <li key={username}>
              <code>{username}</code> / <code>{u.password}</code>
            </li>
          ))}
        </ul>
      </div>

      <p className="auth-card__footer">
        <Link to={PATHS.DASHBOARD}>Go to dashboard →</Link>
        <span> (requires sign-in)</span>
        <br />
        <Link to={PATHS.HOME}>← Back to home</Link>
      </p>
    </div>
  );
}

export default LoginPage;
