import { screen } from '@testing-library/react';
import StyledComponent, { toneClass } from './StyledComponent';
import StyledComponentLegacy from './legacy/StyledComponentLegacy';
import renderWithStore from '../../test-utils/renderWithStore';
import { increment } from '../../features/counter/counterSlice';
import { act } from 'react';

// Note: in Jest, CRA maps CSS Module imports to identity-obj-proxy, so
// styles.card === 'card'. In the real build they are unique hashed names.

describe('<StyledComponent /> (CSS Modules)', () => {
  it('displays the counter value from the store', () => {
    renderWithStore(<StyledComponent />, { preloadedState: { counter: { value: 7, step: 1, status: 'idle', lastAction: '+1' } } });
    expect(screen.getByTestId('count')).toHaveTextContent('7');
    expect(screen.getByText('+1')).toBeInTheDocument();
  });

  it('applies module classes based on the value', () => {
    expect(toneClass(3)).toBe('positive');
    expect(toneClass(-3)).toBe('negative');
    expect(toneClass(0)).toBe('neutral');
  });

  it('re-renders when the store changes', () => {
    const { store } = renderWithStore(<StyledComponent />);
    expect(screen.getByTestId('styled-component')).toHaveClass('card', 'neutral');

    act(() => {
      store.dispatch(increment());
    });
    expect(screen.getByTestId('count')).toHaveTextContent('1');
    expect(screen.getByTestId('styled-component')).toHaveClass('positive');
    expect(screen.getByRole('meter')).toHaveAttribute('aria-valuenow', '1');
  });
});

describe('<StyledComponentLegacy /> (inline styles + CSS file)', () => {
  it('uses global class names and dynamic inline styles', () => {
    renderWithStore(<StyledComponentLegacy />, { preloadedState: { counter: { value: -2, step: 1, status: 'idle', lastAction: null } } });
    const value = screen.getByTestId('legacy-count');
    expect(value).toHaveTextContent('-2');
    expect(value).toHaveClass('styled-card__value');
    expect(value).toHaveStyle({ color: '#b91c1c' });
    expect(screen.getByText(/inline styles \+ css file/i)).toHaveStyle({ textTransform: 'uppercase' });
  });
});
