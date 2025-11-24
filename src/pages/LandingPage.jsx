import React from 'react';
import { Link } from 'react-router';
import Navbar from '../components/Navbar';
import { FaChalkboardTeacher, FaUserGraduate, FaCheckCircle } from 'react-icons/fa';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-16">
      <Navbar />
      
      {/* Hero Section */}
      <div className="bg-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
            Master Your Coursework
          </h1>
          <p className="text-xl md:text-2xl text-indigo-200 mb-8 max-w-3xl mx-auto">
            A streamlined platform for lecturers to track progress and students to submit assignments with ease.
          </p>
          <div className="flex justify-center space-x-4">
            <Link to="/signup" className="bg-white text-indigo-700 hover:bg-gray-100 px-8 py-3 rounded-md text-lg font-bold shadow-lg transition duration-300">
              Get Started
            </Link>
            <Link to="/signin" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-indigo-700 px-8 py-3 rounded-md text-lg font-bold transition duration-300">
              Sign In
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900">Tailored for Education</h2>
          <p className="mt-4 text-lg text-gray-500">Everything you need to manage course progress effectively.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Lecturer Features */}
          <div className="bg-white p-8 rounded-lg shadow-lg border-t-4 border-indigo-600">
            <div className="flex items-center mb-6">
              <div className="bg-indigo-100 p-3 rounded-full mr-4">
                <FaChalkboardTeacher className="h-8 w-8 text-indigo-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">For Lecturers</h3>
            </div>
            <ul className="space-y-4">
              <li className="flex items-start">
                <FaCheckCircle className="h-6 w-6 text-green-500 mr-2 flex-shrink-0" />
                <span className="text-gray-600">Create and manage course topics and assignments easily.</span>
              </li>
              <li className="flex items-start">
                <FaCheckCircle className="h-6 w-6 text-green-500 mr-2 flex-shrink-0" />
                <span className="text-gray-600">Track student progress with aggregated dashboards.</span>
              </li>
              <li className="flex items-start">
                <FaCheckCircle className="h-6 w-6 text-green-500 mr-2 flex-shrink-0" />
                <span className="text-gray-600">Provide detailed feedback and numerical ratings.</span>
              </li>
            </ul>
          </div>

          {/* Student Features */}
          <div className="bg-white p-8 rounded-lg shadow-lg border-t-4 border-green-500">
            <div className="flex items-center mb-6">
              <div className="bg-green-100 p-3 rounded-full mr-4">
                <FaUserGraduate className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">For Students</h3>
            </div>
            <ul className="space-y-4">
              <li className="flex items-start">
                <FaCheckCircle className="h-6 w-6 text-green-500 mr-2 flex-shrink-0" />
                <span className="text-gray-600">View all assigned topics and deadlines in one place.</span>
              </li>
              <li className="flex items-start">
                <FaCheckCircle className="h-6 w-6 text-green-500 mr-2 flex-shrink-0" />
                <span className="text-gray-600">Submit work directly through the platform.</span>
              </li>
              <li className="flex items-start">
                <FaCheckCircle className="h-6 w-6 text-green-500 mr-2 flex-shrink-0" />
                <span className="text-gray-600">Access historical grades and lecturer feedback instantly.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
