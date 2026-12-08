import ButtonComponent from '../components/ButtonComponent/ButtonComponent';
import EventPlayground from '../components/EventPlayground/EventPlayground';
import SectionCard from '../components/SectionCard/SectionCard';
import useDocumentTitle from '../hooks/useDocumentTitle';

/** EventsPage — route "/events". Hosts Part 1 of the assignment. */
function EventsPage() {
  useDocumentTitle('Event handling');

  return (
    <div className="stack">
      <header className="page-header">
        <h1>Event handling</h1>
        <p>React handles events with camelCase props and SyntheticEvent objects.</p>
      </header>

      <SectionCard
        step="1.2"
        title="ButtonComponent"
        description="Clicking the button logs a message to the console through React's onClick handler."
      >
        <ButtonComponent />
      </SectionCard>

      <SectionCard
        step="1.1"
        title="More event patterns"
        description="Passing arguments, preventDefault, bubbling with stopPropagation, and keyboard events."
      >
        <EventPlayground />
      </SectionCard>
    </div>
  );
}

export default EventsPage;
