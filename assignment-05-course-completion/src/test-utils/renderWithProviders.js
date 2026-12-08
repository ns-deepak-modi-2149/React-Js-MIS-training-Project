import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { makeStore } from '../app/store';

/**
 * Renders UI with a fresh Redux store and an in-memory router.
 * Returns the store so tests can inspect state.
 */
export default function renderWithProviders(
  ui,
  { route = '/', preloadedState, store = makeStore({ preloadedState }) } = {}
) {
  return {
    store,
    ...render(
      <Provider store={store}>
        <MemoryRouter initialEntries={[route]}>{ui}</MemoryRouter>
      </Provider>
    ),
  };
}
