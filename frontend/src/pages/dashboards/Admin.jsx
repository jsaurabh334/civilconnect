import React from 'react';
import Sidebar from '../../components/Sidebar';

export default function Admin() {
  const items = {
    home: { name: 'Home', href: '/admin' },
    shifts: { name: 'Shifts', href: '/shift-register' },
    about: { name: 'About', href: '/admin/about' },
  };

  return (
    <div className="flex min-h-screen bg-linear-to-br from-blue-200 via-indigo-200 to-purple-200 relative overflow-hidden">
      {/* Decorative radial blobs */}
      <div className="absolute -top-64 -right-64 w-96 h-96 bg-radial-at-tr from-purple-300 via-pink-300 to-pink-400 rounded-full opacity-30 blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-64 -left-64 w-96 h-96 bg-radial-at-bl from-yellow-300 via-red-300 to-orange-300 rounded-full opacity-30 blur-3xl pointer-events-none"></div>

      {/* Sidebar */}
      <Sidebar
        itemsObj={items}
        className="w-64 bg-linear-to-b from-indigo-200 via-purple-200 to-pink-200 shadow-lg text-gray-800"
      />

      {/* Main content */}
      <main className="flex-1 p-8 relative z-10">
        {/* Dashboard header */}
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-6">Admin Dashboard</h1>
          <p className="text-gray-700 mb-8">Manage users, shifts, and system settings here.</p>

          {/* Example cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition duration-300">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">Users</h2>
              <p className="text-gray-600">Manage registered users and roles.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition duration-300">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">Shifts</h2>
              <p className="text-gray-600">View and assign shifts.</p>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition duration-300">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">Reports</h2>
              <p className="text-gray-600">Generate reports for admins and contractors.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

// import React from 'react';
// import Sidebar from '../../components/Sidebar';

// export default function Admin() {
//   const items = {
//     home: { name: 'Home', href: '/admin' },
//     shifts: { name: 'Shifts', href: '/shift-register' },
//     about: { name: 'About', href: '/admin/about' },
//   };

//   return (
//     <div className="flex min-h-screen bg-gray-100">
//       {/* Sidebar */}
//       <Sidebar itemsObj={items} className="w-64 bg-white shadow-md" />

//       {/* Main content */}
//       <main className="flex-1 p-6">
//         <h1 className="text-3xl font-bold text-gray-800 mb-4">Admin Dashboard</h1>
//         <p className="text-gray-600">Admin content here</p>
//       </main>
//     </div>
//   );
// }
