import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import EventPlayground from './EventPlayground';

const log = () => within(screen.getByRole('list', { name: /event log/i }));

describe('<EventPlayground />', () => {
  it('passes arguments to handlers', () => {
    render(<EventPlayground />);
    userEvent.click(screen.getByRole('button', { name: 'Greet Priya' }));
    expect(log().getByText(/Hello, Priya!/)).toBeInTheDocument();
  });

  it('prevents the default link navigation', () => {
    render(<EventPlayground />);
    userEvent.click(screen.getByRole('link'));
    expect(log().getByText(/preventDefault/)).toBeInTheDocument();
  });

  it('stops bubbling when enabled, and bubbles when disabled', () => {
    render(<EventPlayground />);
    const child = screen.getByRole('button', { name: 'Child button' });

    userEvent.click(child);
    expect(log().queryByText(/Parent <div>/)).not.toBeInTheDocument();

    userEvent.click(screen.getByRole('checkbox', { name: /stopPropagation/ }));
    userEvent.click(child);
    expect(log().getByText(/Parent <div>/)).toBeInTheDocument();
  });

  it('handles keyboard events', () => {
    render(<EventPlayground />);
    userEvent.type(screen.getByLabelText(/keyboard event input/i), 'hi{enter}');
    expect(log().getByText('Enter pressed with value "hi"')).toBeInTheDocument();
  });
});
