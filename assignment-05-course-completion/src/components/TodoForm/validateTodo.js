export const TITLE_MIN = 3;
export const TITLE_MAX = 80;
export const DESCRIPTION_MAX = 240;

/**
 * Validates todo form values. `existingTodos` is used to block duplicate
 * titles; `editingId` excludes the todo currently being edited.
 * Returns { field: message } for each invalid field ({} when valid).
 */
export default function validateTodo(values, existingTodos = [], editingId = null) {
  const errors = {};
  const title = values.title.trim();

  if (!title) {
    errors.title = 'Title is required.';
  } else if (title.length < TITLE_MIN) {
    errors.title = `Title must be at least ${TITLE_MIN} characters.`;
  } else if (title.length > TITLE_MAX) {
    errors.title = `Title must be at most ${TITLE_MAX} characters.`;
  } else if (
    existingTodos.some((t) => t.id !== editingId && t.title.trim().toLowerCase() === title.toLowerCase())
  ) {
    errors.title = 'A todo with this title already exists.';
  }

  if (values.description.trim().length > DESCRIPTION_MAX) {
    errors.description = `Description must be at most ${DESCRIPTION_MAX} characters.`;
  }

  return errors;
}
