import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import renderWithProviders from './test-utils/renderWithProviders';
import { loadedState } from './test-utils/fixtures';

const nav = () => within(screen.getByRole('navigation', { name: 'Main' }));

describe('Routing & navigation', () => {
  it('renders the home page with the Home link highlighted', () => {
    renderWithProviders(<App />, { preloadedState: loadedState() });
    expect(screen.getByRole('heading', { level: 1, name: 'My todos' })).toBeInTheDocument();
    expect(nav().getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page');
    expect(nav().getByRole('link', { name: 'About' })).not.toHaveAttribute('aria-current');
    expect(document.title).toBe('Home · TaskBoard');
  });

  it('navigates to About and moves the active highlight', () => {
    renderWithProviders(<App />, { preloadedState: loadedState() });
    userEvent.click(nav().getByRole('link', { name: 'About' }));
    expect(screen.getByRole('heading', { level: 1, name: 'About TaskBoard' })).toBeInTheDocument();
    expect(nav().getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'page');
  });

  it('opens a todo via the dynamic route /todos/:todoId', () => {
    renderWithProviders(<App />, { preloadedState: loadedState() });
    userEvent.click(screen.getByRole('link', { name: 'Prepare sprint demo' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Prepare sprint demo' })).toBeInTheDocument();
    expect(screen.getByText('Slides for Friday review')).toBeInTheDocument();
  });

  it('updates a todo from the detail page (toggle and edit)', () => {
    const { store } = renderWithProviders(<App />, { route: '/todos/t1', preloadedState: loadedState() });

    userEvent.click(screen.getByRole('button', { name: 'Mark as completed' }));
    expect(store.getState().todos.items[0].completed).toBe(true);
    expect(screen.getByText('✓ Completed')).toBeInTheDocument();

    userEvent.click(screen.getByRole('button', { name: 'Edit' }));
    const titleInput = screen.getByLabelText('Title');
    userEvent.clear(titleInput);
    userEvent.type(titleInput, 'Master Redux Toolkit');
    userEvent.click(screen.getByRole('button', { name: 'Save changes' }));

    expect(screen.getByRole('heading', { level: 1, name: 'Master Redux Toolkit' })).toBeInTheDocument();
    expect(store.getState().todos.items[0].title).toBe('Master Redux Toolkit');
  });

  it('deletes from the detail page and returns home', () => {
    const { store } = renderWithProviders(<App />, { route: '/todos/t2', preloadedState: loadedState() });
    userEvent.click(screen.getByRole('button', { name: 'Delete' }));
    expect(screen.getByRole('heading', { level: 1, name: 'My todos' })).toBeInTheDocument();
    expect(store.getState().todos.items.find((t) => t.id === 't2')).toBeUndefined();
  });

  it('shows "Todo not found" for an unknown id', () => {
    renderWithProviders(<App />, { route: '/todos/missing', preloadedState: loadedState() });
    expect(screen.getByRole('heading', { name: 'Todo not found' })).toBeInTheDocument();
  });

  it('shows a 404 page for unknown routes', () => {
    renderWithProviders(<App />, { route: '/nope', preloadedState: loadedState() });
    expect(screen.getByRole('heading', { name: /404/ })).toBeInTheDocument();
  });

  it('shows live stats in the header', () => {
    renderWithProviders(<App />, { preloadedState: loadedState() });
    expect(screen.getByLabelText('2 active, 1 completed')).toBeInTheDocument();
  });
});
