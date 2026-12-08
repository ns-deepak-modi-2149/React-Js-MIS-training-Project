import reducer, {
  completedCleared,
  fetchTodos,
  filterChanged,
  initialState,
  searchChanged,
  selectTodoById,
  selectTodoStats,
  selectVisibleTodos,
  todoAdded,
  todoDeleted,
  todoUpdated,
  todosReset,
} from './todosSlice';
import { makeStore } from '../../app/store';
import { SAMPLE_TODOS, loadedState, mockFetch } from '../../test-utils/fixtures';

const loaded = loadedState().todos;

describe('todos reducers', () => {
  it('has the expected initial state', () => {
    expect(reducer(undefined, { type: '@@INIT' })).toEqual(initialState);
  });

  it('todoAdded prepares a full todo and puts it first', () => {
    const state = reducer(loaded, todoAdded({ title: '  New task ', description: ' details ', category: 'health' }));
    expect(state.items).toHaveLength(4);
    expect(state.items[0]).toMatchObject({
      title: 'New task',
      description: 'details',
      category: 'health',
      image: '/images/health.svg',
      completed: false,
    });
    expect(state.items[0].id).toEqual(expect.any(String));
    expect(Date.parse(state.items[0].createdAt)).not.toBeNaN();
  });

  it('todoUpdated changes fields, re-derives the image and stamps updatedAt', () => {
    const state = reducer(loaded, todoUpdated({ id: 't1', changes: { title: ' Renamed ', category: 'work', completed: true } }));
    expect(state.items[0]).toMatchObject({ title: 'Renamed', category: 'work', image: '/images/work.svg', completed: true });
    expect(state.items[0].updatedAt).toBeDefined();
  });

  it('todoUpdated ignores unknown ids', () => {
    expect(reducer(loaded, todoUpdated({ id: 'nope', changes: { title: 'x' } }))).toEqual(loaded);
  });

  it('todoDeleted removes a todo', () => {
    expect(reducer(loaded, todoDeleted('t2')).items.map((t) => t.id)).toEqual(['t1', 't3']);
  });

  it('completedCleared removes completed todos only', () => {
    expect(reducer(loaded, completedCleared()).items.every((t) => !t.completed)).toBe(true);
  });

  it('filterChanged accepts only known filters', () => {
    expect(reducer(loaded, filterChanged('active')).filter).toBe('active');
    expect(reducer(loaded, filterChanged('bogus')).filter).toBe('all');
  });

  it('todosReset returns to the initial state', () => {
    expect(reducer(loaded, todosReset())).toEqual(initialState);
  });
});

describe('selectors', () => {
  const root = (overrides) => loadedState(SAMPLE_TODOS, overrides);

  it('filter by status', () => {
    expect(selectVisibleTodos(root({ filter: 'active' })).map((t) => t.id)).toEqual(['t1', 't3']);
    expect(selectVisibleTodos(root({ filter: 'completed' })).map((t) => t.id)).toEqual(['t2']);
  });

  it('search title and description, case-insensitively', () => {
    expect(selectVisibleTodos(root({ search: 'REDUX' })).map((t) => t.id)).toEqual(['t1']);
    expect(selectVisibleTodos(root({ search: 'paneer' })).map((t) => t.id)).toEqual(['t2']);
  });

  it('combine search and filter', () => {
    expect(selectVisibleTodos(root({ search: 'p', filter: 'active' })).map((t) => t.id)).toEqual(['t3']);
  });

  it('are memoised', () => {
    const state = root();
    expect(selectVisibleTodos(state)).toBe(selectVisibleTodos(state));
  });

  it('compute stats and find by id', () => {
    expect(selectTodoStats(root())).toEqual({ total: 3, completed: 1, active: 2 });
    expect(selectTodoById(root(), 't3').title).toBe('Prepare sprint demo');
  });
});

describe('fetchTodos thunk', () => {
  afterEach(() => jest.restoreAllMocks());

  it('loads todos from the API', async () => {
    const fetchMock = mockFetch();
    const store = makeStore();
    const promise = store.dispatch(fetchTodos());
    expect(store.getState().todos.status).toBe('loading');
    await promise;
    expect(store.getState().todos.status).toBe('succeeded');
    expect(store.getState().todos.items).toEqual(SAMPLE_TODOS);
    expect(fetchMock).toHaveBeenCalledWith(expect.stringContaining('/api/todos.json'), expect.anything());
  });

  it('does not fetch again once loaded (condition)', async () => {
    const fetchMock = mockFetch();
    const store = makeStore();
    await store.dispatch(fetchTodos());
    await store.dispatch(fetchTodos());
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('stores an error message on failure', async () => {
    mockFetch(null, { ok: false, status: 500 });
    const store = makeStore();
    await store.dispatch(fetchTodos());
    expect(store.getState().todos).toMatchObject({ status: 'failed', error: 'Could not load todos (HTTP 500).' });
  });

  it('rejects a non-array response', async () => {
    mockFetch({ oops: true });
    const store = makeStore();
    await store.dispatch(fetchTodos());
    expect(store.getState().todos.error).toBe('Unexpected response from the todos API.');
  });
});

describe('searchChanged', () => {
  it('stores the query', () => {
    expect(reducer(loaded, searchChanged('abc')).search).toBe('abc');
  });
});
