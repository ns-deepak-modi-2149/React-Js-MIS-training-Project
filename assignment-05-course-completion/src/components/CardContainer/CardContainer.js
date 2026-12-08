import { Link } from 'react-router-dom';
import Card from '../Card/Card';
import { categoryLabel } from '../../features/todos/categories';
import { todoPath } from '../../routes/paths';
import styles from './CardContainer.module.css';

const SKELETON_COUNT = 3;

/**
 * CardContainer — higher-level component that renders many Cards (Part 1, Task 2).
 *
 * It receives the todos (originally fetched from the mock API and stored in
 * Redux) as props from TodoList and maps each one to a <Card>. It also owns
 * the list-level UI states: loading skeletons, error with retry, and empty.
 *
 * It stays presentational: user actions are reported up through callback
 * props (onToggle, onDelete) — TodoList decides what they do.
 */
function CardContainer({
  todos,
  status = 'succeeded',
  error,
  onRetry,
  onToggle,
  onDelete,
  emptyMessage = 'No todos yet — add your first one above.',
}) {
  if (status === 'loading' || status === 'idle') {
    return (
      <ul className={styles.grid} aria-busy="true" aria-label="Loading todos">
        {Array.from({ length: SKELETON_COUNT }, (_, i) => (
          <li key={i} className={styles.skeleton} />
        ))}
      </ul>
    );
  }

  if (status === 'failed') {
    return (
      <div className={styles.error} role="alert">
        <p>{error || 'Could not load todos.'}</p>
        {onRetry && (
          <button type="button" className="btn btn--primary" onClick={onRetry}>
            Try again
          </button>
        )}
      </div>
    );
  }

  if (todos.length === 0) {
    return <p className={styles.empty}>{emptyMessage}</p>;
  }

  return (
    <ul className={styles.grid} aria-label="Todos">
      {todos.map((todo) => (
        <li key={todo.id}>
          <Card
            image={todo.image}
            title={<Link to={todoPath(todo.id)}>{todo.title}</Link>}
            description={todo.description}
            badge={categoryLabel(todo.category)}
            muted={todo.completed}
          >
            <label className={styles.check}>
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => onToggle(todo)}
                aria-label={`Mark "${todo.title}" as ${todo.completed ? 'not completed' : 'completed'}`}
              />
              <span aria-hidden="true">{todo.completed ? 'Completed' : 'Mark done'}</span>
            </label>
            <span className={styles.spacer} />
            <Link
              to={todoPath(todo.id)}
              className="btn btn--ghost btn--sm"
              aria-label={`View details of "${todo.title}"`}
            >
              View
            </Link>
            <button
              type="button"
              className="btn btn--danger btn--sm"
              onClick={() => onDelete(todo)}
              aria-label={`Delete "${todo.title}"`}
            >
              Delete
            </button>
          </Card>
        </li>
      ))}
    </ul>
  );
}

export default CardContainer;
