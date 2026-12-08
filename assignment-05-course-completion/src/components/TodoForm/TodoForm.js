import { useId, useRef, useState } from 'react';
import { CATEGORIES, DEFAULT_CATEGORY } from '../../features/todos/categories';
import validateTodo, { DESCRIPTION_MAX } from './validateTodo';
import styles from './TodoForm.module.css';

const EMPTY_VALUES = { title: '', description: '', category: DEFAULT_CATEGORY };

/**
 * TodoForm — stateful, controlled form (Part 2, Task 3).
 *
 * The form's OWN state (what is being typed, touched fields, feedback) is local
 * and managed with useState — it doesn't belong in Redux because no other
 * component needs it.
 *
 * The LIST of todos is NOT owned here: it is lifted up to TodoList (Task 4).
 * TodoList passes `todos` down (used to block duplicate titles) and an
 * `onSubmit` callback; the form calls it with the values and TodoList decides
 * what to do (dispatch an add or update action).
 *
 * Reused for both creating and editing a todo.
 *
 * @param {object}   props
 * @param {Array}    props.todos               existing todos (lifted state from TodoList)
 * @param {Function} props.onSubmit            called with { title, description, category }
 * @param {object}   [props.initialValues]     pre-filled values (edit mode)
 * @param {string}   [props.editingId]         id of the todo being edited
 * @param {string}   [props.submitLabel='Add todo']
 * @param {Function} [props.onCancel]          shows a Cancel button when provided
 */
function TodoForm({
  todos = [],
  onSubmit,
  initialValues = EMPTY_VALUES,
  editingId = null,
  submitLabel = 'Add todo',
  onCancel,
}) {
  const [values, setValues] = useState({ ...EMPTY_VALUES, ...initialValues });
  const [touched, setTouched] = useState({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [message, setMessage] = useState('');
  const titleRef = useRef(null);
  const id = useId(); // unique ids so several forms can exist on a page

  const errors = validateTodo(values, todos, editingId);
  // Show a field's error after a submit attempt, or once the user has typed
  // something and left the field — never just for tabbing past an empty field.
  const showError = (field) => (submitAttempted || touched[field]) && errors[field];
  const isEdit = Boolean(editingId);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (message) setMessage('');
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    if (value.trim() !== '') setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitAttempted(true);

    if (Object.keys(errors).length > 0) {
      titleRef.current?.focus();
      return;
    }

    onSubmit({
      title: values.title.trim(),
      description: values.description.trim(),
      category: values.category,
    });

    if (!isEdit) {
      // Ready for the next todo
      setMessage(`Added “${values.title.trim()}”.`);
      setValues(EMPTY_VALUES);
      setTouched({});
      setSubmitAttempted(false);
      titleRef.current?.focus();
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate aria-label={isEdit ? 'Edit todo' : 'Add a todo'}>
      <div className={styles.row}>
        <div className={`${styles.field} ${styles.grow}`}>
          <label htmlFor={`${id}-title`}>Title</label>
          <input
            ref={titleRef}
            id={`${id}-title`}
            name="title"
            className="input"
            value={values.title}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="What needs to be done?"
            aria-invalid={Boolean(showError('title'))}
            aria-describedby={showError('title') ? `${id}-title-error` : undefined}
            autoComplete="off"
          />
          {showError('title') && (
            <p id={`${id}-title-error`} className={styles.error}>
              {errors.title}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor={`${id}-category`}>Category</label>
          <select
            id={`${id}-category`}
            name="category"
            className="input"
            value={values.category}
            onChange={handleChange}
          >
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor={`${id}-description`}>
          Description <span className={styles.optional}>(optional)</span>
        </label>
        <textarea
          id={`${id}-description`}
          name="description"
          className="input"
          rows={3}
          value={values.description}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Add some details…"
          aria-invalid={Boolean(showError('description'))}
          aria-describedby={`${id}-description-count${showError('description') ? ` ${id}-description-error` : ''}`}
        />
        <div className={styles.meta}>
          {showError('description') ? (
            <p id={`${id}-description-error`} className={styles.error}>
              {errors.description}
            </p>
          ) : (
            <span />
          )}
          <span
            id={`${id}-description-count`}
            className={values.description.length > DESCRIPTION_MAX ? styles.countOver : styles.count}
          >
            {values.description.length}/{DESCRIPTION_MAX}
          </span>
        </div>
      </div>

      <div className={styles.actions}>
        <p className={styles.success} role="status">
          {message}
        </p>
        {onCancel && (
          <button type="button" className="btn btn--ghost" onClick={onCancel}>
            Cancel
          </button>
        )}
        <button type="submit" className="btn btn--primary">
          {submitLabel}
        </button>
      </div>
    </form>
  );
}

export default TodoForm;
