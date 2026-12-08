import { createContext, useCallback, useContext, useMemo, useState } from 'react';

/**
 * Mock authentication for the demo — there is no backend in this assignment.
 * In a real app `login` would POST to an API and receive a token.
 */
export const DEMO_USERS = Object.freeze({
  deepak: { password: 'react@123', name: 'Deepak', role: 'Frontend Developer' },
  admin: { password: 'admin@123', name: 'Admin', role: 'Administrator' },
});

const STORAGE_KEY = 'a3.auth.user';
const SIMULATED_LATENCY_MS = 500;

const AuthContext = createContext(null);

function readStoredUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) ?? sessionStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null; // storage unavailable or corrupted — treat as logged out
  }
}

export function AuthProvider({ children, latency = SIMULATED_LATENCY_MS }) {
  const [user, setUser] = useState(readStoredUser);

  /**
   * Resolves with the user on success, rejects with an Error on bad credentials.
   * `remember` keeps the session after the browser is closed (localStorage)
   * instead of only for this tab (sessionStorage).
   */
  const login = useCallback(
    async ({ username, password, remember = false }) => {
      await new Promise((resolve) => setTimeout(resolve, latency));

      const record = DEMO_USERS[username.trim().toLowerCase()];
      if (!record || record.password !== password) {
        throw new Error('Invalid username or password.');
      }

      const signedIn = { username: username.trim().toLowerCase(), name: record.name, role: record.role };
      try {
        (remember ? localStorage : sessionStorage).setItem(STORAGE_KEY, JSON.stringify(signedIn));
      } catch {
        /* ignore storage errors — the in-memory session still works */
      }
      setUser(signedIn);
      return signedIn;
    },
    [latency]
  );

  const logout = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    setUser(null);
  }, []);

  // Memoise so consumers only re-render when the user actually changes.
  const value = useMemo(
    () => ({ user, isAuthenticated: Boolean(user), login, logout }),
    [user, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>.');
  return ctx;
}
