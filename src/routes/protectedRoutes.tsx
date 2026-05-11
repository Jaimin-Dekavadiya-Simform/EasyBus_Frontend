import { useAppSelector } from '@/hooks/reduxHooks';
import { Navigate, Outlet, useLocation } from 'react-router-dom';

export const ProtectedRoutes = () => {
  const { user, isLoading } = useAppSelector((state) => state.auth);
  const location = useLocation();
  if (isLoading) {
    return <div>Loading Auth...</div>;
  }
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return <Outlet />;
};
