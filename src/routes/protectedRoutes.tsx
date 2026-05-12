import { authenticateUser } from '@/features/auth/authSlice';
import { useAppDispatch, useAppSelector } from '@/hooks/reduxHooks';
import { useEffect } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';

export const ProtectedRoutes = () => {
  const { user, isInitialized } = useAppSelector((state) => state.auth);
  const location = useLocation();
  const dispatch = useAppDispatch();
  useEffect(() => {
    if (!isInitialized) {
      dispatch(authenticateUser());
    }
  });
  if (!isInitialized) {
    return <div>Loading Auth...</div>;
  }
  console.log('store', user);
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return <Outlet />;
};
