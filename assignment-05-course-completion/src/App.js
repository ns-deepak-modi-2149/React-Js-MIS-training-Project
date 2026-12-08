import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import TodoDetailPage from './pages/TodoDetailPage';
import NotFoundPage from './pages/NotFoundPage';
import { PATHS } from './routes/paths';

/**
 * Route configuration (Part 3, Task 5).
 *
 *   /               → HomePage        (TodoList)
 *   /about          → AboutPage
 *   /todos/:todoId  → TodoDetailPage  (dynamic route)
 *   *               → NotFoundPage
 */
function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path={PATHS.ABOUT} element={<AboutPage />} />
        <Route path={PATHS.TODO} element={<TodoDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
