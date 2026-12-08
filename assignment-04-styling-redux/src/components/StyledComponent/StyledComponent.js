import { useSelector } from 'react-redux';
import { selectCount, selectLastAction } from '../../features/counter/counterSlice';
import styles from './StyledComponent.module.css';

const MAX_PROGRESS = 20;

/**
 * Returns the CSS Module class for the counter's sign.
 * Exported for unit testing.
 */
export function toneClass(count) {
  if (count > 0) return styles.positive;
  if (count < 0) return styles.negative;
  return styles.neutral;
}

/**
 * StyledComponent — CSS MODULES VERSION (Part 1, Task 3) connected to Redux (Part 3, Task 7).
 *
 * `import styles from './StyledComponent.module.css'` returns an object that
 * maps each class written in the file to a unique, generated class name, e.g.
 *   styles.card  →  "StyledComponent_card__a1B2c"
 * so these styles can never leak into, or be overridden by, another component.
 *
 * Inline styles are still used for the one truly dynamic value (progress
 * width) — via a CSS custom property, so the actual styling stays in CSS.
 */
function StyledComponent() {
  const count = useSelector(selectCount);
  const lastAction = useSelector(selectLastAction);

  const progress = Math.min(Math.abs(count), MAX_PROGRESS) / MAX_PROGRESS;

  return (
    <div className={`${styles.card} ${toneClass(count)}`} data-testid="styled-component">
      <span className={styles.badge}>CSS Modules</span>
      <h3 className={styles.title}>Counter from Redux</h3>

      <p className={styles.value} aria-live="polite" data-testid="count">
        {count}
      </p>

      <div
        className={styles.meter}
        role="meter"
        aria-label="Distance from zero"
        aria-valuemin={0}
        aria-valuemax={MAX_PROGRESS}
        aria-valuenow={Math.min(Math.abs(count), MAX_PROGRESS)}
      >
        {/* Inline style sets a CSS variable; the CSS Module decides how to use it */}
        <span className={styles.meterFill} style={{ '--progress': progress }} />
      </div>

      <p className={styles.caption}>
        {lastAction ? (
          <>
            Last action: <strong>{lastAction}</strong>
          </>
        ) : (
          'No actions dispatched yet'
        )}
      </p>
      <p className={styles.caption}>
        Generated class: <code className={styles.code}>{styles.card}</code>
      </p>
    </div>
  );
}

export default StyledComponent;
