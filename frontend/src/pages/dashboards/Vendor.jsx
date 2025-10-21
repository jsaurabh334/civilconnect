import React from 'react';
import Sidebar from '../../components/Sidebar';

export default function Vendor() {
  const items = {
    home: { name: 'Home', href: '/vendor' },
    orders: { name: 'Orders', href: '/vendor/orders' },
    profile: { name: 'Profile', href: '/vendor/profile' },
  };

  return (
    <div className="flex min-h-screen bg-linear-to-br from-yellow-200 via-pink-200 to-purple-200 relative overflow-hidden">
      {/* Decorative radial blobs */}
      <div className="absolute -top-64 -right-64 w-96 h-96 bg-radial-at-tr from-orange-300 via-pink-300 to-purple-300 rounded-full opacity-30 blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-64 -left-64 w-96 h-96 bg-radial-at-bl from-cyan-300 via-blue-300 to-indigo-300 rounded-full opacity-30 blur-3xl pointer-events-none"></div>

      {/* Sidebar */}
      <Sidebar
        itemsObj={items}
        className="w-64 bg-linear-to-b from-yellow-200 via-pink-200 to-purple-200 shadow-lg text-gray-800"
      />

      {/* Main content */}
      <main className="flex-1 p-8 relative z-10">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-6">Vendor Dashboard</h1>
        <p className="text-gray-700 mb-8">Manage orders, update profile, and track your sales.</p>

        {/* Example cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition duration-300">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Orders</h2>
            <p className="text-gray-600">View and manage your incoming orders efficiently.</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition duration-300">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Inventory</h2>
            <p className="text-gray-600">Keep track of your products and stock levels.</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition duration-300">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Profile</h2>
            <p className="text-gray-600">Update your vendor details and contact information.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
