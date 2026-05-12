import { LoginForm } from '@/pages/LoginUser';
import { createBrowserRouter } from 'react-router-dom';
import { ProtectedRoutes } from './protectedRoutes';
import { Home } from '@/pages/Home';

export const router = createBrowserRouter([
  { path: '/', element: <ProtectedRoutes />, children: [{ element: <Home /> }] },
  { path: '/login', element: <LoginForm /> },
]);
