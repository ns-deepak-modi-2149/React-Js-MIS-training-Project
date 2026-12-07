import { render, screen } from '@testing-library/react';
import Greeting, { getSalutation } from './Greeting';

describe('getSalutation', () => {
  it.each([
    [0, 'Good morning'],
    [11, 'Good morning'],
    [12, 'Good afternoon'],
    [16, 'Good afternoon'],
    [17, 'Good evening'],
    [23, 'Good evening'],
  ])('hour %i → %s', (hour, expected) => {
    expect(getSalutation(hour)).toBe(expected);
  });
});

describe('<Greeting />', () => {
  const morning = new Date(2026, 0, 1, 9, 0);

  it('greets the user by name', () => {
    render(<Greeting name="Harman" date={morning} />);
    expect(screen.getByRole('heading')).toHaveTextContent('Good morning, Harman!');
  });

  it('falls back to "Guest" when no name or a blank name is given', () => {
    const { rerender } = render(<Greeting date={morning} />);
    expect(screen.getByRole('heading')).toHaveTextContent('Guest');

    rerender(<Greeting name="   " date={morning} />);
    expect(screen.getByRole('heading')).toHaveTextContent('Guest');
  });
});
