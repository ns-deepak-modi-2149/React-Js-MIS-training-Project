import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { makeStore } from '../app/store';

/**
 * Renders UI with a fresh Redux store (optionally preloaded),
 * returning the store so tests can inspect state or dispatch directly.
 */
export default function renderWithStore(ui, { preloadedState, store = makeStore(preloadedState) } = {}) {
  return { store, ...render(<Provider store={store}>{ui}</Provider>) };
}
