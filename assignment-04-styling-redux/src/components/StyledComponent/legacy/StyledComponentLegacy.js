import { useSelector } from 'react-redux';
import { selectCount } from '../../../features/counter/counterSlice';
import './StyledComponent.css';

/**
 * StyledComponent — FIRST VERSION (Part 1, Task 2).
 *
 * Shows two styling approaches side by side:
 *  1. Inline styles — a JavaScript object passed to the `style` prop.
 *     Property names are camelCase (backgroundColor), values are strings
 *     or numbers (numbers become px for most properties).
 *  2. A regular CSS file (./StyledComponent.css) imported once.
 *     Its class names are GLOBAL: `.styled-card` would also style any other
 *     element on the page using that class — the problem CSS Modules solve.
 *
 * Kept in the project to show the "before" state of the CSS Modules conversion.
 */

// Static inline style objects defined once, outside the component,
// so they aren't re-created on every render.
const badgeStyle = {
  display: 'inline-block',
  padding: '2px 10px',
  borderRadius: 999,
  backgroundColor: '#fef3c7',
  color: '#92400e',
  fontSize: 12,
  fontWeight: 700,
  letterSpacing: '0.04em',
  textTransform: 'uppercase',
};

function StyledComponentLegacy() {
  const count = useSelector(selectCount);

  // Dynamic inline style — the value depends on state, which is where
  // inline styles are most useful.
  const valueStyle = {
    color: count > 0 ? '#15803d' : count < 0 ? '#b91c1c' : '#334155',
    transform: `scale(${1 + Math.min(Math.abs(count), 20) * 0.01})`,
    transition: 'color 0.2s, transform 0.2s',
  };

  return (
    <div className="styled-card">
      <span style={badgeStyle}>Inline styles + CSS file</span>
      <h3 className="styled-card__title">Counter from Redux</h3>
      <p className="styled-card__value" style={valueStyle} data-testid="legacy-count">
        {count}
      </p>
      <p className="styled-card__caption">
        Class name: <code>styled-card</code> (global — not scoped)
      </p>
    </div>
  );
}

export default StyledComponentLegacy;
