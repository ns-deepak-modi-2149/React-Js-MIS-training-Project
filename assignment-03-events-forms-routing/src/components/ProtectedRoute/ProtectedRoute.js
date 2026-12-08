import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { PATHS } from '../../routes/paths';

/**
 * ProtectedRoute — guards child routes behind authentication.
 *
 * If the user is not signed in, they are redirected to /login. The page they
 * tried to open is saved in `state.from`, so after a successful login they are
 * sent back there instead of always landing on the default page.
 * `replace` stops the guarded URL from being added to browser history, so the
 * Back button doesn't bounce the user between /dashboard and /login.
 */
function ProtectedRoute() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to={PATHS.LOGIN} replace state={{ from: location }} />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
