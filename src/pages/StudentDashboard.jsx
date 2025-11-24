import React, { useState } from 'react';
import TopicCard from '../components/TopicCard';

const StudentDashboard = () => {
  const [assignments, setAssignments] = useState([
    { id: 1, title: 'React Fundamentals', description: 'Build a simple counter app.', dueDate: '2023-11-30', status: 'Pending' },
    { id: 2, title: 'CSS Grid Layout', description: 'Create a responsive photo gallery.', dueDate: '2023-11-25', status: 'Graded', grade: 85, feedback: 'Good work on the responsiveness!' },
    { id: 3, title: 'API Integration', description: 'Fetch data from a public API.', dueDate: '2023-12-10', status: 'In Progress' },
  ]);

  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [submissionText, setSubmissionText] = useState('');

  const handleAction = (assignment) => {
    setSelectedAssignment(assignment);
  };

  const handleSubmitWork = (e) => {
    e.preventDefault();
    // Mock submission
    const updatedAssignments = assignments.map(a => 
      a.id === selectedAssignment.id ? { ...a, status: 'In Progress' } : a
    );
    setAssignments(updatedAssignments);
    setSelectedAssignment(null);
    setSubmissionText('');
    alert('Work submitted successfully!');
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">My Assignments</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {assignments.map(assignment => (
          <TopicCard 
            key={assignment.id} 
            topic={assignment} 
            role="student" 
            onAction={handleAction} 
          />
        ))}
      </div>

      {/* Submission/Details Modal */}
      {selectedAssignment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white rounded-lg p-8 w-full max-w-lg">
            <h2 className="text-2xl font-bold mb-2">{selectedAssignment.title}</h2>
            <p className="text-gray-600 mb-4">{selectedAssignment.description}</p>
            
            {selectedAssignment.status === 'Graded' ? (
              <div className="bg-green-50 p-4 rounded-md border border-green-200 mb-6">
                <h3 className="font-bold text-green-800 mb-2">Feedback & Grade</h3>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-700">Grade:</span>
                  <span className="text-2xl font-bold text-green-600">{selectedAssignment.grade}/100</span>
                </div>
                <p className="text-gray-700 italic">"{selectedAssignment.feedback}"</p>
              </div>
            ) : (
              <form onSubmit={handleSubmitWork} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Submission Link / Text</label>
                  <textarea 
                    required
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                    rows="4"
                    placeholder="Paste your GitHub link or answer here..."
                    value={submissionText}
                    onChange={(e) => setSubmissionText(e.target.value)}
                  />
                </div>
                <div className="flex justify-end space-x-3 mt-6">
                  <button 
                    type="button"
                    onClick={() => setSelectedAssignment(null)}
                    className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300"
                  >
                    Close
                  </button>
                  <button 
                    type="submit"
                    className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
                  >
                    Submit Work
                  </button>
                </div>
              </form>
            )}
            
            {selectedAssignment.status === 'Graded' && (
               <div className="flex justify-end mt-4">
                  <button 
                    onClick={() => setSelectedAssignment(null)}
                    className="bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300"
                  >
                    Close
                  </button>
               </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;
