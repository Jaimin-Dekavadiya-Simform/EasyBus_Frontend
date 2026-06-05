import { useAppSelector } from '@/hooks/reduxHooks';
import { Navigate, useLocation } from 'react-router-dom';
import { UserRoles } from '@/modules/auth/auth.types';
export const RoleGuard = ({
  allowedRoles,
  children,
}: {
  allowedRoles: UserRoles[];
  children: React.ReactNode;
}) => {
  const { user } = useAppSelector((state) => state.auth);
  const location = useLocation();
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" state={{ from: location }} replace />;
  }
  return <>{children}</>;
};
