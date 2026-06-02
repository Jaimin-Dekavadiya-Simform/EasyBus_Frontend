import { Outlet } from 'react-router-dom';
import { Navbar } from './navbar/Navbar';

export const DashboardLayout = () => {
  return (
    <div className="flex h-screen bg-gray-100">
      <Navbar />
      <div className="flex-1 flex flex-col">
        Header
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
