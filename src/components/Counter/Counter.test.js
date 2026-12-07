import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Counter from './Counter';

const count = () => screen.getByTestId('hooks-count');
const btn = (name) => screen.getByRole('button', { name });

describe('<Counter /> (functional component with useState)', () => {
  it('increments the count on click', () => {
    render(<Counter />);
    userEvent.click(btn('Increment'));
    userEvent.click(btn('Increment'));
    expect(count()).toHaveTextContent('2');
  });

  it('decrements, and disables decrement at the minimum', () => {
    render(<Counter initialValue={1} min={0} />);
    userEvent.click(btn('Decrement'));
    expect(count()).toHaveTextContent('0');
    expect(btn('Decrement')).toBeDisabled();
  });

  it('never goes above max', () => {
    render(<Counter max={2} />);
    userEvent.click(btn('Increment'));
    userEvent.click(btn('Increment'));
    expect(count()).toHaveTextContent('2');
    expect(btn('Increment')).toBeDisabled();
  });

  it('respects a custom step and resets to the initial value', () => {
    render(<Counter initialValue={5} step={5} max={50} />);
    userEvent.click(btn('Increment'));
    expect(count()).toHaveTextContent('10');
    userEvent.click(btn(/reset/i));
    expect(count()).toHaveTextContent('5');
  });
});
