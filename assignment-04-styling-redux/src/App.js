import Header from './components/Header/Header';
import SectionCard from './components/SectionCard/SectionCard';
import StyledComponentLegacy from './components/StyledComponent/legacy/StyledComponentLegacy';
import StyledComponent from './components/StyledComponent/StyledComponent';
import CounterControls from './components/CounterControls/CounterControls';
import StateInspector from './components/StateInspector/StateInspector';
import './App.css';

/**
 * App — composes Assignment 4.
 *
 *  Part 1 · Task 2 → StyledComponentLegacy   (inline styles + plain CSS file)
 *  Part 1 · Task 3 → StyledComponent          (converted to CSS Modules)
 *  Part 2 · Tasks 5–6 → app/store.js, features/counter/counterSlice.js
 *  Part 3 · Task 7 → Header, StyledComponent(s), StateInspector read via useSelector
 *  Part 3 · Task 8 → CounterControls dispatches actions via useDispatch
 */
function App() {
  return (
    <>
      <Header />

      <main className="app">
        <SectionCard
          step="1.2 → 1.3"
          title="StyledComponent: before and after CSS Modules"
          description="Same component, two styling approaches. Both read the counter from the Redux store."
        >
          <div className="app__compare">
            <figure className="app__figure">
              <figcaption>Before · inline styles + global CSS file</figcaption>
              <StyledComponentLegacy />
            </figure>
            <figure className="app__figure">
              <figcaption>After · CSS Modules (scoped) + dynamic inline variable</figcaption>
              <StyledComponent />
            </figure>
          </div>
        </SectionCard>

        <div className="app__grid">
          <SectionCard
            step="3.8"
            title="Dispatch actions"
            description="Event handlers dispatch counterSlice actions with useDispatch. Styled with a Sass module."
          >
            <CounterControls />
          </SectionCard>

          <SectionCard
            step="3.7"
            title="Redux state"
            description="Read with useSelector. Updates on every dispatched action."
          >
            <StateInspector />
          </SectionCard>
        </div>
      </main>

      <footer className="app__footer">
        Assignment 4 · <code>react-js-training</code> · See <code>/docs</code> for written answers
      </footer>
    </>
  );
}

export default App;
