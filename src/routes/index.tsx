import { LoginPage } from '@/pages/LoginUser';
import { createBrowserRouter } from 'react-router-dom';
import { ProtectedRoutes } from './protectedRoutes';
import { Home } from '@/pages/Home';
import { SignUpPage } from '@/pages/SignupUser';
import { VerifyEmailPage } from '@/pages/VerifyEmailPage';

export const router = createBrowserRouter([
  { path: '/', element: <ProtectedRoutes />, children: [{ element: <Home /> }] },
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <SignUpPage /> },
  { path: '/verifyEmail', element: <VerifyEmailPage /> },
]);
