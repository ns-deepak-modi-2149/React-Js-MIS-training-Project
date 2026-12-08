import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ButtonComponent, { CLICK_MESSAGE } from './ButtonComponent';

describe('<ButtonComponent />', () => {
  let logSpy;
  beforeEach(() => {
    logSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
  });
  afterEach(() => logSpy.mockRestore());

  it('logs a message to the console when clicked', () => {
    render(<ButtonComponent />);
    userEvent.click(screen.getByRole('button', { name: /click me/i }));

    expect(logSpy).toHaveBeenCalledTimes(1);
    expect(logSpy).toHaveBeenCalledWith(
      CLICK_MESSAGE,
      expect.objectContaining({ id: 1, type: 'click', target: 'button' })
    );
  });

  it('shows each click in the on-screen log, newest first, max 5', () => {
    render(<ButtonComponent />);
    const button = screen.getByRole('button', { name: /click me/i });
    for (let i = 0; i < 7; i += 1) userEvent.click(button);

    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(5);
    expect(items[0]).toHaveTextContent('#7');
    expect(logSpy).toHaveBeenCalledTimes(7);
  });

  it('accepts a custom label', () => {
    render(<ButtonComponent label="Log it" />);
    expect(screen.getByRole('button', { name: 'Log it' })).toBeInTheDocument();
  });
});
