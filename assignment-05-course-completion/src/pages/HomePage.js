import TodoList from '../components/TodoList/TodoList';
import useDocumentTitle from '../hooks/useDocumentTitle';
import styles from './pages.module.css';

/** HomePage — route "/". */
function HomePage() {
  useDocumentTitle('Home');

  return (
    <>
      <header className={styles.pageHeader}>
        <h1>My todos</h1>
        <p>Add, complete, search and organise your tasks.</p>
      </header>
      <TodoList />
    </>
  );
}

export default HomePage;
