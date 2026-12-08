import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import TodoForm from '../TodoForm/TodoForm';
import TodoFilters from '../TodoFilters/TodoFilters';
import CardContainer from '../CardContainer/CardContainer';
import useEnsureTodosLoaded from '../../hooks/useEnsureTodosLoaded';
import {
  completedCleared,
  fetchTodos,
  filterChanged,
  searchChanged,
  selectAllTodos,
  selectFilter,
  selectSearch,
  selectTodoStats,
  selectTodosError,
  selectVisibleTodos,
  todoAdded,
  todoDeleted,
  todoUpdated,
  todosReset,
} from '../../features/todos/todosSlice';
import styles from './TodoList.module.css';

/**
 * TodoList — the parent that manages the list of todos (Parts 2 & 4).
 *
 * State lift-up (Task 4): the todos live HERE (via the Redux store), not in
 * TodoForm or CardContainer. TodoList passes them DOWN as props:
 *   - to TodoForm      → `todos` (duplicate-title check) + `onSubmit`
 *   - to CardContainer → `todos` (filtered) + `onToggle` / `onDelete`
 * Children report user actions UP through those callbacks.
 *
 * Redux connection (Task 8): reads with useSelector and dispatches
 * add / update / delete actions with useDispatch.
 */
function TodoList() {
  const dispatch = useDispatch();
  const status = useEnsureTodosLoaded();

  const allTodos = useSelector(selectAllTodos);
  const visibleTodos = useSelector(selectVisibleTodos);
  const stats = useSelector(selectTodoStats);
  const filter = useSelector(selectFilter);
  const search = useSelector(selectSearch);
  const error = useSelector(selectTodosError);

  // ADD
  const handleAdd = useCallback((values) => dispatch(todoAdded(values)), [dispatch]);

  // UPDATE — toggle completed
  const handleToggle = useCallback(
    (todo) => dispatch(todoUpdated({ id: todo.id, changes: { completed: !todo.completed } })),
    [dispatch]
  );

  // DELETE
  const handleDelete = useCallback((todo) => dispatch(todoDeleted(todo.id)), [dispatch]);

  const handleRetry = () => dispatch(fetchTodos());
  const handleResetSampleData = () => dispatch(todosReset());

  const isFiltering = filter !== 'all' || search.trim() !== '';

  return (
    <div className={styles.list}>
      <section className={styles.panel} aria-labelledby="add-todo-heading">
        <h2 id="add-todo-heading" className={styles.heading}>
          Add a todo
        </h2>
        <TodoForm todos={allTodos} onSubmit={handleAdd} />
      </section>

      <section aria-labelledby="todos-heading" className={styles.results}>
        <div className={styles.resultsHeader}>
          <h2 id="todos-heading" className={styles.heading}>
            Your todos
          </h2>
          {status === 'succeeded' && (
            <button type="button" className="btn btn--link" onClick={handleResetSampleData}>
              Reset to sample data
            </button>
          )}
        </div>

        {status === 'succeeded' && (
          <TodoFilters
            search={search}
            filter={filter}
            stats={stats}
            visibleCount={visibleTodos.length}
            onSearchChange={(value) => dispatch(searchChanged(value))}
            onFilterChange={(value) => dispatch(filterChanged(value))}
            onClearCompleted={() => dispatch(completedCleared())}
          />
        )}

        <CardContainer
          todos={visibleTodos}
          status={status}
          error={error}
          onRetry={handleRetry}
          onToggle={handleToggle}
          onDelete={handleDelete}
          emptyMessage={
            isFiltering ? 'No todos match your search or filter.' : 'No todos yet — add your first one above.'
          }
        />
      </section>
    </div>
  );
}

export default TodoList;
