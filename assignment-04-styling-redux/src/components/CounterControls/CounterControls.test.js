import { act } from 'react';
import { fireEvent, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CounterControls from './CounterControls';
import renderWithStore from '../../test-utils/renderWithStore';

describe('<CounterControls />', () => {
  it('dispatches increment and decrement, updating the store', () => {
    const { store } = renderWithStore(<CounterControls />);
    userEvent.click(screen.getByRole('button', { name: 'Increment by 1' }));
    userEvent.click(screen.getByRole('button', { name: 'Increment by 1' }));
    expect(store.getState().counter.value).toBe(2);

    userEvent.click(screen.getByRole('button', { name: 'Decrement by 1' }));
    expect(store.getState().counter.value).toBe(1);
  });

  it('dispatches setStep from the slider and uses the new step', () => {
    const { store } = renderWithStore(<CounterControls />);
    // jsdom can't drag a range input, so fire the change event directly
    fireEvent.change(screen.getByRole('slider', { name: /step size/i }), { target: { value: '5' } });
    expect(store.getState().counter.step).toBe(5);

    userEvent.click(screen.getByRole('button', { name: 'Increment by 5' }));
    expect(store.getState().counter.value).toBe(5);
  });

  it('reset is disabled at 0 and resets otherwise', () => {
    const { store } = renderWithStore(<CounterControls />);
    const resetBtn = screen.getByRole('button', { name: /reset/i });
    expect(resetBtn).toBeDisabled();
    userEvent.click(screen.getByRole('button', { name: 'Increment by 1' }));
    userEvent.click(resetBtn);
    expect(store.getState().counter.value).toBe(0);
  });

  it('dispatches the async thunk and shows a loading state', async () => {
    jest.useFakeTimers();
    const { store } = renderWithStore(<CounterControls />);
    userEvent.click(screen.getByRole('button', { name: /async thunk/i }));
    expect(screen.getByRole('button', { name: /waiting/i })).toBeDisabled();

    await act(async () => {
      jest.advanceTimersByTime(800);
    });
    expect(store.getState().counter.value).toBe(1);
    expect(screen.getByRole('button', { name: /async thunk/i })).toBeEnabled();
    jest.useRealTimers();
  });
});
