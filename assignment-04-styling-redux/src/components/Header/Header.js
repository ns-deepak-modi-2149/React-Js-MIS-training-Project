import { useSelector } from 'react-redux';
import { selectCount } from '../../features/counter/counterSlice';
import styles from './Header.module.css';

/**
 * Header — another component connected to the same Redux store.
 * It is nowhere near the counter in the component tree, yet it shows the same
 * value with no props passed: that is the point of a global store.
 */
function Header() {
  const count = useSelector(selectCount);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div>
          <h1 className={styles.title}>Styling &amp; Redux Toolkit</h1>
          <p className={styles.subtitle}>
            React JS Assignment 4 — inline styles, CSS files, CSS Modules, Sass &amp; Redux Toolkit
          </p>
        </div>
        <output className={styles.badge} aria-label="Counter value in header">
          <span className={styles.badgeLabel}>store.counter.value</span>
          <span className={styles.badgeValue}>{count}</span>
        </output>
      </div>
    </header>
  );
}

export default Header;
