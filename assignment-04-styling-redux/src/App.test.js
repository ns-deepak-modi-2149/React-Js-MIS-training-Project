import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import renderWithStore from './test-utils/renderWithStore';

describe('<App /> — components share one Redux store', () => {
  it('keeps every connected component in sync', () => {
    renderWithStore(<App />);
    userEvent.click(screen.getByRole('button', { name: 'Increment by 1' }));
    userEvent.click(screen.getByRole('button', { name: 'Increment by 1' }));
    userEvent.click(screen.getByRole('button', { name: 'Increment by 1' }));
    userEvent.click(screen.getByRole('button', { name: 'Decrement by 1' }));

    const headerBadge = screen.getByLabelText(/counter value in header/i);
    expect(within(headerBadge).getByText('2')).toBeInTheDocument();
    expect(screen.getByTestId('count')).toHaveTextContent('2');
    expect(screen.getByTestId('legacy-count')).toHaveTextContent('2');
    expect(screen.getByTestId('state-json')).toHaveTextContent('"value": 2');
  });

  it('renders all sections', () => {
    renderWithStore(<App />);
    expect(screen.getByRole('heading', { level: 1, name: /styling & redux toolkit/i })).toBeInTheDocument();
    [/before and after css modules/i, /dispatch actions/i, /redux state/i].forEach((name) =>
      expect(screen.getByRole('heading', { name })).toBeInTheDocument()
    );
  });
});
