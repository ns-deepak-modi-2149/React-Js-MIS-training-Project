import { useState } from 'react';
import PropTypes from 'prop-types';
import useFetch from '../../hooks/useFetch';
import checkProps from '../../utils/checkProps';
import './DataFetcher.css';

export const USERS_API = 'https://jsonplaceholder.typicode.com/users';

/**
 * DataFetcher — fetches users from a public REST API when it mounts
 * (via the useFetch hook, which wraps useEffect) and displays them.
 *
 * Covers every state a real data-driven screen needs:
 * loading → success (with an empty-state) → error with retry.
 * A client-side search shows *derived* state: the filtered list is computed
 * during render rather than stored in a second piece of state.
 */
function DataFetcher(props) {
  checkProps(DataFetcher, props);
  const { url = USERS_API } = props;
  const { data: users, loading, error, refetch } = useFetch(url);
  const [query, setQuery] = useState('');

  if (loading && !users) {
    return (
      <div className="fetcher__status" role="status">
        <span className="spinner" aria-hidden="true" /> Loading users…
      </div>
    );
  }

  if (error) {
    return (
      <div className="fetcher__error" role="alert">
        <p>Couldn&apos;t load users: {error.message}</p>
        <button type="button" className="btn btn--primary" onClick={refetch}>
          Try again
        </button>
      </div>
    );
  }

  const term = query.trim().toLowerCase();
  const visibleUsers = (users ?? []).filter(
    (u) => u.name.toLowerCase().includes(term) || u.address.city.toLowerCase().includes(term)
  );

  return (
    <div className="fetcher">
      <div className="fetcher__toolbar">
        <input
          className="field__input"
          type="search"
          placeholder="Search by name or city…"
          aria-label="Search users"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="button" className="btn btn--ghost" onClick={refetch} disabled={loading}>
          {loading ? 'Refreshing…' : 'Refresh'}
        </button>
      </div>

      <p className="fetcher__count">
        Showing {visibleUsers.length} of {users.length} users from <code>{new URL(url).host}</code>
      </p>

      {visibleUsers.length === 0 ? (
        <p className="fetcher__empty">No users match &ldquo;{query}&rdquo;.</p>
      ) : (
        <ul className="fetcher__list">
          {visibleUsers.map((user) => (
            <li key={user.id} className="user-card">
              <span className="user-card__avatar" aria-hidden="true">
                {user.name.charAt(0)}
              </span>
              <div>
                <p className="user-card__name">{user.name}</p>
                <p className="user-card__meta">
                  {user.email} · {user.address.city}
                </p>
                <p className="user-card__company">{user.company.name}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

DataFetcher.propTypes = {
  /** Endpoint returning an array of users (JSONPlaceholder shape). */
  url: PropTypes.string,
};

export default DataFetcher;
