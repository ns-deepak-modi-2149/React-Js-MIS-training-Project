# Parts 3 & 4 — React Router: Routes and Navigation

## Task 5: Introduction to React Router

### Purpose in a single-page application

A **single-page application (SPA)** loads one HTML page and then updates the view with JavaScript
instead of requesting a new page from the server. Without a router, an SPA has a single URL: no
bookmarkable pages, no working Back button, no shareable links.

**React Router** maps **URLs to components**. It keeps the browser URL and the rendered UI in sync
by using the HTML5 History API (`pushState` / `popstate`). Navigating swaps components on the
client, with no full page reload.

### Benefits

| Benefit | What it means |
|---|---|
| Fast, smooth navigation | Only the changed part of the UI re-renders; no white flash or page reload, and state in shared layouts is kept |
| Real URLs | Every view has its own URL that can be bookmarked, shared, and refreshed |
| Browser history | Back and Forward buttons work as users expect |
| Declarative routes | Routes are JSX (`<Route path="/login" element={<LoginPage />} />`), easy to read in one place |
| Nested routes & layouts | Shared header and nav via a layout route plus `<Outlet />` |
| Route guards | Redirect unauthenticated users (`<Navigate>`) |
| Dynamic segments | `/users/:id` with `useParams()` |
| Programmatic navigation | `useNavigate()` after login, logout, or form submit |
| Active link styling | `<NavLink>` knows when it matches the current URL |
| Code-splitting friendly | Pair routes with `React.lazy` so each page's code loads on demand |
| 404 handling | Catch-all `path="*"` route |

---

## Task 6: Setting Up Routes

### Installation

```bash
npm install react-router-dom
```

This project uses **react-router-dom v7** (`^7.18`).

### Router setup

`src/index.js` wraps the app in `<BrowserRouter>`:

```jsx
<BrowserRouter>
  <AuthProvider>
    <App />
  </AuthProvider>
</BrowserRouter>
```

### Route configuration

`src/App.js`:

```jsx
const DashboardPage = lazy(() => import('./pages/DashboardPage')); // code-split

<Routes>
  <Route element={<Layout />}>                      {/* shared header/nav + <Outlet /> */}
    <Route index element={<HomePage />} />          {/* /           */}
    <Route path="/login" element={<LoginPage />} /> {/* /login      */}
    <Route path="/events" element={<EventsPage />} />

    <Route element={<ProtectedRoute />}>            {/* guard */}
      <Route path="/dashboard" element={<DashboardPage />} />
    </Route>

    <Route path="*" element={<NotFoundPage />} />   {/* 404 */}
  </Route>
</Routes>
```

| Path | Page | Notes |
|---|---|---|
| `/` | `HomePage` | Hero with a link to Login |
| `/login` | `LoginPage` → `LoginForm` | Redirects to the dashboard on success |
| `/dashboard` | `DashboardPage` | **Protected**, lazy-loaded |
| `/events` | `EventsPage` | Part 1 of this assignment |
| `*` | `NotFoundPage` | Any unknown URL |

Path strings live in one place, `src/routes/paths.js`, to avoid typos.

---

## Task 7: Navigating Between Views

### Required links

| From → To | How |
|---|---|
| **Home → Login** | `<Link to="/login">Login to continue →</Link>` in the hero, plus the "Login" item in the nav |
| **Login → Dashboard** | After a successful sign-in, `navigate('/dashboard', { replace: true })`, plus a `<Link to="/dashboard">Go to dashboard →</Link>` on the login page |

### Navigation tools used

- **`<Link>`** for in-app links. Renders a real `<a href>` (accessible, right-click "open in new
  tab" works) but navigates on the client.
- **`<NavLink>`** for the main nav. Gets an active class (`nav__link--active`) for the current page;
  `end` on Home so "/" isn't active everywhere.
- **`useNavigate()`** for navigation in code, after login or logout.
- **`<Navigate>`** for declarative redirects in `ProtectedRoute`.
- **`useLocation()`** to remember where the user wanted to go (`state.from`) and redirect them back
  after login.

### What makes navigation smooth and user-friendly

1. **No page reloads.** Client-side routing; the header and nav stay mounted (layout route + `<Outlet />`).
2. **Active link highlighting**, so users always know where they are.
3. **Protected dashboard with "return to where you were".** Opening `/dashboard` while signed out
   goes to `/login` with a message, then back to `/dashboard` after signing in.
4. **`replace` on redirects**, so Back doesn't bounce between `/login` and `/dashboard`.
5. **Context-aware links.** When signed in, Home shows "Go to your dashboard"; `/login` shows
   "You're signed in" instead of the form; the nav shows the user and a Log out button.
6. **Logout returns home** and the dashboard is locked again. It navigates first, then clears the
   user, so the protected route never flashes a redirect to `/login`. React Router v7 wraps
   navigations in a React transition, which is why the order matters.
7. **Scroll to top** on every page change.
8. **Page titles** per route (`useDocumentTitle`) for browser tabs, history, and screen readers.
9. **Lazy-loaded dashboard** with a `<Suspense>` fallback, so the initial bundle is smaller.
10. **Subtle page fade-in**, disabled for users with `prefers-reduced-motion`.
11. **404 page** for unknown URLs, with a way back home.
12. **Skip-to-content link** for keyboard users.

### Deployment note

With `BrowserRouter`, the server must return `index.html` for every route (e.g. `/dashboard`), or a
page refresh gives a 404. `npx serve -s build` does this with `-s` (single-page mode). On Netlify,
add a `_redirects` file (`/* /index.html 200`); Vercel and most SPA hosts have an equivalent rewrite rule.

### Testing note

CRA ships Jest 27, which predates the `package.json` "exports" field used by React Router v7. Two
small, documented settings make it work:

- `package.json` → `jest.moduleNameMapper` maps `react-router/dom` to its CommonJS build.
- `src/setupTests.js` polyfills `TextEncoder` and `TextDecoder`.

Tests wrap `<App />` in a `<MemoryRouter>` (`src/test-utils/renderWithProviders.js`), so any URL can be
tested without a browser.
