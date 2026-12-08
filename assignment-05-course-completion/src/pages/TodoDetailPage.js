import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import TodoForm from '../components/TodoForm/TodoForm';
import useEnsureTodosLoaded from '../hooks/useEnsureTodosLoaded';
import useDocumentTitle from '../hooks/useDocumentTitle';
import { categoryLabel } from '../features/todos/categories';
import { selectAllTodos, selectTodoById, todoDeleted, todoUpdated } from '../features/todos/todosSlice';
import { PATHS } from '../routes/paths';
import assetUrl from '../utils/assetUrl';
import styles from './pages.module.css';

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

/**
 * TodoDetailPage — dynamic route "/todos/:todoId" (Part 3, Task 5).
 * useParams() reads the id from the URL; the todo is looked up in Redux.
 * Supports toggle, edit (reusing TodoForm) and delete.
 */
function TodoDetailPage() {
  const { todoId } = useParams();
  const status = useEnsureTodosLoaded();
  const todo = useSelector((state) => selectTodoById(state, todoId));
  const allTodos = useSelector(selectAllTodos);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);

  useDocumentTitle(todo ? todo.title : 'Todo');

  if (status === 'idle' || status === 'loading') {
    return (
      <p role="status" className={styles.muted}>
        Loading todo…
      </p>
    );
  }

  if (!todo) {
    return (
      <div className={styles.notFound}>
        <h1>Todo not found</h1>
        <p>
          There is no todo with id <code>{todoId}</code>. It may have been deleted.
        </p>
        <Link to={PATHS.HOME} className="btn btn--primary">
          ← Back to all todos
        </Link>
      </div>
    );
  }

  const handleToggle = () =>
    dispatch(todoUpdated({ id: todo.id, changes: { completed: !todo.completed } }));

  const handleSave = (values) => {
    dispatch(todoUpdated({ id: todo.id, changes: values }));
    setIsEditing(false);
  };

  const handleDelete = () => {
    dispatch(todoDeleted(todo.id));
    navigate(PATHS.HOME, { replace: true }); // replace: Back shouldn't return to a deleted todo
  };

  return (
    <article className={styles.detail}>
      <Link to={PATHS.HOME} className={styles.back}>
        ← All todos
      </Link>

      <div className={styles.detailGrid}>
        <img
          className={`${styles.detailImage} ${todo.completed ? styles.detailImageDone : ''}`}
          src={assetUrl(todo.image)}
          alt=""
          width="400"
          height="225"
        />

        <div className={styles.detailBody}>
          <p className={styles.detailMeta}>
            <span className={styles.pill}>{categoryLabel(todo.category)}</span>
            <span className={todo.completed ? styles.statusDone : styles.statusActive}>
              {todo.completed ? '✓ Completed' : '● Active'}
            </span>
          </p>

          {isEditing ? (
            <>
              <h1 className="visually-hidden">Edit {todo.title}</h1>
              <TodoForm
                todos={allTodos}
                editingId={todo.id}
                initialValues={{ title: todo.title, description: todo.description, category: todo.category }}
                submitLabel="Save changes"
                onSubmit={handleSave}
                onCancel={() => setIsEditing(false)}
              />
            </>
          ) : (
            <>
              <h1 className={styles.detailTitle}>{todo.title}</h1>
              <p className={styles.detailDescription}>{todo.description || 'No description.'}</p>
              <p className={styles.muted}>
                Created {formatDate(todo.createdAt)}
                {todo.updatedAt && ` · Updated ${formatDate(todo.updatedAt)}`}
              </p>

              <div className={styles.detailActions}>
                <button type="button" className="btn btn--primary" onClick={handleToggle}>
                  {todo.completed ? 'Mark as not completed' : 'Mark as completed'}
                </button>
                <button type="button" className="btn btn--ghost" onClick={() => setIsEditing(true)}>
                  Edit
                </button>
                <button type="button" className="btn btn--danger" onClick={handleDelete}>
                  Delete
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </article>
  );
}

export default TodoDetailPage;
