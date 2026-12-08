import { makeStore, STORAGE_KEY } from './store';
import { todoAdded } from '../features/todos/todosSlice';
import { SAMPLE_TODOS, loadedState } from '../test-utils/fixtures';

describe('store persistence', () => {
  beforeEach(() => localStorage.clear());

  it('saves todos to localStorage when they change', () => {
    const store = makeStore({ persist: true, preloadedState: loadedState() });
    store.dispatch(todoAdded({ title: 'Persist me' }));
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    expect(saved[0].title).toBe('Persist me');
  });

  it('restores saved todos on start-up', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_TODOS));
    const store = makeStore({ persist: true });
    expect(store.getState().todos).toMatchObject({ status: 'succeeded', items: SAMPLE_TODOS });
  });

  it('starts empty (idle) when nothing is saved', () => {
    expect(makeStore({ persist: true }).getState().todos.status).toBe('idle');
  });
});
