import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTodos, selectTodosStatus } from '../features/todos/todosSlice';

/**
 * Loads todos from the API the first time any page needs them.
 * fetchTodos' `condition` prevents duplicate requests, so several components
 * (and React StrictMode's double effect run) can call this safely.
 */
export default function useEnsureTodosLoaded() {
  const dispatch = useDispatch();
  const status = useSelector(selectTodosStatus);

  useEffect(() => {
    if (status === 'idle') dispatch(fetchTodos());
  }, [status, dispatch]);

  return status;
}
