import { createContext, useContext } from 'react';

/**
 * UserContext — makes the current user available to any descendant
 * without passing it through every intermediate component (avoids props drilling).
 */
const UserContext = createContext(null);

export const UserProvider = UserContext.Provider;

/**
 * Convenience hook for consuming the context.
 * Throws a clear error if used outside <UserProvider>, instead of failing silently.
 */
export function useUser() {
  const user = useContext(UserContext);
  if (user === null) {
    throw new Error('useUser must be used inside a <UserProvider>.');
  }
  return user;
}
