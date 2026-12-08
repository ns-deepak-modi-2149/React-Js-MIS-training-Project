/** Sample todos shared by tests. */
export const SAMPLE_TODOS = [
  { id: 't1', title: 'Learn Redux Toolkit', description: 'createSlice and configureStore', category: 'learning', image: '/images/learning.svg', completed: false, createdAt: '2026-12-01T09:00:00.000Z' },
  { id: 't2', title: 'Buy groceries', description: 'Milk and paneer', category: 'shopping', image: '/images/shopping.svg', completed: true, createdAt: '2026-12-02T09:00:00.000Z' },
  { id: 't3', title: 'Prepare sprint demo', description: 'Slides for Friday review', category: 'work', image: '/images/work.svg', completed: false, createdAt: '2026-12-03T09:00:00.000Z' },
];

export const loadedState = (items = SAMPLE_TODOS, overrides = {}) => ({
  todos: { items, status: 'succeeded', error: null, filter: 'all', search: '', ...overrides },
});

/** Mocks global fetch to resolve with `data` (or a failing response). */
export function mockFetch(data = SAMPLE_TODOS, { ok = true, status = 200 } = {}) {
  return jest.spyOn(global, 'fetch').mockImplementation(() =>
    Promise.resolve({ ok, status, json: () => Promise.resolve(data) })
  );
}
