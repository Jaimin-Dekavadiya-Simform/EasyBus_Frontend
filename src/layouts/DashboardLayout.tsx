import { Outlet } from 'react-router-dom';
import { Navbar } from './navbar/Navbar';

export const DashboardLayout = () => {
  return (
    <div className="flex h-screen bg-gray-100">
      <Navbar />

      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
};
