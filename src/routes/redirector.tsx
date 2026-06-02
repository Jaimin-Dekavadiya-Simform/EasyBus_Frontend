import { Navigate, useLocation } from 'react-router-dom';
import { UserRoles } from '@/modules/auth/auth.types';
import { useAppDispatch, useAppSelector } from '@/hooks/reduxHooks';
import { useEffect } from 'react';
import { authenticateUser } from '@/modules/auth/auth.service';

export const RoleRedirect = () => {
  const { user, isInitialized } = useAppSelector((state) => state.auth);
  const location = useLocation();
  const dispatch = useAppDispatch();
  useEffect(() => {
    if (!isInitialized) {
      dispatch(authenticateUser());
    }
  }, [isInitialized, dispatch]);
  if (!isInitialized) {
    return <div>Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  switch (user.role) {
    case UserRoles.ORG_ADMIN:
      return <Navigate to="/org-admin/dashboard" replace />;

    case UserRoles.CONDUCTOR:
      return <Navigate to="/conductor/dashboard" replace />;

    case UserRoles.PASSENGER:
      return <Navigate to="/passenger/dashboard" replace />;

    default:
      return <Navigate to="/unauthorized" replace />;
  }
};
