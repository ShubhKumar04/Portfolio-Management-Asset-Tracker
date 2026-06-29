import React from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, logout, isAuthenticated } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="bg-primary text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="text-2xl font-bold text-secondary">💼</div>
            <span className="ml-3 text-xl font-semibold">Wealth Management AI</span>
          </div>

          {/* Navigation Links */}
          {isAuthenticated && (
            <div className="flex items-center space-x-6">
              <button
                onClick={() => navigate('/dashboard')}
                className={`text-sm font-medium transition ${
                  location.pathname === '/dashboard'
                    ? 'text-secondary'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => navigate('/ai-agent')}
                className={`text-sm font-medium transition ${
                  location.pathname === '/ai-agent'
                    ? 'text-secondary'
                    : 'text-gray-300 hover:text-white'
                }`}
              >
                AI Agent
              </button>
            </div>
          )}

          {/* User Info & Logout */}
          {isAuthenticated ? (
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-300">
                Welcome, <span className="font-semibold text-white">{user?.username || 'User'}</span>
              </span>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-sm font-medium transition"
              >
                Logout
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
