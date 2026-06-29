import React, { useState, useRef, useEffect } from 'react'
import axiosInstance from '../api/axiosConfig'
import LoadingSpinner from './LoadingSpinner'

const AiChat = ({ portfolioId = 1 }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      text: 'Hello! I am your AI financial advisor. Ask me anything about your portfolio, market trends, or investment strategies.',
      timestamp: new Date()
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (e) => {
    e.preventDefault()

    if (!input.trim()) return

    // Add user message
    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: input,
      timestamp: new Date()
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const response = await axiosInstance.post('/portfolio/ai/chat', {
        portfolioId,
        prompt: input
      })

      console.log('AI Response:', response.data)

      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        text: response.data.reply || response.data.message || 'I apologize, but I could not process your request.',
        timestamp: new Date()
      }

      setMessages((prev) => [...prev, botMessage])
    } catch (error) {
      console.error('AI Chat Error:', error)
      const errorMessage = {
        id: Date.now() + 1,
        type: 'bot',
        text: `Error: ${error.response?.data?.message || error.response?.data?.reply || error.message || 'Failed to get response from AI agent'}`,
        timestamp: new Date()
      }

      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-full bg-white rounded-xl shadow-md overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-secondary to-blue-600 text-white p-4">
        <h3 className="text-lg font-bold">AI Financial Advisor</h3>
        <p className="text-blue-100 text-sm">Powered by Advanced AI Analysis</p>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                message.type === 'user'
                  ? 'bg-secondary text-white rounded-br-none'
                  : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none shadow-sm'
              }`}
            >
              <p className="text-sm">{message.text}</p>
              <p
                className={`text-xs mt-1 ${
                  message.type === 'user'
                    ? 'text-blue-100'
                    : 'text-gray-500'
                }`}
              >
                {message.timestamp.toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border border-gray-200 text-gray-800 rounded-lg rounded-bl-none px-4 py-3 shadow-sm">
              <LoadingSpinner size="sm" message="AI is thinking..." />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <div className="border-t border-gray-200 p-4 bg-white">
        <form onSubmit={handleSendMessage} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask me about your portfolio..."
            disabled={isLoading}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent disabled:bg-gray-100"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="px-6 py-2 bg-secondary hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold rounded-lg transition"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  )
}

export default AiChat
