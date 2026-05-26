import { authenticateUser } from '@/modules/auth/auth.service';
import { useAppDispatch, useAppSelector } from '@/hooks/reduxHooks';
import { useEffect } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { UserRoles } from '@/modules/auth/auth.types';

export const ProtectedRoutes = ({ allowedRoles }: { allowedRoles: UserRoles[] }) => {
  const { user, isInitialized } = useAppSelector((state) => state.auth);
  const location = useLocation();
  const dispatch = useAppDispatch();
  useEffect(() => {
    if (!isInitialized) {
      dispatch(authenticateUser());
    }
  }, [isInitialized, dispatch]);
  if (!isInitialized) {
    return <div>Loading Auth...</div>;
  }
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  if (!allowedRoles.includes(user?.role)) {
    return <Navigate to="/unauthorized" state={{ from: location }} replace />;
  }
  return <Outlet />;
};
