import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'

// Pages
import HomePage from './pages/HomePage'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import AiAgentPage from './pages/AiAgentPage'

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen bg-gray-50">
          <Routes>
            {/* Login Route - No Navbar */}
            <Route path="/login" element={<Login />} />

            {/* Home Route */}
            <Route path="/" element={<HomePage />} />

            {/* Protected Routes - With Navbar */}
            <Route
              path="/dashboard"
              element={
                <>
                  <Navbar />
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                </>
              }
            />

            <Route
              path="/ai-agent"
              element={
                <>
                  <Navbar />
                  <ProtectedRoute>
                    <AiAgentPage />
                  </ProtectedRoute>
                </>
              }
            />

            {/* 404 Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  )
}

export default App

