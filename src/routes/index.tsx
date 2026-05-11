import { LoginUser } from '@/features/auth/LoginUser';
import { createBrowserRouter } from 'react-router-dom';
import { ProtectedRoutes } from './protectedRoutes';
import { Home } from '@/pages/Home';

export const router = createBrowserRouter([
  { path: '/', element: <ProtectedRoutes />, children: [{ element: <Home /> }] },
  { path: '/login', element: <LoginUser /> },
]);
