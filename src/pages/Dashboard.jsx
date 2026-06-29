import React, { useState, useEffect } from 'react'
import axiosInstance from '../api/axiosConfig'
import Alert from '../components/Alert'
import LoadingSpinner from '../components/LoadingSpinner'

const Dashboard = () => {
  // Portfolio selection
  const [selectedPortfolioId, setSelectedPortfolioId] = useState(1)

  // Valuation
  const [valuation, setValuation] = useState(null)
  const [valuationLoading, setValuationLoading] = useState(true)

  // History
  const [history, setHistory] = useState([])
  const [historyLoading, setHistoryLoading] = useState(true)

  // Trading form
  const [symbol, setSymbol] = useState('')
  const [quantity, setQuantity] = useState('')
  const [tradeType, setTradeType] = useState('buy')
  const [isTrading, setIsTrading] = useState(false)

  // Alerts
  const [alerts, setAlerts] = useState([])

  // Load data
  const loadValuation = async () => {
    try {
      setValuationLoading(true)
      const response = await axiosInstance.get(
        `/portfolio/portfolio/${selectedPortfolioId}/valuation`
      )
      setValuation(response.data)
    } catch (error) {
      const message =
        error.response?.data?.message || 'Failed to load portfolio valuation'
      addAlert('error', 'Valuation Error', message)
    } finally {
      setValuationLoading(false)
    }
  }

  const loadHistory = async () => {
    try {
      setHistoryLoading(true)
      const response = await axiosInstance.get(
        `/portfolio/portfolio/${selectedPortfolioId}/history`
      )
      setHistory(response.data || [])
    } catch (error) {
      const message =
        error.response?.data?.message || 'Failed to load transaction history'
      addAlert('error', 'History Error', message)
    } finally {
      setHistoryLoading(false)
    }
  }

  useEffect(() => {
    loadValuation()
    loadHistory()
  }, [selectedPortfolioId])

  const addAlert = (type, title, message) => {
    const id = Date.now()
    setAlerts((prev) => [...prev, { id, type, title, message }])
  }

  const removeAlert = (id) => {
    setAlerts((prev) => prev.filter((a) => a.id !== id))
  }

  const handleTrade = async (e) => {
    e.preventDefault()

    if (!symbol.trim() || !quantity.trim()) {
      addAlert('error', 'Validation Error', 'Please enter symbol and quantity')
      return
    }

    setIsTrading(true)

    try {
      const endpoint =
        tradeType === 'buy'
          ? `/portfolio/portfolio/${selectedPortfolioId}/buy`
          : `/portfolio/portfolio/${selectedPortfolioId}/sell`

      const response = await axiosInstance.post(endpoint, null, {
        params: {
          symbol: symbol.toUpperCase(),
          qty: parseInt(quantity)
        }
      })

      addAlert('success', 'Trade Executed', `${tradeType.toUpperCase()} order placed successfully`)

      // Reset form
      setSymbol('')
      setQuantity('')

      // Refresh data
      setTimeout(() => {
        loadValuation()
        loadHistory()
      }, 1000)
    } catch (error) {
      const message =
        error.response?.data?.message || `Failed to ${tradeType} asset`
      addAlert('error', 'Trade Error', message)
    } finally {
      setIsTrading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Alerts */}
      <div className="fixed top-4 right-4 space-y-3 z-50 max-w-md">
        {alerts.map((alert) => (
          <div key={alert.id}>
            <Alert
              type={alert.type}
              title={alert.title}
              message={alert.message}
              duration={5000}
              onClose={() => removeAlert(alert.id)}
            />
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-primary">Portfolio Dashboard</h1>
          <p className="text-gray-600 mt-2">Manage and track your investments</p>
          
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

        {/* Valuation Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {valuationLoading ? (
            <div className="col-span-full">
              <LoadingSpinner message="Loading valuation..." />
            </div>
          ) : valuation ? (
            <>
              {/* Total Value */}
              <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-secondary">
                <p className="text-gray-600 text-sm font-semibold">Total Value</p>
                <p className="text-3xl font-bold text-primary mt-2">
                  ${valuation.totalValue?.toFixed(2) || '0.00'}
                </p>
              </div>

              {/* Gain/Loss */}
              <div
                className={`bg-white rounded-xl shadow-md p-6 border-l-4 ${
                  (valuation.gainLoss || 0) >= 0
                    ? 'border-green-500'
                    : 'border-red-500'
                }`}
              >
                <p className="text-gray-600 text-sm font-semibold">Gain / Loss</p>
                <p
                  className={`text-3xl font-bold mt-2 ${
                    (valuation.gainLoss || 0) >= 0
                      ? 'text-green-600'
                      : 'text-red-600'
                  }`}
                >
                  {(valuation.gainLoss || 0) >= 0 ? '+' : ''}
                  ${(valuation.gainLoss || 0).toFixed(2)}
                </p>
              </div>

              {/* Return Percentage */}
              <div className="bg-white rounded-xl shadow-md p-6 border-l-4 border-accent">
                <p className="text-gray-600 text-sm font-semibold">Return %</p>
                <p className="text-3xl font-bold text-accent mt-2">
                  {(valuation.returnPercentage || 0).toFixed(2)}%
                </p>
              </div>
            </>
          ) : (
            <div className="col-span-full text-center py-8 text-gray-500">
              No valuation data available
            </div>
          )}
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Transaction History */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-primary mb-6">Transaction History</h2>

              {historyLoading ? (
                <LoadingSpinner message="Loading history..." />
              ) : history.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b-2 border-gray-200">
                        <th className="px-4 py-3 text-left font-semibold text-gray-700">
                          Date
                        </th>
                        <th className="px-4 py-3 text-left font-semibold text-gray-700">
                          Symbol
                        </th>
                        <th className="px-4 py-3 text-right font-semibold text-gray-700">
                          Quantity
                        </th>
                        <th className="px-4 py-3 text-right font-semibold text-gray-700">
                          Price
                        </th>
                        <th className="px-4 py-3 text-right font-semibold text-gray-700">
                          Total
                        </th>
                        <th className="px-4 py-3 text-center font-semibold text-gray-700">
                          Type
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {history.map((tx, idx) => (
                        <tr
                          key={idx}
                          className="border-b border-gray-100 hover:bg-gray-50 transition"
                        >
                          <td className="px-4 py-3 text-gray-600">
                            {new Date(tx.timestamp).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: '2-digit',
                              day: '2-digit'
                            })}
                          </td>
                          <td className="px-4 py-3 font-semibold text-primary">
                            Asset #{tx.assetId}
                          </td>
                          <td className="px-4 py-3 text-right text-gray-600">
                            {parseFloat(tx.quantity).toFixed(2)}
                          </td>
                          <td className="px-4 py-3 text-right text-gray-600">
                            ${parseFloat(tx.pricePerShare).toFixed(2)}
                          </td>
                          <td className="px-4 py-3 text-right font-semibold text-gray-700">
                            ${(parseFloat(tx.quantity) * parseFloat(tx.pricePerShare)).toFixed(2)}
                          </td>
                          <td className="px-4 py-3 text-center">
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-bold ${
                                tx.transactionType === 'Buy'
                                  ? 'bg-green-100 text-green-700'
                                  : 'bg-red-100 text-red-700'
                              }`}
                            >
                              {tx.transactionType}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-12 text-gray-500">
                  <p>No transactions yet</p>
                </div>
              )}
            </div>
          </div>

          {/* Trading Form */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-24">
              <h2 className="text-2xl font-bold text-primary mb-6">Trade Asset</h2>

              <form onSubmit={handleTrade} className="space-y-4">
                {/* Trade Type Toggle */}
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setTradeType('buy')}
                    className={`flex-1 py-2 px-4 rounded-lg font-semibold transition ${
                      tradeType === 'buy'
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    Buy
                  </button>
                  <button
                    type="button"
                    onClick={() => setTradeType('sell')}
                    className={`flex-1 py-2 px-4 rounded-lg font-semibold transition ${
                      tradeType === 'sell'
                        ? 'bg-red-500 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    Sell
                  </button>
                </div>

                {/* Symbol Input */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Symbol
                  </label>
                  <input
                    type="text"
                    value={symbol}
                    onChange={(e) => setSymbol(e.target.value.toUpperCase())}
                    placeholder="e.g., AAPL"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent"
                    disabled={isTrading}
                  />
                </div>

                {/* Quantity Input */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Quantity
                  </label>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="0"
                    min="1"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent"
                    disabled={isTrading}
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isTrading}
                  className={`w-full py-2 px-4 rounded-lg font-semibold text-white transition flex items-center justify-center space-x-2 ${
                    tradeType === 'buy'
                      ? 'bg-green-500 hover:bg-green-600 disabled:bg-gray-400'
                      : 'bg-red-500 hover:bg-red-600 disabled:bg-gray-400'
                  }`}
                >
                  {isTrading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                      <span>Processing...</span>
                    </>
                  ) : (
                    <span>
                      {tradeType === 'buy' ? 'Buy' : 'Sell'} Now
                    </span>
                  )}
                </button>
              </form>

              {/* Info Box */}
              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-xs text-blue-700">
                  <span className="font-semibold">Note:</span> Trades are executed immediately
                  and cannot be reversed from this interface.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
