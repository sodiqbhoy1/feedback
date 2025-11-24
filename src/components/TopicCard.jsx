import React from 'react';
import { FaCalendarAlt, FaCheckCircle, FaClock } from 'react-icons/fa';

const TopicCard = ({ topic, role, onAction }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Graded': return 'text-green-600 bg-green-100';
      case 'In Progress': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300 border border-gray-200">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-gray-800">{topic.title}</h3>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(topic.status)}`}>
          {topic.status}
        </span>
      </div>
      <p className="text-gray-600 mb-4 line-clamp-2">{topic.description}</p>
      
      <div className="flex items-center text-sm text-gray-500 mb-6">
        <FaCalendarAlt className="mr-2" />
        <span>Due: {topic.dueDate}</span>
      </div>

      <div className="border-t pt-4">
        {role === 'student' ? (
          <button 
            onClick={() => onAction(topic)}
            className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition-colors flex items-center justify-center"
          >
            {topic.status === 'Graded' ? 'View Feedback' : 'View Assignment'}
          </button>
        ) : (
          <button 
            onClick={() => onAction(topic)}
            className="w-full bg-white border border-indigo-600 text-indigo-600 py-2 rounded-md hover:bg-indigo-50 transition-colors"
          >
            View Submissions
          </button>
        )}
      </div>
    </div>
  );
};

export default TopicCard;
