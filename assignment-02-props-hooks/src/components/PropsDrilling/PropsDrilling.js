import { useState } from 'react';
import PropTypes from 'prop-types';
import { UserProvider, useUser } from '../../context/UserContext';
import checkProps from '../../utils/checkProps';
import './PropsDrilling.css';

const USERS = [
  { id: 1, name: 'Deepak', role: 'Frontend Developer' },
  { id: 2, name: 'Priya', role: 'Frontend Developer' },
];

const userShape = PropTypes.shape({
  name: PropTypes.string.isRequired,
  role: PropTypes.string.isRequired,
});

/* ------------------------------------------------------------------ */
/* A) PROPS DRILLING — `user` is passed through every level,          */
/*    even though only <UserBadge> actually uses it.                  */
/* ------------------------------------------------------------------ */

function DrilledBadge(props) {
  checkProps(DrilledBadge, props);
  return <Badge user={props.user} />;
}
DrilledBadge.propTypes = { user: userShape.isRequired };

function DrilledSidebar(props) {
  checkProps(DrilledSidebar, props);
  // Sidebar doesn't need `user` — it only forwards it.
  return (
    <Level name="Sidebar" note="forwards user ↓">
      <DrilledBadge user={props.user} />
    </Level>
  );
}
DrilledSidebar.propTypes = { user: userShape.isRequired };

function DrilledLayout(props) {
  checkProps(DrilledLayout, props);
  // Layout doesn't need `user` either — it only forwards it.
  return (
    <Level name="Layout" note="forwards user ↓">
      <DrilledSidebar user={props.user} />
    </Level>
  );
}
DrilledLayout.propTypes = { user: userShape.isRequired };

/* ------------------------------------------------------------------ */
/* B) CONTEXT — the provider makes `user` available to any level;     */
/*    intermediate components take no props at all.                   */
/* ------------------------------------------------------------------ */

function ContextBadge() {
  const user = useUser(); // read directly from context
  return <Badge user={user} />;
}

function ContextSidebar() {
  return (
    <Level name="Sidebar" note="no props">
      <ContextBadge />
    </Level>
  );
}

function ContextLayout() {
  return (
    <Level name="Layout" note="no props">
      <ContextSidebar />
    </Level>
  );
}

/* ------------------------------------------------------------------ */
/* Shared presentational pieces                                       */
/* ------------------------------------------------------------------ */

function Level({ name, note, children }) {
  return (
    <div className="level">
      <p className="level__name">
        &lt;{name}&gt; <small>{note}</small>
      </p>
      {children}
    </div>
  );
}
Level.propTypes = {
  name: PropTypes.string.isRequired,
  note: PropTypes.string,
  children: PropTypes.node,
};

function Badge({ user }) {
  return (
    <div className="badge">
      <strong>{user.name}</strong>
      <span>{user.role}</span>
    </div>
  );
}
Badge.propTypes = { user: userShape.isRequired };

/**
 * PropsDrilling — side-by-side demo of props drilling vs the Context API.
 * Switching the user updates both trees; compare how the data gets there.
 */
function PropsDrilling() {
  const [userId, setUserId] = useState(USERS[0].id);
  const user = USERS.find((u) => u.id === userId);

  return (
    <div>
      <div className="drilling__switch" role="group" aria-label="Select user">
        {USERS.map((u) => (
          <button
            key={u.id}
            type="button"
            className={`btn ${u.id === userId ? 'btn--primary' : 'btn--ghost'}`}
            aria-pressed={u.id === userId}
            onClick={() => setUserId(u.id)}
          >
            {u.name}
          </button>
        ))}
      </div>

      <div className="drilling__grid">
        <div className="drilling__panel" data-testid="drilling-panel">
          <h3>❌ Props drilling</h3>
          <DrilledLayout user={user} />
        </div>

        <div className="drilling__panel" data-testid="context-panel">
          <h3>✅ Context API</h3>
          <UserProvider value={user}>
            <ContextLayout />
          </UserProvider>
        </div>
      </div>
    </div>
  );
}

export default PropsDrilling;
