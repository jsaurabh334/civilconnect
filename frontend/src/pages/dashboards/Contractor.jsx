import React from 'react';
import Sidebar from '../../components/Sidebar';

export default function Contractor() {
  const items = {
    home: { name: 'Home', href: '/contractor' },
    shifts: { name: 'Shifts', href: '/shift-register' },
    profile: { name: 'Profile', href: '/contractor/profile' },
  };

  return (
    <div className="flex min-h-screen bg-linear-to-br from-green-200 via-teal-200 to-cyan-200 relative overflow-hidden">
      {/* Decorative radial blobs */}
      <div className="absolute -top-64 -right-64 w-96 h-96 bg-radial-at-tr from-purple-300 via-pink-300 to-pink-400 rounded-full opacity-30 blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-64 -left-64 w-96 h-96 bg-radial-at-bl from-yellow-300 via-red-300 to-orange-300 rounded-full opacity-30 blur-3xl pointer-events-none"></div>

      {/* Sidebar */}
      <Sidebar
        itemsObj={items}
        className="w-64 bg-linear-to-b from-teal-200 via-green-200 to-cyan-200 shadow-lg text-gray-800"
      />

      {/* Main content */}
      <main className="flex-1 p-8 relative z-10">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-6">Contractor Dashboard</h1>
        <p className="text-gray-700 mb-8">Manage your shifts, tasks, and profile here.</p>

        {/* Example cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition duration-300">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Shifts</h2>
            <p className="text-gray-600">View your assigned shifts.</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition duration-300">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Tasks</h2>
            <p className="text-gray-600">Track your tasks and progress.</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition duration-300">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Profile</h2>
            <p className="text-gray-600">Update your personal information.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
