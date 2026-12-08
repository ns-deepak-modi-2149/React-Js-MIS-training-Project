import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import CardContainer from './CardContainer';
import { SAMPLE_TODOS } from '../../test-utils/fixtures';

const renderContainer = (props) =>
  render(
    <MemoryRouter>
      <CardContainer todos={SAMPLE_TODOS} onToggle={jest.fn()} onDelete={jest.fn()} {...props} />
    </MemoryRouter>
  );

describe('<CardContainer />', () => {
  it('renders one Card per todo with a link to its detail page', () => {
    renderContainer();
    expect(screen.getAllByRole('article')).toHaveLength(3);
    expect(screen.getByRole('link', { name: 'Learn Redux Toolkit' })).toHaveAttribute('href', '/todos/t1');
    expect(screen.getByText('Learning')).toBeInTheDocument();
  });

  it('reports toggle and delete via callbacks', () => {
    const onToggle = jest.fn();
    const onDelete = jest.fn();
    renderContainer({ onToggle, onDelete });

    userEvent.click(screen.getByRole('checkbox', { name: /mark "learn redux toolkit" as completed/i }));
    expect(onToggle).toHaveBeenCalledWith(SAMPLE_TODOS[0]);

    userEvent.click(screen.getByRole('button', { name: 'Delete "Buy groceries"' }));
    expect(onDelete).toHaveBeenCalledWith(SAMPLE_TODOS[1]);
  });

  it('shows completed todos as checked', () => {
    renderContainer();
    expect(screen.getByRole('checkbox', { name: /buy groceries/i })).toBeChecked();
  });

  it('shows skeletons while loading', () => {
    renderContainer({ status: 'loading' });
    expect(screen.getByRole('list', { name: /loading todos/i })).toHaveAttribute('aria-busy', 'true');
  });

  it('shows an error with retry', () => {
    const onRetry = jest.fn();
    renderContainer({ status: 'failed', error: 'Boom', onRetry });
    expect(screen.getByRole('alert')).toHaveTextContent('Boom');
    userEvent.click(screen.getByRole('button', { name: /try again/i }));
    expect(onRetry).toHaveBeenCalled();
  });

  it('shows the empty message', () => {
    renderContainer({ todos: [], emptyMessage: 'Nothing here' });
    expect(screen.getByText('Nothing here')).toBeInTheDocument();
  });
});
