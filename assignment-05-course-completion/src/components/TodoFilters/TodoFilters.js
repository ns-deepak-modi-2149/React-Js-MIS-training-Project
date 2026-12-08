import { FILTERS } from '../../features/todos/todosSlice';
import styles from './TodoFilters.module.css';

const FILTER_LABELS = { all: 'All', active: 'Active', completed: 'Completed' };

/**
 * TodoFilters — search box, status filter and "clear completed" (Part 6).
 * Presentational: current values and change callbacks come from TodoList.
 */
function TodoFilters({ search, filter, stats, visibleCount, onSearchChange, onFilterChange, onClearCompleted }) {
  const counts = { all: stats.total, active: stats.active, completed: stats.completed };

  return (
    <div className={styles.filters}>
      <div className={styles.search}>
        <label htmlFor="todo-search" className="visually-hidden">
          Search todos
        </label>
        <span className={styles.searchIcon} aria-hidden="true">
          ⌕
        </span>
        <input
          id="todo-search"
          type="search"
          className="input"
          placeholder="Search title or description…"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className={styles.tabs} role="group" aria-label="Filter todos by status">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            className={`${styles.tab} ${filter === f ? styles.active : ''}`}
            aria-pressed={filter === f}
            onClick={() => onFilterChange(f)}
          >
            {FILTER_LABELS[f]} <span className={styles.count}>{counts[f]}</span>
          </button>
        ))}
      </div>

      <div className={styles.summary}>
        <p aria-live="polite" className={styles.result}>
          Showing {visibleCount} of {stats.total}
        </p>
        <button
          type="button"
          className="btn btn--ghost btn--sm"
          onClick={onClearCompleted}
          disabled={stats.completed === 0}
        >
          Clear completed ({stats.completed})
        </button>
      </div>
    </div>
  );
}

export default TodoFilters;
