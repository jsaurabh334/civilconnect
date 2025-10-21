import React, { useState } from 'react';
import { getToken } from '../utils/auth';
import axios from 'axios';

export default function ShiftRegister() {
  const [title, setTitle] = useState('');
  const [start, setStart] = useState('');
  const [end, setEnd] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      const apiUrl = import.meta.env.VITE_API_URL;
      await axios.post(
        `${apiUrl}/shifts`,
        { title, startTime: new Date(start), endTime: new Date(end) },
        { headers: { Authorization: `Bearer ${getToken()}` } }
      );

      alert('Shift created successfully!');
      setTitle('');
      setStart('');
      setEnd('');
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Error creating shift';
      alert(message);
    }
  };

  return (
    <div className="flex justify-center min-h-screen bg-linear-to-br from-yellow-200 via-pink-200 to-purple-200 relative overflow-hidden p-6">
      {/* Decorative blobs */}
      <div className="absolute -top-64 -right-64 w-96 h-96 bg-radial-at-tr from-orange-300 via-pink-300 to-purple-300 rounded-full opacity-30 blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-64 -left-64 w-96 h-96 bg-radial-at-bl from-cyan-300 via-blue-300 to-indigo-300 rounded-full opacity-30 blur-3xl pointer-events-none"></div>

      <form
        onSubmit={submit}
        className="relative bg-white rounded-2xl shadow-2xl p-10 w-full max-w-lg z-10"
      >
        <h2 className="text-3xl font-extrabold mb-8 text-gray-900 text-center">Shift Register</h2>

        <div className="mb-6">
          <label className="block text-gray-700 mb-2 font-medium">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition duration-200"
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 mb-2 font-medium">Start Time</label>
          <input
            type="datetime-local"
            value={start}
            onChange={(e) => setStart(e.target.value)}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition duration-200"
          />
        </div>

        <div className="mb-8">
          <label className="block text-gray-700 mb-2 font-medium">End Time</label>
          <input
            type="datetime-local"
            value={end}
            onChange={(e) => setEnd(e.target.value)}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition duration-200"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-linear-to-r from-blue-400 to-indigo-500 text-white font-semibold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
        >
          Create Shift
        </button>
      </form>
    </div>
  );
}
