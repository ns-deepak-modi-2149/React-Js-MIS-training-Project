import { useState, version as reactVersion } from 'react';
import Greeting from './components/Greeting/Greeting';
import ClassCounter from './components/Counter/CounterClass';
import Counter from './components/Counter/Counter';
import JsxShowcase from './components/JsxShowcase/JsxShowcase';
import SectionCard from './components/SectionCard/SectionCard';
import './App.css';

/**
 * App — root component that composes every part of the assessment.
 *
 *  Part 2 · Task 3 → JsxShowcase      (JSX syntax in action)
 *  Part 2 · Task 4 → Greeting         (functional component)
 *                    ClassCounter     (class component)
 *  Part 3 · Task 6 → Counter          (class Counter converted to hooks)
 */
function App() {
  // Lifting state up: App owns `name` and passes it down to Greeting as a prop.
  const [name, setName] = useState('Harman');

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">MyReactApp</h1>
        <p className="app__subtitle">
          React JS Beginner Assessment — JSX, Components &amp; State Management
        </p>
      </header>

      <main className="app__main">
        <SectionCard
          step="2.4a"
          title="Functional component: Greeting"
          description="Stateless component that renders from props. Type a name to see props flow from App's state."
        >
          <label className="field">
            <span className="field__label">Your name</span>
            <input
              className="field__input"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              maxLength={40}
            />
          </label>
          <Greeting name={name} />
        </SectionCard>

        <div className="app__grid">
          <SectionCard
            step="2.4b"
            title="Class component: Counter"
            description="Uses this.state and this.setState to count button clicks."
          >
            <ClassCounter />
          </SectionCard>

          <SectionCard
            step="3.6"
            title="Functional Counter with useState"
            description="The same Counter converted to a function, with state in a custom useCounter hook."
          >
            <Counter min={0} max={10} />
          </SectionCard>
        </div>

        <SectionCard
          step="2.3"
          title="JSX in practice"
          description="Expressions, conditional rendering, lists with keys, and JSX attributes."
        >
          <JsxShowcase />
        </SectionCard>
      </main>

      <footer className="app__footer">
        Built with Create React App · React {reactVersion} · See{' '}
        <code>/docs</code> for written answers
      </footer>
    </div>
  );
}

export default App;
