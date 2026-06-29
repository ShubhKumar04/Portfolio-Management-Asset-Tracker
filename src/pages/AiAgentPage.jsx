import React, { useState } from 'react'
import AiChat from '../components/AiChat'

const AiAgentPage = () => {
  const [selectedPortfolioId, setSelectedPortfolioId] = useState(1)

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-primary">AI Financial Advisor</h1>
          <p className="text-gray-600 mt-2">Get personalized investment insights and recommendations</p>
          
          {/* Portfolio Selector */}
          <div className="mt-6 flex items-center gap-4">
            <label className="font-semibold text-gray-700">Select Portfolio:</label>
            <select
              value={selectedPortfolioId}
              onChange={(e) => setSelectedPortfolioId(parseInt(e.target.value))}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent"
            >
              <option value={1}>Portfolio 1 - Bob's Retirement Fund</option>
              <option value={2}>Portfolio 2 - Tech Growth</option>
              <option value={3}>Portfolio 3 - Conservative Mix</option>
            </select>
          </div>
        </div>

        {/* Chat Container */}
        <div className="h-[600px]">
          <AiChat portfolioId={selectedPortfolioId} />
        </div>

        {/* Tips */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-secondary">
            <p className="font-semibold text-primary mb-2">💡 Tip #1</p>
            <p className="text-sm text-gray-600">Ask about portfolio diversification to get recommendations</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-accent">
            <p className="font-semibold text-primary mb-2">📊 Tip #2</p>
            <p className="text-sm text-gray-600">Request market analysis to understand current trends</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-sm border-l-4 border-orange-500">
            <p className="font-semibold text-primary mb-2">🎯 Tip #3</p>
            <p className="text-sm text-gray-600">Get personalized investment strategies based on your goals</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AiAgentPage
