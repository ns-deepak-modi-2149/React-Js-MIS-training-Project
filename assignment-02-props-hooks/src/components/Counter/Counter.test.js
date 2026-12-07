import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Counter from './Counter';

const count = () => screen.getByTestId('count');

describe('<Counter />', () => {
  it('starts at 0 and increments / decrements', () => {
    render(<Counter />);
    expect(count()).toHaveTextContent('0');
    userEvent.click(screen.getByRole('button', { name: 'Increment' }));
    userEvent.click(screen.getByRole('button', { name: 'Increment' }));
    expect(count()).toHaveTextContent('2');
    userEvent.click(screen.getByRole('button', { name: 'Decrement' }));
    expect(count()).toHaveTextContent('1');
  });

  it('allows negative values by default', () => {
    render(<Counter />);
    userEvent.click(screen.getByRole('button', { name: 'Decrement' }));
    expect(count()).toHaveTextContent('-1');
  });

  it('respects min, step and reset', () => {
    render(<Counter initialValue={10} step={5} min={5} />);
    userEvent.click(screen.getByRole('button', { name: 'Decrement' }));
    expect(count()).toHaveTextContent('5');
    expect(screen.getByRole('button', { name: 'Decrement' })).toBeDisabled();
    userEvent.click(screen.getByRole('button', { name: /reset/i }));
    expect(count()).toHaveTextContent('10');
  });
});
