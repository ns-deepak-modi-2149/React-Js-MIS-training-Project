import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import renderWithProviders from './test-utils/renderWithProviders';

const nav = () => within(screen.getByRole('navigation', { name: /main navigation/i }));

const signIn = async (username = 'deepak', password = 'react@123') => {
  userEvent.type(screen.getByLabelText('Username'), username);
  userEvent.type(screen.getByLabelText('Password'), password);
  userEvent.click(screen.getByRole('button', { name: /sign in/i }));
};

describe('Routing & navigation', () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  it('renders the home page at "/" with the Home nav link active', () => {
    renderWithProviders(<App />);
    expect(screen.getByRole('heading', { level: 1, name: /events, forms & routing/i })).toBeInTheDocument();
    expect(nav().getByRole('link', { name: 'Home' })).toHaveClass('nav__link--active');
    expect(document.title).toBe('Home · Assignment 3');
  });

  it('navigates Home → Login → Dashboard (full user journey)', async () => {
    renderWithProviders(<App />);

    // Home → Login via the hero link
    userEvent.click(screen.getByRole('link', { name: /login to continue/i }));
    expect(screen.getByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
    expect(nav().getByRole('link', { name: 'Login' })).toHaveClass('nav__link--active');

    // Login → Dashboard after a successful sign-in
    await signIn();
    expect(await screen.findByRole('heading', { name: /welcome back, deepak/i })).toBeInTheDocument();
    expect(nav().getByRole('link', { name: 'Dashboard' })).toHaveClass('nav__link--active');
    expect(sessionStorage.getItem('a3.auth.user')).toContain('deepak');
  });

  it('redirects /dashboard to /login when signed out, then back after login', async () => {
    renderWithProviders(<App />, { route: '/dashboard' });
    expect(screen.getByText(/please sign in to view that page/i)).toBeInTheDocument();

    await signIn('admin', 'admin@123');
    expect(await screen.findByRole('heading', { name: /welcome back, admin/i })).toBeInTheDocument();
  });

  it('login page links to the dashboard', () => {
    renderWithProviders(<App />, { route: '/login' });
    expect(screen.getByRole('link', { name: /go to dashboard/i })).toHaveAttribute('href', '/dashboard');
  });

  it('shows an error for wrong credentials and stays on /login', async () => {
    renderWithProviders(<App />, { route: '/login' });
    await signIn('deepak', 'wrong-pass');
    expect(await screen.findByRole('alert')).toHaveTextContent('Invalid username or password.');
    expect(screen.getByRole('heading', { name: 'Sign in' })).toBeInTheDocument();
  });

  it('remembers the user in localStorage when "Remember me" is checked', async () => {
    renderWithProviders(<App />, { route: '/login' });
    userEvent.click(screen.getByRole('checkbox', { name: /remember me/i }));
    await signIn();
    await screen.findByRole('heading', { name: /welcome back/i });
    expect(localStorage.getItem('a3.auth.user')).toContain('deepak');
  });

  it('logs out, returns home, and locks the dashboard again', async () => {
    renderWithProviders(<App />, { route: '/login' });
    await signIn();
    await screen.findByRole('heading', { name: /welcome back/i });

    userEvent.click(nav().getByRole('button', { name: /log out/i }));
    expect(await screen.findByRole('heading', { level: 1, name: /events, forms & routing/i })).toBeInTheDocument();
    expect(nav().queryByRole('link', { name: 'Dashboard' })).not.toBeInTheDocument();
    await waitFor(() => expect(sessionStorage.getItem('a3.auth.user')).toBeNull());
  });

  it('shows the signed-in message when visiting /login while authenticated', async () => {
    sessionStorage.setItem('a3.auth.user', JSON.stringify({ username: 'deepak', name: 'Deepak', role: 'Frontend Developer' }));
    renderWithProviders(<App />, { route: '/login' });
    expect(screen.getByRole('heading', { name: /you're signed in/i })).toBeInTheDocument();
  });

  it('renders the events page from the nav', () => {
    renderWithProviders(<App />);
    userEvent.click(nav().getByRole('link', { name: 'Events' }));
    expect(screen.getByRole('heading', { level: 1, name: 'Event handling' })).toBeInTheDocument();
  });

  it('shows a 404 page for unknown routes', () => {
    renderWithProviders(<App />, { route: '/does-not-exist' });
    expect(screen.getByRole('heading', { name: /404/ })).toBeInTheDocument();
    expect(screen.getByText('/does-not-exist')).toBeInTheDocument();
  });
});
