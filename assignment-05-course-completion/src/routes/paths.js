/** Route path constants — one place to change a URL. */
export const PATHS = Object.freeze({
  HOME: '/',
  ABOUT: '/about',
  TODO: '/todos/:todoId',
});

/** Builds the URL for one todo's detail page, e.g. todoPath('t1') → '/todos/t1'. */
export const todoPath = (id) => `/todos/${encodeURIComponent(id)}`;
