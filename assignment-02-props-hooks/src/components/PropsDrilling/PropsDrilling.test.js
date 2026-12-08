import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PropsDrilling from './PropsDrilling';
import { useUser } from '../../context/UserContext';

describe('<PropsDrilling />', () => {
  it('shows the same user in both the drilled and the context tree', () => {
    render(<PropsDrilling />);
    expect(within(screen.getByTestId('drilling-panel')).getByText('Deepak')).toBeInTheDocument();
    expect(within(screen.getByTestId('context-panel')).getByText('Deepak')).toBeInTheDocument();
  });

  it('updates both trees when the user changes', () => {
    render(<PropsDrilling />);
    userEvent.click(screen.getByRole('button', { name: 'Priya' }));
    expect(within(screen.getByTestId('drilling-panel')).getByText('Priya')).toBeInTheDocument();
    expect(within(screen.getByTestId('context-panel')).getByText('Priya')).toBeInTheDocument();
  });
});

describe('useUser', () => {
  it('throws a helpful error outside a provider', () => {
    const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
    function Orphan() {
      useUser();
      return null;
    }
    expect(() => render(<Orphan />)).toThrow('useUser must be used inside a <UserProvider>.');
    spy.mockRestore();
  });
});
