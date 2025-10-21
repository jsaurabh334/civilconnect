import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('contractor')
  const nav = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    try {
      const apiUrl = import.meta.env.VITE_API_URL
      await axios.post(`${apiUrl}/auth/register`, { name, email, password, role })
      alert('User registered successfully!')
      nav('/login')
    } catch (err) {
      const message = err.response?.data?.message || err.message || 'Registration failed'
      alert(message)
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-blue-200 via-indigo-200 to-purple-200">
      <form
        onSubmit={submit}
        className="relative bg-white rounded-2xl shadow-2xl p-10 w-full max-w-md overflow-hidden"
      >
        {/* Decorative gradient overlays */}
        <div className="absolute -top-20 -right-20 w-60 h-60 bg-linear-to-tr from-purple-400 to-pink-400 rounded-full opacity-30 blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-linear-to-tr from-yellow-400 to-red-400 rounded-full opacity-30 blur-3xl pointer-events-none"></div>

        <h2 className="text-3xl font-extrabold mb-8 text-gray-900 text-center">Create Account</h2>

        <div className="mb-4">
          <label className="block text-gray-700 mb-2 font-medium">Name</label>
          <input
            value={name}
            onChange={e => setName(e.target.value)}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 mb-2 font-medium">Email</label>
          <input
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
          />
        </div>

        <div className="mb-4">
          <label className="block text-gray-700 mb-2 font-medium">Password</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
          />
        </div>

        <div className="mb-6">
          <label className="block text-gray-700 mb-2 font-medium">Role</label>
          <select
            value={role}
            onChange={e => setRole(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
          >
            <option value="admin">Admin</option>
            <option value="contractor">Contractor</option>
            <option value="vendor">Vendor</option>
            <option value="supervisor">Supervisor</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-linear-to-r from-blue-500 to-indigo-600 hover:from-indigo-600 hover:to-blue-500 text-white font-semibold py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
        >
          Register
        </button>

        <p className="mt-6 text-center text-gray-500 text-sm">
          Already have an account? <a href="/login" className="text-indigo-600 font-medium hover:underline">Login</a>
        </p>
      </form>
    </div>
  )
}
