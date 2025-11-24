import React from 'react';
import { Outlet } from 'react-router';
import Sidebar from '../components/Sidebar';
import { FaBars } from 'react-icons/fa';

const DashboardLayout = ({ role }) => {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-20 bg-black bg-opacity-50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-30 transform lg:relative lg:translate-x-0 transition duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <Sidebar role={role} />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="flex items-center justify-between lg:hidden px-6 py-4 bg-white border-b border-gray-200">
            <button onClick={() => setSidebarOpen(true)} className="text-gray-500 focus:outline-none">
              <FaBars className="h-6 w-6" />
            </button>
            <span className="text-lg font-semibold text-gray-700">Dashboard</span>
        </header>

        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
