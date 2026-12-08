import { useSelector } from 'react-redux';
import styles from './StateInspector.module.css';

/**
 * StateInspector — shows the raw Redux state, so you can watch reducers
 * update it as actions are dispatched (a mini Redux DevTools).
 */
function StateInspector() {
  const counterState = useSelector((state) => state.counter);

  return (
    <pre className={styles.inspector} aria-label="Redux state" data-testid="state-json">
      {JSON.stringify({ counter: counterState }, null, 2)}
    </pre>
  );
}

export default StateInspector;
