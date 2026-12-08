/**
 * Central list of route paths. Using constants instead of string literals
 * avoids typos and makes renaming a route a one-line change.
 */
export const PATHS = Object.freeze({
  HOME: '/',
  LOGIN: '/login',
  DASHBOARD: '/dashboard',
  EVENTS: '/events',
});
