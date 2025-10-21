import React from 'react';
import Sidebar from '../../components/Sidebar';

export default function Supervisor() {
  const items = {
    home: { name: 'Home', href: '/supervisor' },
    shifts: { name: 'Shifts', href: '/shift-register' },
    reports: { name: 'Reports', href: '/supervisor/reports' },
  };

  return (
    <div className="flex min-h-screen bg-linear-to-br from-purple-200 via-pink-200 to-pink-100 relative overflow-hidden">
      {/* Decorative radial blobs */}
      <div className="absolute -top-64 -right-64 w-96 h-96 bg-radial-at-tr from-indigo-300 via-purple-300 to-pink-300 rounded-full opacity-30 blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-64 -left-64 w-96 h-96 bg-radial-at-bl from-yellow-300 via-orange-300 to-red-300 rounded-full opacity-30 blur-3xl pointer-events-none"></div>

      {/* Sidebar */}
      <Sidebar
        itemsObj={items}
        className="w-64 bg-linear-to-b from-purple-200 via-pink-200 to-pink-100 shadow-lg text-gray-800"
      />

      {/* Main content */}
      <main className="flex-1 p-8 relative z-10">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-6">Supervisor Dashboard</h1>
        <p className="text-gray-700 mb-8">Monitor shifts, track progress, and generate reports.</p>

        {/* Example cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition duration-300">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Shifts</h2>
            <p className="text-gray-600">View and manage supervisor-assigned shifts.</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition duration-300">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Tasks</h2>
            <p className="text-gray-600">Monitor task progress and completion.</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition duration-300">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Reports</h2>
            <p className="text-gray-600">Generate and review reports for your team.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
