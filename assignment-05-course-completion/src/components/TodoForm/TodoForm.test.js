import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TodoForm from './TodoForm';
import validateTodo from './validateTodo';
import { SAMPLE_TODOS } from '../../test-utils/fixtures';

const title = () => screen.getByLabelText('Title');
const description = () => screen.getByLabelText(/description/i);

describe('<TodoForm /> (add mode)', () => {
  it('is controlled by useState and submits trimmed values, then resets', () => {
    const onSubmit = jest.fn();
    render(<TodoForm todos={SAMPLE_TODOS} onSubmit={onSubmit} />);

    userEvent.type(title(), '  Write tests  ');
    userEvent.type(description(), 'Cover the slice');
    userEvent.selectOptions(screen.getByLabelText('Category'), 'work');
    expect(title()).toHaveValue('  Write tests  ');

    userEvent.click(screen.getByRole('button', { name: 'Add todo' }));
    expect(onSubmit).toHaveBeenCalledWith({ title: 'Write tests', description: 'Cover the slice', category: 'work' });
    expect(title()).toHaveValue('');
    expect(title()).toHaveFocus();
    expect(screen.getByRole('status')).toHaveTextContent('Added “Write tests”.');
  });

  it('blocks an empty submit and shows the error', () => {
    const onSubmit = jest.fn();
    render(<TodoForm todos={[]} onSubmit={onSubmit} />);
    userEvent.click(screen.getByRole('button', { name: 'Add todo' }));
    expect(onSubmit).not.toHaveBeenCalled();
    expect(screen.getByText('Title is required.')).toBeInTheDocument();
    expect(title()).toHaveAttribute('aria-invalid', 'true');
  });

  it('does not nag when tabbing past an empty field', () => {
    render(<TodoForm todos={[]} onSubmit={jest.fn()} />);
    userEvent.click(title());
    userEvent.tab();
    expect(screen.queryByText('Title is required.')).not.toBeInTheDocument();
  });

  it('uses the lifted `todos` prop to reject duplicate titles', () => {
    const onSubmit = jest.fn();
    render(<TodoForm todos={SAMPLE_TODOS} onSubmit={onSubmit} />);
    userEvent.type(title(), 'buy GROCERIES');
    userEvent.click(screen.getByRole('button', { name: 'Add todo' }));
    expect(screen.getByText('A todo with this title already exists.')).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('shows a character counter', () => {
    render(<TodoForm todos={[]} onSubmit={jest.fn()} />);
    userEvent.type(description(), 'hello');
    expect(screen.getByText('5/240')).toBeInTheDocument();
  });
});

describe('<TodoForm /> (edit mode)', () => {
  it('pre-fills values, allows keeping its own title, and supports cancel', () => {
    const onSubmit = jest.fn();
    const onCancel = jest.fn();
    const todo = SAMPLE_TODOS[1];
    render(
      <TodoForm
        todos={SAMPLE_TODOS}
        editingId={todo.id}
        initialValues={{ title: todo.title, description: todo.description, category: todo.category }}
        submitLabel="Save changes"
        onSubmit={onSubmit}
        onCancel={onCancel}
      />
    );
    expect(title()).toHaveValue('Buy groceries');
    userEvent.click(screen.getByRole('button', { name: 'Save changes' }));
    expect(onSubmit).toHaveBeenCalledWith({ title: 'Buy groceries', description: 'Milk and paneer', category: 'shopping' });

    userEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    expect(onCancel).toHaveBeenCalled();
  });
});

describe('validateTodo', () => {
  it.each([
    [{ title: 'ab', description: '' }, { title: 'Title must be at least 3 characters.' }],
    [{ title: 'x'.repeat(81), description: '' }, { title: 'Title must be at most 80 characters.' }],
    [{ title: 'Valid', description: 'y'.repeat(241) }, { description: 'Description must be at most 240 characters.' }],
    [{ title: 'Valid', description: '' }, {}],
  ])('%#', (values, expected) => {
    expect(validateTodo(values)).toEqual(expected);
  });
});
