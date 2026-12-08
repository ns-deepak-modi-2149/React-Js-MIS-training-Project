import { useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { PATHS } from '../../routes/paths';
import { selectTodoStats } from '../../features/todos/todosSlice';
import styles from './Layout.module.css';

/** NavLink gives us `isActive` — used to highlight the current page (Part 3, Task 6). */
const navClass = ({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`;

/**
 * Layout — shared shell: skip link, header with navigation, <Outlet/> for the
 * current page, footer. Stays mounted while pages change.
 */
function Layout() {
  const { pathname } = useLocation();
  const stats = useSelector(selectTodoStats);

  // Start every page at the top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className={styles.layout}>
      <a href="#main" className={styles.skipLink}>
        Skip to main content
      </a>

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link to={PATHS.HOME} className={styles.brand} aria-label="TaskBoard home">
            <span className={styles.logo} aria-hidden="true">
              ✓
            </span>
            TaskBoard
          </Link>

          <nav aria-label="Main">
            <ul className={styles.nav}>
              <li>
                {/* `end` → only active on exactly "/" */}
                <NavLink to={PATHS.HOME} end className={navClass}>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to={PATHS.ABOUT} className={navClass}>
                  About
                </NavLink>
              </li>
            </ul>
          </nav>

          {stats.total > 0 && (
            <p className={styles.stats} aria-label={`${stats.active} active, ${stats.completed} completed`}>
              <span>{stats.active} active</span>
              <span aria-hidden="true">·</span>
              <span>{stats.completed} done</span>
            </p>
          )}
        </div>
      </header>

      <main id="main" className={styles.main} tabIndex={-1}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        TaskBoard · React JS course-completion project · React, Redux Toolkit, React Router &amp; CSS Modules
      </footer>
    </div>
  );
}

export default Layout;
