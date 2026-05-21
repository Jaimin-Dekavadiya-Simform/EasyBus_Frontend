import { LoginPage } from '@/pages/auth/LoginUser';
import { createBrowserRouter } from 'react-router-dom';
import { ProtectedRoutes } from './protectedRoutes';
import { SignUpPage } from '@/pages/auth/SignupUser';
import { VerifyEmailPage } from '@/pages/auth/VerifyEmailPage';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { UserRoles } from '@/modules/auth/auth.types';
import { ProfilePage } from '@/pages/common/ProfilePage';
import { PassengerDashboard } from '@/pages/passenger/PassengerDashboard';
import { UnauthorizedPage } from '@/pages/auth/Unauthorized';
import { NotFoundPage } from '@/pages/NotFound';
import { ConductorDashboard } from '@/pages/conductor/ConductorDashboard';
import { RoleRedirect } from './redirector';
import { OrgAdminDashboard } from '@/pages/org-admin/OrgAdminDashboard';

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <SignUpPage /> },
  { path: '/verifyEmail', element: <VerifyEmailPage /> },
  { path: '/', element: <RoleRedirect /> },
  {
    element: <DashboardLayout />,
    children: [
      {
        element: <ProtectedRoutes allowedRoles={Object.values(UserRoles)} />,
        children: [{ path: '/profile', element: <ProfilePage /> }],
      },
      {
        path: '/passenger',
        element: <ProtectedRoutes allowedRoles={[UserRoles.PASSENGER]} />,
        children: [{ path: 'dashboard', element: <PassengerDashboard /> }],
      },
      {
        path: '/conductor',
        element: <ProtectedRoutes allowedRoles={[UserRoles.CONDUCTOR]} />,
        children: [{ path: 'dashboard', element: <ConductorDashboard /> }],
      },
      {
        path: '/org-admin',
        element: <ProtectedRoutes allowedRoles={[UserRoles.ORG_ADMIN]} />,
        children: [{ path: 'dashboard', element: <OrgAdminDashboard /> }],
      },
    ],
  },
  { path: '/unauthorized', element: <UnauthorizedPage /> },
  { path: '*', element: <NotFoundPage /> },
]);
