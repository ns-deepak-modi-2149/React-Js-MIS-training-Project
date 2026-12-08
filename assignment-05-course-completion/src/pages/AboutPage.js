import { Link } from 'react-router-dom';
import { PATHS } from '../routes/paths';
import useDocumentTitle from '../hooks/useDocumentTitle';
import styles from './pages.module.css';

const FEATURES = [
  ['Reusable components', 'A generic Card (image, title, description) composed by CardContainer.'],
  ['Mock API', 'Sample todos are fetched over HTTP from /api/todos.json with loading and error states.'],
  ['Controlled form', 'TodoForm manages its own input state with useState, with validation and duplicate checks.'],
  ['Lifted state', 'TodoList owns the todos and passes them down as props to TodoForm and CardContainer.'],
  ['Routing', 'Home, About and a dynamic /todos/:todoId route, with active-link highlighting.'],
  ['Redux Toolkit', 'A todos slice with add, update and delete reducers, an async thunk and memoised selectors.'],
  ['Extras', 'Mark as completed, search, status filters, clear completed, and localStorage persistence.'],
  ['Styling & a11y', 'CSS Modules, a responsive grid, keyboard-friendly controls, labels and ARIA live regions.'],
];

const STACK = ['React 19', 'Redux Toolkit', 'React Redux', 'React Router v7', 'CSS Modules', 'Jest + React Testing Library'];

/** AboutPage — route "/about". */
function AboutPage() {
  useDocumentTitle('About');

  return (
    <article className={styles.about}>
      <header className={styles.pageHeader}>
        <h1>About TaskBoard</h1>
        <p>
          The course-completion project for the React JS Beginner course. It brings together components,
          state, routing, Redux and styling in one small app.
        </p>
      </header>

      <section aria-labelledby="features-heading">
        <h2 id="features-heading">Features</h2>
        <dl className={styles.features}>
          {FEATURES.map(([term, text]) => (
            <div key={term} className={styles.feature}>
              <dt>{term}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="stack-heading">
        <h2 id="stack-heading">Tech stack</h2>
        <ul className={styles.chips}>
          {STACK.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </section>

      <p>
        <Link to={PATHS.HOME} className="btn btn--primary">
          Go to my todos →
        </Link>
      </p>
    </article>
  );
}

export default AboutPage;
