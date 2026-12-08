import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginForm from './LoginForm';

const fill = (username, password) => {
  if (username) userEvent.type(screen.getByLabelText('Username'), username);
  if (password) userEvent.type(screen.getByLabelText('Password'), password);
};

describe('<LoginForm />', () => {
  it('is controlled: inputs reflect what the user types', () => {
    render(<LoginForm onSubmit={jest.fn()} />);
    fill('deepak', 'react@123');
    expect(screen.getByLabelText('Username')).toHaveValue('deepak');
    expect(screen.getByLabelText('Password')).toHaveValue('react@123');

    userEvent.click(screen.getByRole('checkbox', { name: /remember me/i }));
    expect(screen.getByRole('checkbox', { name: /remember me/i })).toBeChecked();
  });

  it('shows validation errors on submit, focuses the first invalid field, and does not submit', () => {
    const onSubmit = jest.fn();
    render(<LoginForm onSubmit={onSubmit} />);
    userEvent.click(screen.getByRole('button', { name: /sign in/i }));

    expect(screen.getByText('Username is required.')).toBeInTheDocument();
    expect(screen.getByText('Password is required.')).toBeInTheDocument();
    expect(screen.getByLabelText('Username')).toHaveFocus();
    expect(screen.getByLabelText('Username')).toHaveAttribute('aria-invalid', 'true');
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('validates a field when it loses focus', () => {
    render(<LoginForm onSubmit={jest.fn()} />);
    userEvent.type(screen.getByLabelText('Password'), '123');
    userEvent.tab();
    expect(screen.getByText('Password must be at least 6 characters.')).toBeInTheDocument();
  });

  it('toggles password visibility', () => {
    render(<LoginForm onSubmit={jest.fn()} />);
    const password = screen.getByLabelText('Password');
    expect(password).toHaveAttribute('type', 'password');
    userEvent.click(screen.getByRole('button', { name: /show password/i }));
    expect(password).toHaveAttribute('type', 'text');
  });

  it('submits trimmed values and shows a loading state', async () => {
    let resolve;
    const onSubmit = jest.fn(() => new Promise((r) => { resolve = r; }));
    render(<LoginForm onSubmit={onSubmit} />);
    fill('  deepak ', 'react@123');
    userEvent.click(screen.getByRole('button', { name: /sign in/i }));

    expect(onSubmit).toHaveBeenCalledWith({ username: 'deepak', password: 'react@123', remember: false });
    expect(screen.getByRole('button', { name: /signing in/i })).toBeDisabled();
    resolve();
  });

  it('shows the error thrown by onSubmit and re-enables the form', async () => {
    const onSubmit = jest.fn().mockRejectedValue(new Error('Invalid username or password.'));
    render(<LoginForm onSubmit={onSubmit} />);
    fill('deepak', 'wrong-pass');
    userEvent.click(screen.getByRole('button', { name: /sign in/i }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Invalid username or password.');
    await waitFor(() => expect(screen.getByRole('button', { name: /sign in/i })).toBeEnabled());
  });
});
