import React from 'react'

const LoadingSpinner = ({ size = 'md', message = 'Loading...' }) => {
  const sizeClasses = {
    sm: 'h-6 w-6 border-2',
    md: 'h-10 w-10 border-3',
    lg: 'h-12 w-12 border-4'
  }

  return (
    <div className="flex flex-col items-center justify-center space-y-3">
      <div className={`animate-spin rounded-full border-secondary border-t-transparent ${sizeClasses[size]}`}></div>
      <p className="text-gray-600 text-sm">{message}</p>
    </div>
  )
}

export default LoadingSpinner
