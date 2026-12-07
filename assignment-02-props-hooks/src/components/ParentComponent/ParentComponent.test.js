import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ParentComponent from './ParentComponent';

describe('<ParentComponent />', () => {
  it('passes "Hello from Parent!" to ChildComponent', () => {
    render(<ParentComponent />);
    expect(screen.getByTestId('child-message')).toHaveTextContent('Hello from Parent!');
  });

  it('re-renders the child when the parent state changes, and resets', () => {
    render(<ParentComponent />);
    const input = screen.getByLabelText('message');
    userEvent.clear(input);
    userEvent.type(input, 'Updated by parent');
    expect(screen.getByTestId('child-message')).toHaveTextContent('Updated by parent');

    userEvent.click(screen.getByRole('button', { name: /reset/i }));
    expect(screen.getByTestId('child-message')).toHaveTextContent('Hello from Parent!');
  });
});
