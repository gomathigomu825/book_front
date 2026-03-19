import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-secondary-50">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 md:px-6">
        <Outlet />
      </main>
      <footer className="mt-auto py-8 text-center text-sm text-secondary-400">
        &copy; 2026 BookBank System. All rights reserved.
      </footer>
    </div>
  );
};

export default MainLayout;
