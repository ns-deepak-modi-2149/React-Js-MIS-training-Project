# TaskBoard — React JS Course Completion Project

> Part of [react-js-training](../README.md) · Assignment 5

A responsive, accessible todo app built with **React 19, Redux Toolkit, React Router v7 and CSS
Modules**. It covers every part of the course-completion assignment: reusable components, local
and lifted state, routing with a dynamic route, Redux, styling, and the optional extras
(complete, search, filter).

| Home | Todo detail (dynamic route) |
|---|---|
| ![Home](docs/screenshots/01-home.png) | ![Detail](docs/screenshots/02-detail.png) |
| **About** | **Mobile** |
| ![About](docs/screenshots/03-about.png) | ![Mobile](docs/screenshots/04-mobile.png) |

## Features

- **Todos.** Add (title, description, category), edit, delete, and mark as completed.
- **Find.** Live search across title and description; filter All / Active / Completed with counts;
  clear completed.
- **Data.** Sample todos come from a mock REST API (`/api/todos.json`), with loading skeletons and
  an error state with retry. Your changes are saved in `localStorage`; "Reset to sample data"
  brings the samples back.
- **Pages.** Home, About, a **dynamic `/todos/:todoId` page**, and a 404 page. The nav highlights
  the active link.
- **Works everywhere.** Responsive from 320px phones to desktop, keyboard and screen-reader
  friendly.

## Getting started

### Prerequisites

- **Node.js 18 or newer** (LTS recommended) and npm. Check with `node -v` and `npm -v`.

### Run it

```bash
git clone https://github.com/<your-username>/react-js-training.git
cd react-js-training/assignment-05-course-completion
npm install
npm start
```

The app opens at **http://localhost:3000**.

### Scripts

| Command | What it does |
|---------|--------------|
| `npm start` | Start the dev server with hot reload |
| `npm test` | Run tests in watch mode |
| `npm run test:ci` | Run all tests once with a coverage report |
| `npm run build` | Create an optimised production build in `build/` |
| `npx serve -s build` | Preview the production build (`-s` makes deep links like `/todos/t1` work) |

### Using the app

1. The sample todos load automatically.
2. Add a todo with the form at the top.
3. Tick **Mark done** to complete a todo. Use the search box and the **All / Active / Completed**
   buttons to find todos.
4. Click a todo's title or **View** to open its page. From there you can mark it completed,
   **Edit**, or **Delete** it.
5. **About** in the menu describes the project. **Reset to sample data** restores the original todos.

## Tech stack

| Concern | Choice |
|---|---|
| UI | React 19 (function components + hooks), Create React App |
| State | Redux Toolkit (`configureStore`, `createSlice`, `createAsyncThunk`, `createSelector`) + React Redux hooks |
| Routing | React Router v7 (`BrowserRouter`, nested layout route, `NavLink`, `useParams`, `useNavigate`) |
| Styling | CSS Modules + global design tokens (CSS variables) |
| Testing | Jest + React Testing Library: 58 tests, about 96% statement coverage |

## Folder structure

```
assignment-05-course-completion/
├── public/
│   ├── api/todos.json            # mock REST API data
│   └── images/*.svg              # category illustrations used by Card
├── docs/
│   ├── IMPLEMENTATION.md         # how each requirement is implemented
│   └── screenshots/
└── src/
    ├── api/todosApi.js           # fetch layer (swap URL for a real backend)
    ├── app/store.js              # configureStore + localStorage persistence
    ├── features/todos/
    │   ├── todosSlice.js         # reducers, async thunk, selectors
    │   └── categories.js
    ├── components/
    │   ├── Card/                 # reusable image + title + description card
    │   ├── CardContainer/        # renders many Cards; loading/error/empty states
    │   ├── TodoForm/             # useState-controlled form + validateTodo.js
    │   ├── TodoList/             # parent: owns todos (Redux), passes props down
    │   ├── TodoFilters/          # search, status filter, clear completed
    │   └── Layout/               # header, NavLink menu, <Outlet/>, footer
    ├── pages/                    # HomePage, AboutPage, TodoDetailPage, NotFoundPage
    ├── hooks/                    # useEnsureTodosLoaded, useDocumentTitle
    ├── routes/paths.js           # route constants + todoPath(id)
    ├── utils/                    # assetUrl, storage helpers
    ├── test-utils/               # renderWithProviders, fixtures
    ├── App.js                    # route table
    ├── index.css                 # tokens, reset, shared .btn/.input
    └── index.js                  # Provider + BrowserRouter
```

Each component folder contains its `.js`, `.module.css` and `.test.js`.

## Requirement checklist

| # | Requirement | Where |
|---|---|---|
| 1 | Reusable `Card` (image, title, description) driven by props | `components/Card` |
| 2 | `CardContainer` renders many Cards from data fetched from an API | `components/CardContainer`, `api/todosApi.js`, `fetchTodos` thunk |
| 3 | `TodoForm` with title & description managed by `useState` | `components/TodoForm` |
| 4 | `TodoList` owns todos; passes them as props to `TodoForm` and `CardContainer` | `components/TodoList` |
| 5 | React Router: home, about, dynamic todo route | `App.js`, `pages/` |
| 6 | Nav menu with active-link highlight | `components/Layout` (`NavLink`) |
| 7 | Redux Toolkit store + todos slice (add, delete, update) | `app/store.js`, `features/todos/todosSlice.js` |
| 8 | `TodoList` uses `useSelector` / `useDispatch` to add, delete, update | `components/TodoList` |
| 9 | CSS Modules, responsive, accessible | every `*.module.css`, `index.css` |
| 10 | Optional: complete, search, filter | Card checkbox, `TodoFilters`, `selectVisibleTodos` |
| 11 | Clear structure, README with run instructions | this file, `docs/` |

Full details: **[docs/IMPLEMENTATION.md](docs/IMPLEMENTATION.md)**

## Deployment

`npm run build` produces static files. Hosts must serve `index.html` for every route so deep
links like `/todos/t1` work:

- **Netlify:** add a `_redirects` file containing `/* /index.html 200`.
- **Vercel:** enable SPA rewrites.

Images and the API path respect `PUBLIC_URL`, so sub-path hosting (e.g. GitHub Pages) works.

## Submission

```bash
cd react-js-training
git add assignment-05-course-completion README.md
git commit -m "Assignment 5: Course completion - TaskBoard todo app"
git tag assignment-5
git push && git push --tags
```

Link to share:

```
https://github.com/<your-username>/react-js-training/tree/main/assignment-05-course-completion
```
