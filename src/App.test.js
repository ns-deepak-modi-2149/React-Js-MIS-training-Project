import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

describe('<App />', () => {
  it('renders every assessment section', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1, name: 'MyReactApp' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /functional component: greeting/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /class component: counter/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /functional counter with usestate/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /jsx in practice/i })).toBeInTheDocument();
  });

  it('passes the typed name down to Greeting via props', () => {
    render(<App />);
    const input = screen.getByLabelText(/your name/i);
    userEvent.clear(input);
    userEvent.type(input, 'Priya');
    expect(screen.getByRole('status')).toHaveTextContent('Priya');
  });
});
