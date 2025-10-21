
import { Link, useLocation } from 'react-router-dom';
import axios from 'axios';

export default function Sidebar({ itemsObj = {}, className = '' }) {
  const location = useLocation();
  const entries = Object.keys(itemsObj).map((k) => ({ key: k, ...itemsObj[k] }));

  const handleLogout = async () => {
    try {
      const token = localStorage.getItem('token');
      const apiUrl = import.meta.env.VITE_API_URL; // <-- use Vite env variable

      await axios.post(
        `${apiUrl}/auth/logout`, // dynamically uses VITE_API_URL
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Remove token and redirect
      localStorage.removeItem('token');
      window.location.href = '/login';
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  return (
    <aside className={`w-56 md:w-64 bg-white border-r border-gray-200 p-4 flex flex-col justify-between ${className}`}>
      <nav>
        {entries.map((it) => {
          const isActive = location.pathname === it.href;
          return (
            <div key={it.key} className="mb-3">
              <Link
                to={it.href}
                className={`block px-3 py-2 rounded hover:bg-gray-100 ${
                  isActive ? 'bg-blue-500 text-white' : 'text-gray-700'
                }`}
              >
                {it.name}
              </Link>
            </div>
          );
        })}
      </nav>
      <div>
        <button
          onClick={handleLogout}
          className="w-full text-left px-3 py-2 rounded hover:bg-red-500 hover:text-white text-red-600 font-medium"
        >
          Logout
        </button>
      </div>
    </aside>
  );
}
