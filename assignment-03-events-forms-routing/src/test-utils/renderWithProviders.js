import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../context/AuthContext';

/**
 * Renders UI inside an in-memory router and the auth provider (no artificial
 * latency), so routing and auth can be tested without a browser.
 */
export default function renderWithProviders(ui, { route = '/', state } = {}) {
  return render(
    <MemoryRouter initialEntries={[{ pathname: route, state }]}>
      <AuthProvider latency={0}>{ui}</AuthProvider>
    </MemoryRouter>
  );
}
