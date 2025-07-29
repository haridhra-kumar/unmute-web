import React from 'react';
import Navbar from '../components/Navbar';

const Schedule = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-soft-aquamarine">
      <Navbar />
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="bg-white rounded-2xl shadow-lg p-10 flex flex-col items-center">
          <span className="text-4xl mb-3 text-indigo-600">🗓️</span>
          <h1 className="text-2xl font-bold text-indigo-800 mb-2">Schedule your session here</h1>
          <p className="text-gray-500 text-center">[Placeholder for scheduling functionality]</p>
        </div>
      </div>
    </div>
  );
};

export default Schedule; 