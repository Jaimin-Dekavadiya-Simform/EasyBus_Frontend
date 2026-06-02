import { createBrowserRouter } from 'react-router-dom';
import { LoginPage } from '@/pages/auth/LoginUser';
import { SignUpPage } from '@/pages/auth/SignupUser';
import { VerifyEmailPage } from '@/pages/auth/VerifyEmailPage';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { UnauthorizedPage } from '@/pages/auth/Unauthorized';
import { NotFoundPage } from '@/pages/NotFound';
import { RoleRedirect } from './Redirector';
import { RoleGuard } from './RoleGuard';
import { protectedRouteConfig } from './RouterConfig';
import { AuthGuard } from './AuthGuard';

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <SignUpPage /> },
  { path: '/verifyEmail', element: <VerifyEmailPage /> },
  { path: '/', element: <RoleRedirect /> },

  {
    element: <AuthGuard />,
    children: [
      {
        element: <DashboardLayout />,
        children: protectedRouteConfig.map((route) => ({
          path: route.path,
          element: <RoleGuard allowedRoles={route.allowedRoles}>{route.element}</RoleGuard>,
        })),
      },
    ],
  },

  { path: '/unauthorized', element: <UnauthorizedPage /> },
  { path: '*', element: <NotFoundPage /> },
]);
