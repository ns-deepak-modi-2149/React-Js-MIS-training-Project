import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TodoList from './TodoList';
import renderWithProviders from '../../test-utils/renderWithProviders';
import { SAMPLE_TODOS, loadedState, mockFetch } from '../../test-utils/fixtures';

const cards = () => screen.queryAllByRole('article');

describe('<TodoList /> connected to Redux', () => {
  afterEach(() => jest.restoreAllMocks());

  it('fetches todos from the API on mount and renders them as Cards', async () => {
    const fetchMock = mockFetch();
    renderWithProviders(<TodoList />);

    expect(screen.getByRole('list', { name: /loading todos/i })).toBeInTheDocument();
    expect(await screen.findByRole('link', { name: 'Learn Redux Toolkit' })).toBeInTheDocument();
    expect(cards()).toHaveLength(3);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it('shows an error and retries', async () => {
    jest
      .spyOn(global, 'fetch')
      .mockImplementationOnce(() => Promise.resolve({ ok: false, status: 503 }))
      .mockImplementation(() => Promise.resolve({ ok: true, json: () => Promise.resolve(SAMPLE_TODOS) }));
    renderWithProviders(<TodoList />);

    expect(await screen.findByRole('alert')).toHaveTextContent('HTTP 503');
    userEvent.click(screen.getByRole('button', { name: /try again/i }));
    expect(await screen.findByRole('link', { name: 'Buy groceries' })).toBeInTheDocument();
  });

  it('dispatches ADD from TodoForm', () => {
    const { store } = renderWithProviders(<TodoList />, { preloadedState: loadedState() });
    userEvent.type(screen.getByLabelText('Title'), 'Practice DSA');
    userEvent.click(screen.getByRole('button', { name: 'Add todo' }));

    expect(store.getState().todos.items[0].title).toBe('Practice DSA');
    expect(cards()).toHaveLength(4);
    expect(within(cards()[0]).getByText('Practice DSA')).toBeInTheDocument();
  });

  it('dispatches UPDATE when a todo is marked completed', () => {
    const { store } = renderWithProviders(<TodoList />, { preloadedState: loadedState() });
    userEvent.click(screen.getByRole('checkbox', { name: /mark "learn redux toolkit" as completed/i }));
    expect(store.getState().todos.items[0].completed).toBe(true);
    expect(screen.getByRole('checkbox', { name: /learn redux toolkit/i })).toBeChecked();
  });

  it('dispatches DELETE', () => {
    const { store } = renderWithProviders(<TodoList />, { preloadedState: loadedState() });
    userEvent.click(screen.getByRole('button', { name: 'Delete "Prepare sprint demo"' }));
    expect(store.getState().todos.items.map((t) => t.id)).toEqual(['t1', 't2']);
    expect(cards()).toHaveLength(2);
  });

  it('filters by status and searches', () => {
    renderWithProviders(<TodoList />, { preloadedState: loadedState() });

    userEvent.click(screen.getByRole('button', { name: /^completed/i }));
    expect(cards()).toHaveLength(1);
    expect(screen.getByRole('button', { name: /^completed/i })).toHaveAttribute('aria-pressed', 'true');

    userEvent.click(screen.getByRole('button', { name: /^all/i }));
    userEvent.type(screen.getByRole('searchbox', { name: /search todos/i }), 'sprint');
    expect(cards()).toHaveLength(1);
    expect(screen.getByText('Showing 1 of 3')).toBeInTheDocument();

    userEvent.clear(screen.getByRole('searchbox', { name: /search todos/i }));
    userEvent.type(screen.getByRole('searchbox', { name: /search todos/i }), 'zzz');
    expect(screen.getByText('No todos match your search or filter.')).toBeInTheDocument();
  });

  it('clears completed todos', () => {
    renderWithProviders(<TodoList />, { preloadedState: loadedState() });
    userEvent.click(screen.getByRole('button', { name: /clear completed \(1\)/i }));
    expect(cards()).toHaveLength(2);
    expect(screen.getByRole('button', { name: /clear completed \(0\)/i })).toBeDisabled();
  });

  it('resets to sample data by refetching', async () => {
    mockFetch();
    renderWithProviders(<TodoList />, { preloadedState: loadedState([]) });
    expect(screen.getByText(/no todos yet/i)).toBeInTheDocument();
    userEvent.click(screen.getByRole('button', { name: /reset to sample data/i }));
    expect(await screen.findByRole('link', { name: 'Learn Redux Toolkit' })).toBeInTheDocument();
  });
});
