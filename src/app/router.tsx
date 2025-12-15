import { createBrowserRouter } from 'react-router-dom';
import { HomePage } from '../pages/HomePage';
import { CatalogPage } from '../pages/CatalogPage';
import { Login } from '../features/auth/Login';
import { Register } from '../features/auth/Register';

export const router = createBrowserRouter([
  { path: '/', element: <HomePage /> },
  { path: '/catalog', element: <CatalogPage /> },
  { path: '/login', element: <Login /> },
  { path: '/register', element: <Register /> },
]);
