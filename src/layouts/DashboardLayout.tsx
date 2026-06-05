import { Outlet } from 'react-router-dom';
import { Navbar } from './navbar/Navbar';

export const DashboardLayout = () => {
  return (
    <div className="flex h-[100vh] bg-gray-100">
      <Navbar />
      <main className="flex-1 p-2">
        <Outlet />
      </main>
    </div>
  );
};
