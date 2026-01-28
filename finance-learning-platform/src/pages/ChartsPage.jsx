import React, { useState } from 'react';
import SafeTradingViewWidget from '../components/SafeTradingViewWidget';
import SafeMarketOverview from '../components/SafeMarketOverview';
import TradingViewTicker from '../components/TradingViewTicker';
import FallbackChart from '../components/FallbackChart';

const ChartsPage = () => {
  const [selectedSymbol, setSelectedSymbol] = useState('NSE:RELIANCE');
  const [chartTheme, setChartTheme] = useState('light');
  const [useFallback, setUseFallback] = useState(false);

  const popularStocks = [
    { symbol: 'NSE:RELIANCE', name: 'Reliance Industries' },
    { symbol: 'NSE:TCS', name: 'Tata Consultancy Services' },
    { symbol: 'NSE:HDFCBANK', name: 'HDFC Bank' },
    { symbol: 'NSE:INFY', name: 'Infosys' },
    { symbol: 'NSE:ITC', name: 'ITC Limited' },
    { symbol: 'NSE:SBIN', name: 'State Bank of India' },
    { symbol: 'NSE:KOTAKBANK', name: 'Kotak Mahindra Bank' },
    { symbol: 'NSE:HINDUNILVR', name: 'Hindustan Unilever' }
  ];

  const indices = [
    { symbol: 'INDEX:NIFTY', name: 'Nifty 50' },
    { symbol: 'INDEX:BANKNIFTY', name: 'Bank Nifty' },
    { symbol: 'INDEX:SENSEX', name: 'BSE Sensex' },
    { symbol: 'INDEX:NIFTYMID50', name: 'Nifty Midcap 50' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Advanced Charts</h1>
          <p className="text-gray-600">Professional trading charts powered by TradingView</p>
        </div>

        {/* Market Overview */}
        <div className="mb-6">
          <SafeMarketOverview selectedSymbol={selectedSymbol} />
        </div>

        {/* Stock Selector */}
        <div className="card mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Select Symbol</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {/* Popular Stocks */}
            <div>
              <h3 className="font-medium text-gray-900 mb-3">Popular Stocks</h3>
              <div className="grid grid-cols-2 gap-2">
                {popularStocks.map(stock => (
                  <button
                    key={stock.symbol}
                    onClick={() => setSelectedSymbol(stock.symbol)}
                    className={`p-3 rounded-lg text-left transition-colors ${
                      selectedSymbol === stock.symbol
                        ? 'bg-blue-600 text-white'
                        : 'bg-white border border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <div className="font-medium">{stock.name}</div>
                    <div className={`text-sm ${selectedSymbol === stock.symbol ? 'text-blue-100' : 'text-gray-600'}`}>
                      {stock.symbol}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Indices */}
            <div>
              <h3 className="font-medium text-gray-900 mb-3">Market Indices</h3>
              <div className="grid grid-cols-2 gap-2">
                {indices.map(index => (
                  <button
                    key={index.symbol}
                    onClick={() => setSelectedSymbol(index.symbol)}
                    className={`p-3 rounded-lg text-left transition-colors ${
                      selectedSymbol === index.symbol
                        ? 'bg-blue-600 text-white'
                        : 'bg-white border border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <div className="font-medium">{index.name}</div>
                    <div className={`text-sm ${selectedSymbol === index.symbol ? 'text-blue-100' : 'text-gray-600'}`}>
                      {index.symbol}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Theme Selector */}
          <div className="mt-4 flex items-center gap-4">
            <span className="text-sm font-medium text-gray-700">Chart Theme:</span>
            <div className="flex gap-2">
              <button
                onClick={() => setChartTheme('light')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  chartTheme === 'light'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Light
              </button>
              <button
                onClick={() => setChartTheme('dark')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  chartTheme === 'dark'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Dark
              </button>
            </div>
          </div>

          {/* Fallback Chart Toggle */}
          <div className="mt-4 flex items-center gap-4">
            <span className="text-sm font-medium text-gray-700">Use Fallback Chart:</span>
            <div className="flex gap-2">
              <button
                onClick={() => setUseFallback(true)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  useFallback
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Yes
              </button>
              <button
                onClick={() => setUseFallback(false)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  useFallback
                    ? 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    : 'bg-blue-600 text-white'
                }`}
              >
                No
              </button>
            </div>
          </div>
        </div>

        {/* Main TradingView Chart */}
        <div className="mb-6">
          {useFallback ? (
            <FallbackChart symbol={selectedSymbol} />
          ) : (
            <SafeTradingViewWidget symbol={selectedSymbol} theme={chartTheme} />
          )}
        </div>

        {/* Additional Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Nifty 50 Chart</h3>
            {useFallback ? (
              <FallbackChart symbol="INDEX:NIFTY" />
            ) : (
              <SafeTradingViewWidget symbol="INDEX:NIFTY" theme={chartTheme} />
            )}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Bank Nifty Chart</h3>
            {useFallback ? (
              <FallbackChart symbol="INDEX:BANKNIFTY" />
            ) : (
              <SafeTradingViewWidget symbol="INDEX:BANKNIFTY" theme={chartTheme} />
            )}
          </div>
        </div>

        {/* Educational Section */}
        <div className="mt-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">How to Use TradingView Charts</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Chart Features</h4>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• <strong>Technical Indicators:</strong> Add MACD, RSI, Moving Averages</li>
                <li>• <strong>Drawing Tools:</strong> Trend lines, support/resistance levels</li>
                <li>• <strong>Time Frames:</strong> Switch between 1min, 5min, 1hr, Daily, Weekly</li>
                <li>• <strong>Chart Types:</strong> Candlesticks, Line, Bar, Heikin-Ashi</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Learning Tips</h4>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Start with basic candlestick patterns</li>
                <li>• Learn to identify support and resistance levels</li>
                <li>• Practice with different time frames</li>
                <li>• Combine multiple indicators for better analysis</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-4 p-3 bg-yellow-50 rounded-lg">
            <p className="text-sm text-yellow-800">
              <i className="fas fa-info-circle mr-2"></i>
              <strong>Educational Purpose:</strong> These charts are for learning technical analysis. 
              Practice identifying patterns and trends before applying real trading strategies.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChartsPage;
