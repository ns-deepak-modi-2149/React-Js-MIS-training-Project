import { Suspense, useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { PATHS } from '../../routes/paths';
import './Layout.css';

/** NavLink passes `isActive` so the current page is highlighted. */
const navClass = ({ isActive }) => `nav__link${isActive ? ' nav__link--active' : ''}`;

/**
 * Layout — shared shell for every page (header, nav, footer).
 * <Outlet /> renders whichever child route matches the current URL, so the
 * header and nav stay mounted while only the page content changes.
 */
function Layout() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Smooth navigation: start each new page at the top.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Log out in two steps: leave the protected page first, THEN clear the user.
  // React Router v7 runs navigations inside a React transition, so clearing the
  // user first would let <ProtectedRoute> render and redirect to /login before
  // the navigation to "/" lands.
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = () => {
    setIsLoggingOut(true);
    navigate(PATHS.HOME, { replace: true });
  };

  useEffect(() => {
    if (isLoggingOut && pathname === PATHS.HOME) {
      logout();
      setIsLoggingOut(false);
    }
  }, [isLoggingOut, pathname, logout]);

  return (
    <div className="layout">
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="header">
        <div className="header__inner">
          <Link to={PATHS.HOME} className="header__brand">
            ⚛ Assignment 3
          </Link>

          <nav aria-label="Main navigation">
            <ul className="nav">
              <li>
                {/* `end` so "/" is only active on the home page, not on every page */}
                <NavLink to={PATHS.HOME} end className={navClass}>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to={PATHS.EVENTS} className={navClass}>
                  Events
                </NavLink>
              </li>
              {isAuthenticated ? (
                <>
                  <li>
                    <NavLink to={PATHS.DASHBOARD} className={navClass}>
                      Dashboard
                    </NavLink>
                  </li>
                  <li className="nav__user">
                    <span aria-label="Signed in user">{user.name}</span>
                    <button type="button" className="btn btn--ghost btn--sm" onClick={handleLogout}>
                      Log out
                    </button>
                  </li>
                </>
              ) : (
                <li>
                  <NavLink to={PATHS.LOGIN} className={navClass}>
                    Login
                  </NavLink>
                </li>
              )}
            </ul>
          </nav>
        </div>
      </header>

      <main id="main" className="page">
        {/* Shows while a lazily-loaded page (the dashboard) downloads */}
        <Suspense fallback={<p className="page__loading" role="status">Loading page…</p>}>
          <Outlet />
        </Suspense>
      </main>

      <footer className="footer">
        React JS Assignment 3 · Events, Forms &amp; React Router · <code>react-js-training</code>
      </footer>
    </div>
  );
}

export default Layout;
