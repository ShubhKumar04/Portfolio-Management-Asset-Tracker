import React, { useState, useEffect } from 'react'

const Alert = ({ type = 'info', message, title, duration = 5000, onClose }) => {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    if (duration) {
      const timer = setTimeout(() => {
        setIsVisible(false)
        onClose?.()
      }, duration)
      return () => clearTimeout(timer)
    }
  }, [duration, onClose])

  if (!isVisible) return null

  const bgColors = {
    success: 'bg-green-50 border-green-200',
    error: 'bg-red-50 border-red-200',
    warning: 'bg-yellow-50 border-yellow-200',
    info: 'bg-blue-50 border-blue-200'
  }

  const textColors = {
    success: 'text-green-800',
    error: 'text-red-800',
    warning: 'text-yellow-800',
    info: 'text-blue-800'
  }

  const iconColors = {
    success: 'text-green-400',
    error: 'text-red-400',
    warning: 'text-yellow-400',
    info: 'text-blue-400'
  }

  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ⓘ'
  }

  return (
    <div className={`border rounded-lg p-4 ${bgColors[type]}`}>
      <div className="flex">
        <div className={`flex-shrink-0 text-lg font-bold ${iconColors[type]}`}>
          {icons[type]}
        </div>
        <div className="ml-3">
          {title && <h3 className={`text-sm font-medium ${textColors[type]}`}>{title}</h3>}
          <p className={`text-sm ${textColors[type]} ${title ? 'mt-1' : ''}`}>{message}</p>
        </div>
        <button
          onClick={() => {
            setIsVisible(false)
            onClose?.()
          }}
          className={`ml-auto flex-shrink-0 text-lg font-bold ${textColors[type]} hover:opacity-75`}
        >
          ×
        </button>
      </div>
    </div>
  )
}

export default Alert
