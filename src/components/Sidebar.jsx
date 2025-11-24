import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { FaChalkboardTeacher, FaUserGraduate, FaSignOutAlt, FaBook, FaChartLine } from 'react-icons/fa';

const Sidebar = ({ role }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    // Implement logout logic here
    navigate('/');
  };

  const isActive = (path) => {
    return location.pathname === path ? 'bg-indigo-800 text-white' : 'text-indigo-100 hover:bg-indigo-600';
  };

  return (
    <div className="flex flex-col w-64 bg-indigo-700 h-screen text-white transition-all duration-300">
      <div className="flex items-center justify-center h-16 border-b border-indigo-600">
        <span className="text-2xl font-bold">Dashboard</span>
      </div>
      <div className="flex flex-col flex-1 overflow-y-auto">
        <nav className="flex-1 px-2 py-4 space-y-2">
          {role === 'lecturer' && (
            <>
              <Link to="/dashboard/lecturer" className={`flex items-center px-4 py-2 rounded-md transition-colors ${isActive('/dashboard/lecturer')}`}>
                <FaChalkboardTeacher className="mr-3" />
                Overview
              </Link>
              <Link to="/dashboard/lecturer/create-topic" className={`flex items-center px-4 py-2 rounded-md transition-colors ${isActive('/dashboard/lecturer/create-topic')}`}>
                <FaBook className="mr-3" />
                Create Topic
              </Link>
            </>
          )}
          {role === 'student' && (
            <>
              <Link to="/dashboard/student" className={`flex items-center px-4 py-2 rounded-md transition-colors ${isActive('/dashboard/student')}`}>
                <FaUserGraduate className="mr-3" />
                My Tasks
              </Link>
              <Link to="/dashboard/student/grades" className={`flex items-center px-4 py-2 rounded-md transition-colors ${isActive('/dashboard/student/grades')}`}>
                <FaChartLine className="mr-3" />
                Grades
              </Link>
            </>
          )}
        </nav>
        <div className="p-4 border-t border-indigo-600">
          <button onClick={handleLogout} className="flex items-center w-full px-4 py-2 text-indigo-100 hover:bg-indigo-600 rounded-md transition-colors">
            <FaSignOutAlt className="mr-3" />
            Sign Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
