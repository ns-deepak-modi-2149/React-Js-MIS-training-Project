import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Counter from './CounterClass';

describe('<Counter /> (class component)', () => {
  it('starts at 0', () => {
    render(<Counter />);
    expect(screen.getByTestId('class-count')).toHaveTextContent('0');
    expect(screen.getByText('Button clicked 0 times')).toBeInTheDocument();
  });

  it('counts every click on the button', () => {
    render(<Counter />);
    const button = screen.getByRole('button', { name: /click me/i });

    userEvent.click(button);
    expect(screen.getByText('Button clicked 1 time')).toBeInTheDocument();

    userEvent.click(button);
    userEvent.click(button);
    expect(screen.getByTestId('class-count')).toHaveTextContent('3');
  });

  it('resets back to 0', () => {
    render(<Counter />);
    const reset = screen.getByRole('button', { name: /reset/i });
    expect(reset).toBeDisabled();

    userEvent.click(screen.getByRole('button', { name: /click me/i }));
    userEvent.click(reset);
    expect(screen.getByTestId('class-count')).toHaveTextContent('0');
  });
});
