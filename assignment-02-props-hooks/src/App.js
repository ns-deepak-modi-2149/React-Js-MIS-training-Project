import ParentComponent from './components/ParentComponent/ParentComponent';
import PropsDrilling from './components/PropsDrilling/PropsDrilling';
import Counter from './components/Counter/Counter';
import DataFetcher from './components/DataFetcher/DataFetcher';
import SectionCard from './components/SectionCard/SectionCard';
import './App.css';

/**
 * App — composes every task of Assignment 2.
 *
 *  Part 1 · Task 1 → PropsDrilling                     (drilling vs Context)
 *  Part 1 · Task 2 → ParentComponent → ChildComponent  (passing `message`)
 *  Part 1 · Task 3 → ChildComponent.propTypes          (type-checking)
 *  Part 2 · Task 5 → Counter                           (useState)
 *  Part 2 · Task 6 → DataFetcher                       (useEffect + fetch)
 */
function App() {
  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Props &amp; Hooks</h1>
        <p className="app__subtitle">React JS Assignment 2 — Props, PropTypes, useState and useEffect</p>
      </header>

      <main className="app__main">
        <SectionCard
          step="1.2"
          title="Passing props: ParentComponent → ChildComponent"
          description='The parent passes message="Hello from Parent!" to the child. Edit it to watch the prop update. PropTypes validate the type (Task 1.3).'
        >
          <ParentComponent />
        </SectionCard>

        <SectionCard
          step="1.1"
          title="Props drilling vs Context API"
          description="The same user reaches a deeply nested badge two ways. Switch users to see both update."
        >
          <PropsDrilling />
        </SectionCard>

        <div className="app__grid">
          <SectionCard
            step="2.5"
            title="Counter with useState"
            description="Displays the current count with increment and decrement buttons."
          >
            <Counter />
          </SectionCard>

          <SectionCard
            step="2.4"
            title="Why hooks?"
            description="Quick summary — full answer in docs/02-hooks.md."
          >
            <ul className="app__list">
              <li>Use state &amp; lifecycle in plain functions — no classes or <code>this</code>.</li>
              <li>Reuse stateful logic with custom hooks (see <code>useFetch</code>).</li>
              <li>Group related logic together instead of splitting it across lifecycle methods.</li>
              <li>Less boilerplate, easier to test, and the base for all new React APIs.</li>
            </ul>
          </SectionCard>
        </div>

        <SectionCard
          step="2.6"
          title="DataFetcher with useEffect"
          description="Fetches users from an API when the component mounts, with loading, error, retry and cleanup."
        >
          <DataFetcher />
        </SectionCard>
      </main>

      <footer className="app__footer">
        Assignment 2 · <code>react-js-training</code> · See <code>/docs</code> for written answers
      </footer>
    </div>
  );
}

export default App;
