import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import EventsPage from './pages/EventsPage';
import NotFoundPage from './pages/NotFoundPage';
import { PATHS } from './routes/paths';

// Code-splitting: the dashboard bundle is only downloaded when first visited.
const DashboardPage = lazy(() => import('./pages/DashboardPage'));

/**
 * App — route configuration (Part 3, Task 6).
 *
 *   /            → HomePage
 *   /login       → LoginPage (LoginForm)
 *   /dashboard   → DashboardPage, protected: redirects to /login when signed out
 *   /events      → EventsPage (ButtonComponent, Part 1)
 *   *            → NotFoundPage
 *
 * All routes are nested in <Layout>, which renders the shared header/nav and
 * an <Outlet /> where the matched page appears.
 * The router itself (<BrowserRouter>) is set up in index.js, so tests can wrap
 * <App /> in a <MemoryRouter> instead.
 */
function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path={PATHS.LOGIN} element={<LoginPage />} />
        <Route path={PATHS.EVENTS} element={<EventsPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path={PATHS.DASHBOARD} element={<DashboardPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
