# Assignment 3 — Events, Forms & React Router

> Part of [react-js-training](../README.md)

A small single-page app with event handlers, a controlled login form with validation, and
React Router navigation between Home, Login and a protected Dashboard.

| Home | Login (validation) |
|---|---|
| ![Home](docs/screenshots/01-home.png) | ![Login](docs/screenshots/02-login-validation.png) |
| **Dashboard (protected)** | **Events** |
| ![Dashboard](docs/screenshots/03-dashboard.png) | ![Events](docs/screenshots/04-events.png) |

## Assessment coverage

| Part | Task | Where to find it |
|------|------|------------------|
| 1 | 1. Event handling explained; DOM vs React events | [docs/01-event-handling.md](docs/01-event-handling.md) · live demos on `/events` |
| 1 | 2. `ButtonComponent` logs a message on click | `src/components/ButtonComponent/ButtonComponent.js` |
| 2 | 3. Controlled vs uncontrolled components | [docs/02-forms.md](docs/02-forms.md) |
| 2 | 4. `LoginForm` with username & password in state | `src/components/LoginForm/LoginForm.js` |
| 3 | 5. Purpose & benefits of React Router | [docs/03-routing.md](docs/03-routing.md#task-5-introduction-to-react-router) |
| 3 | 6. Install React Router; Home, Login, Dashboard routes | `src/App.js` · `src/index.js` |
| 4 | 7. Links Home → Login → Dashboard, smooth navigation | `src/pages/HomePage.js` · `src/pages/LoginPage.js` · `src/components/Layout/Layout.js` |
| 5 | 8. GitHub submission | [Submission](#submission) below |

## Getting started

```bash
git clone https://github.com/<your-username>/react-js-training.git
cd react-js-training/assignment-03-events-forms-routing
npm install
npm start          # http://localhost:3000
```

**Demo logins** (mock auth, no backend): `deepak` / `react@123` and `admin` / `admin@123`

| Script | What it does |
|--------|--------------|
| `npm start` | Dev server with hot reload |
| `npm test` | Jest + React Testing Library in watch mode |
| `npm run test:ci` | All tests once, with coverage |
| `npm run build` | Production build in `build/` (serve with `npx serve -s build`) |

## Routes

| Path | Page | Access |
|------|------|--------|
| `/` | Home | Public |
| `/login` | Login (`LoginForm`) | Public; shows "You're signed in" when logged in |
| `/dashboard` | Dashboard | **Protected**: redirects to `/login`, then back after sign-in. Lazy-loaded |
| `/events` | Event handling (`ButtonComponent` + more patterns) | Public |
| `*` | 404 Not Found | Public |

## Project structure

```
assignment-03-events-forms-routing/
├── docs/                          # Written answers + screenshots
└── src/
    ├── components/
    │   ├── ButtonComponent/       # onClick → console.log (Part 1)
    │   ├── EventPlayground/       # arguments, preventDefault, bubbling, keyboard
    │   ├── LoginForm/             # controlled form + validate.js (Part 2)
    │   ├── Layout/                # header, NavLink nav, <Outlet/>, Suspense
    │   ├── ProtectedRoute/        # auth guard with <Navigate>
    │   └── SectionCard/
    ├── pages/                     # HomePage, LoginPage, DashboardPage, EventsPage, NotFoundPage
    ├── context/AuthContext.js     # mock login/logout, session persistence
    ├── hooks/useDocumentTitle.js
    ├── routes/paths.js            # route path constants
    ├── test-utils/                # renderWithProviders (MemoryRouter + AuthProvider)
    ├── App.js                     # <Routes> configuration
    └── index.js                   # <BrowserRouter>
```

## Highlights

- **Fully controlled form.** One generic `onChange` handler, validation on blur and on submit,
  focus moved to the first error, show/hide password, "remember me", loading and error states,
  and accessible error messages.
- **Clean separation.** `LoginForm` only collects and validates; `LoginPage` handles auth and navigation.
- **Protected route with return-to.** Unauthenticated visits to `/dashboard` redirect to login,
  then come back to the page originally requested.
- **Smooth navigation.** Persistent layout, `NavLink` active states, scroll-to-top, per-page titles,
  lazy-loaded dashboard, and `replace` redirects so the Back button behaves.
- **27 tests across 5 suites, about 96% statement coverage.** These include end-to-end style routing
  journeys: Home → Login → Dashboard, guard redirect, wrong password, remember-me, logout, and 404.

## Testing

```bash
npm run test:ci
```

| Suite | Covers |
|-------|--------|
| `ButtonComponent.test.js` | `console.log` called with the message & event details; on-screen log capped at 5 |
| `EventPlayground.test.js` | arguments, preventDefault, stopPropagation on/off, keyboard Enter |
| `validate.test.js` | all validation rules |
| `LoginForm.test.js` | controlled inputs, submit validation + focus, blur validation, password toggle, loading, error |
| `App.test.js` | routes, active links, Home → Login → Dashboard, guard + return-to, bad credentials, remember-me, logout, 404 |

## Submission

```bash
cd react-js-training
git add assignment-03-events-forms-routing README.md
git commit -m "Assignment 3: Event handling, forms and React Router"
git tag assignment-3
git push && git push --tags
```

Link to share:

```
https://github.com/<your-username>/react-js-training/tree/main/assignment-03-events-forms-routing
```
