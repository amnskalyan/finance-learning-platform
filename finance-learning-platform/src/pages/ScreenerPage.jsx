import React, { useState, useEffect, useRef } from 'react';
import marketDataService from '../services/marketDataService';

const ScreenerPage = () => {
  const [filters, setFilters] = useState({
    sector: 'all',
    marketCap: 'all',
    priceRange: 'all',
    growth: 'all'
  });

  // Search state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [selectedStock, setSelectedStock] = useState(null);
  const [liveQuote, setLiveQuote] = useState(null);
  const [quoteLoading, setQuoteLoading] = useState(false);
  const [quoteError, setQuoteError] = useState('');
  const pollIntervalRef = useRef(null);
  
  // Chart analysis state
  const [showAnalysisModal, setShowAnalysisModal] = useState(false);
  const [analyzingStock, setAnalyzingStock] = useState(null);

  const [screenedStocks, setScreenedStocks] = useState([
    {
      symbol: 'RELIANCE',
      name: 'Reliance Industries',
      price: 2850.75,
      change: 1.2,
      marketCap: 'Large Cap',
      sector: 'Energy',
      pe: 25.4,
      debtToEquity: 0.45,
      roe: 12.8,
      revenueGrowth: 15.2
    },
    {
      symbol: 'TCS',
      name: 'Tata Consultancy Services',
      price: 3750.50,
      change: -0.8,
      marketCap: 'Large Cap',
      sector: 'Technology',
      pe: 32.1,
      debtToEquity: 0.12,
      roe: 28.5,
      revenueGrowth: 18.7
    },
    {
      symbol: 'HDFC',
      name: 'HDFC Bank',
      price: 1650.25,
      change: 0.5,
      marketCap: 'Large Cap',
      sector: 'Banking',
      pe: 22.8,
      debtToEquity: 0.85,
      roe: 16.2,
      revenueGrowth: 12.3
    },
    {
      symbol: 'INFY',
      name: 'Infosys',
      price: 1450.80,
      change: 1.8,
      marketCap: 'Large Cap',
      sector: 'Technology',
      pe: 28.9,
      debtToEquity: 0.08,
      roe: 26.3,
      revenueGrowth: 20.1
    },
    {
      symbol: 'ITC',
      name: 'ITC Limited',
      price: 450.30,
      change: -0.3,
      marketCap: 'Large Cap',
      sector: 'FMCG',
      pe: 24.6,
      debtToEquity: 0.02,
      roe: 22.1,
      revenueGrowth: 8.9
    }
  ]);

  const sectors = ['all', 'Technology', 'Banking', 'Energy', 'FMCG', 'Healthcare', 'Auto'];
  const marketCaps = ['all', 'Large Cap', 'Mid Cap', 'Small Cap'];
  const priceRanges = ['all', 'Under 500', '500-1000', '1000-2000', 'Above 2000'];
  const growthRates = ['all', 'High (>20%)', 'Medium (10-20%)', 'Low (<10%)'];

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({ ...prev, [filterType]: value }));
  };

  const getFilteredStocks = () => {
    return screenedStocks.filter(stock => {
      if (filters.sector !== 'all' && stock.sector !== filters.sector) return false;
      if (filters.marketCap !== 'all' && stock.marketCap !== filters.marketCap) return false;
      
      if (filters.priceRange !== 'all') {
        if (filters.priceRange === 'Under 500' && stock.price >= 500) return false;
        if (filters.priceRange === '500-1000' && (stock.price < 500 || stock.price >= 1000)) return false;
        if (filters.priceRange === '1000-2000' && (stock.price < 1000 || stock.price >= 2000)) return false;
        if (filters.priceRange === 'Above 2000' && stock.price < 2000) return false;
      }
      
      if (filters.growth !== 'all') {
        if (filters.growth === 'High (>20%)' && stock.revenueGrowth <= 20) return false;
        if (filters.growth === 'Medium (10-20%)' && (stock.revenueGrowth < 10 || stock.revenueGrowth > 20)) return false;
        if (filters.growth === 'Low (<10%)' && stock.revenueGrowth >= 10) return false;
      }
      
      return true;
    });
  };

  const filteredStocks = getFilteredStocks();

  // Debounced search
  useEffect(() => {
    if (!searchQuery || searchQuery.length < 1) {
      setSearchResults([]);
      setSearchError('');
      return;
    }
    const timer = setTimeout(async () => {
      setIsSearching(true);
      setSearchError('');
      try {
        const results = await marketDataService.searchStocks(searchQuery);
        setSearchResults(results.slice(0, 8)); // limit UI
      } catch (err) {
        if (err.message === 'Login required' || err.message === 'Login required to search stocks') {
          setSearchError('Please login to search stocks');
        } else {
          setSearchError('Search failed');
        }
      } finally {
        setIsSearching(false);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Fetch quote for selected stock
  const fetchQuote = async (symbol) => {
    setQuoteLoading(true);
    setQuoteError('');
    try {
      const quote = await marketDataService.getQuote(symbol);
      setLiveQuote(quote);
    } catch (err) {
      if (err.message === 'Login required' || err.message === 'Login required to view quotes') {
        setQuoteError('Please login to view quotes');
      } else {
        setQuoteError('Failed to fetch quote');
      }
    } finally {
      setQuoteLoading(false);
    }
  };

  // Poll quote every 5s when a stock is selected
  useEffect(() => {
    if (selectedStock) {
      fetchQuote(selectedStock.symbol);
      pollIntervalRef.current = setInterval(() => fetchQuote(selectedStock.symbol), 5000);
    } else {
      if (pollIntervalRef.current) {
        clearInterval(pollIntervalRef.current);
        pollIntervalRef.current = null;
      }
      setLiveQuote(null);
    }
    return () => {
      if (pollIntervalRef.current) clearInterval(pollIntervalRef.current);
    };
  }, [selectedStock]);

  const handleSelectStock = (stock) => {
    setSelectedStock(stock);
    setSearchQuery('');
    setSearchResults([]);
  };

  const handleAnalyzeStock = (stock) => {
    setAnalyzingStock(stock);
    setShowAnalysisModal(true);
  };

  const handleClearSelection = () => {
    setSelectedStock(null);
    setLiveQuote(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Stock Screener</h1>
          <p className="text-gray-600">Find stocks that match your investment criteria</p>
        </div>

        {/* Search Bar */}
        <div className="card mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Search Stock</h2>
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Type stock name or symbol..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            {isSearching && (
              <div className="absolute right-3 top-3 text-gray-400">
                <i className="fas fa-spinner fa-spin"></i>
              </div>
            )}
            {searchResults.length > 0 && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-64 overflow-y-auto">
                {searchResults.map((r) => (
                  <button
                    key={r.symbol}
                    onClick={() => handleSelectStock(r)}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 flex justify-between items-center"
                  >
                    <div>
                      <div className="font-semibold text-gray-900">{r.symbol}</div>
                      <div className="text-sm text-gray-600">{r.description}</div>
                    </div>
                    <i className="fas fa-chevron-right text-gray-400"></i>
                  </button>
                ))}
              </div>
            )}
            {searchError && (
              <div className="absolute z-10 w-full mt-1 bg-red-50 border border-red-200 rounded-lg p-2 text-sm text-red-600">
                {searchError}
                {searchError.includes('login') && (
                  <button 
                    onClick={() => window.location.href = '/login'}
                    className="ml-2 text-blue-600 hover:text-blue-800 underline"
                  >
                    Login Now
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Selected Stock Quote */}
        {selectedStock && (
          <div className="card mb-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-900">
                {selectedStock.symbol} - {selectedStock.description}
              </h2>
              <button
                onClick={handleClearSelection}
                className="text-gray-400 hover:text-gray-600"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            {quoteLoading && (
              <div className="text-center py-4 text-gray-500">
                <i className="fas fa-spinner fa-spin mr-2"></i>Loading quote...
              </div>
            )}
            {quoteError && (
              <div className="text-center py-4">
                <p className="text-red-500 mb-2">{quoteError}</p>
                {quoteError.includes('login') && (
                  <button 
                    onClick={() => window.location.href = '/login'}
                    className="text-sm bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                  >
                    Login to Access Quotes
                  </button>
                )}
              </div>
            )}
            {liveQuote && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <div className="text-sm text-gray-600">Current</div>
                  <div className="text-lg font-semibold">₹{liveQuote.current?.toFixed(2)}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Change</div>
                  <div className={`text-lg font-semibold ${liveQuote.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {liveQuote.change >= 0 ? '+' : ''}{liveQuote.change?.toFixed(2)} ({liveQuote.changePercent?.toFixed(2)}%)
                  </div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Day Range</div>
                  <div className="text-sm font-medium">₹{liveQuote.low?.toFixed(2)} - ₹{liveQuote.high?.toFixed(2)}</div>
                </div>
                <div>
                  <div className="text-sm text-gray-600">Volume</div>
                  <div className="text-sm font-medium">N/A</div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Filters */}
        <div className="card mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Screening Criteria</h2>
          <div className="grid md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Sector</label>
              <select
                value={filters.sector}
                onChange={(e) => handleFilterChange('sector', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {sectors.map(sector => (
                  <option key={sector} value={sector}>
                    {sector === 'all' ? 'All Sectors' : sector}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Market Cap</label>
              <select
                value={filters.marketCap}
                onChange={(e) => handleFilterChange('marketCap', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {marketCaps.map(cap => (
                  <option key={cap} value={cap}>
                    {cap === 'all' ? 'All Market Caps' : cap}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
              <select
                value={filters.priceRange}
                onChange={(e) => handleFilterChange('priceRange', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {priceRanges.map(range => (
                  <option key={range} value={range}>
                    {range === 'all' ? 'All Prices' : range}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Growth Rate</label>
              <select
                value={filters.growth}
                onChange={(e) => handleFilterChange('growth', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {growthRates.map(growth => (
                  <option key={growth} value={growth}>
                    {growth === 'all' ? 'All Growth Rates' : growth}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="card">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Screening Results</h2>
            <span className="text-sm text-gray-600">
              {filteredStocks.length} stocks found
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 text-sm font-medium text-gray-700">Stock</th>
                  <th className="text-right py-3 text-sm font-medium text-gray-700">Price</th>
                  <th className="text-right py-3 text-sm font-medium text-gray-700">Change</th>
                  <th className="text-left py-3 text-sm font-medium text-gray-700">Sector</th>
                  <th className="text-right py-3 text-sm font-medium text-gray-700">P/E</th>
                  <th className="text-right py-3 text-sm font-medium text-gray-700">D/E</th>
                  <th className="text-right py-3 text-sm font-medium text-gray-700">ROE</th>
                  <th className="text-right py-3 text-sm font-medium text-gray-700">Rev Growth</th>
                  <th className="text-center py-3 text-sm font-medium text-gray-700">Action</th>
                  <th className="text-center py-3 text-sm font-medium text-gray-700">Search</th>
                </tr>
              </thead>
              <tbody>
                {filteredStocks.map((stock) => (
                  <tr key={stock.symbol} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3">
                      <div>
                        <div className="font-semibold text-gray-900">{stock.symbol}</div>
                        <div className="text-sm text-gray-600">{stock.name}</div>
                      </div>
                    </td>
                    <td className="text-right py-3 font-medium">₹{stock.price.toFixed(2)}</td>
                    <td className={`text-right py-3 font-medium ${stock.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {stock.change >= 0 ? '+' : ''}{stock.change}%
                    </td>
                    <td className="py-3">
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">
                        {stock.sector}
                      </span>
                    </td>
                    <td className="text-right py-3">{stock.pe}</td>
                    <td className="text-right py-3">{stock.debtToEquity}</td>
                    <td className="text-right py-3">{stock.roe}%</td>
                    <td className="text-right py-3">{stock.revenueGrowth}%</td>
                    <td className="text-center py-3">
                      <button 
                        onClick={() => handleAnalyzeStock(stock)}
                        className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
                      >
                        Analyze
                      </button>
                    </td>
                    <td className="text-center py-3">
                      <button
                        onClick={() => handleSelectStock({ symbol: stock.symbol, description: stock.name })}
                        className="px-3 py-1 bg-gray-600 text-white rounded text-sm hover:bg-gray-700"
                      >
                        Search
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Educational Info */}
        <div className="mt-6 bg-blue-50 rounded-lg p-4">
          <h3 className="font-semibold text-blue-900 mb-2">Understanding the Metrics</h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-blue-800">
            <div>
              <strong>P/E Ratio:</strong> Price-to-Earnings ratio - Lower values may indicate undervaluation
            </div>
            <div>
              <strong>D/E Ratio:</strong> Debt-to-Equity - Lower is generally better (less debt)
            </div>
            <div>
              <strong>ROE:</strong> Return on Equity - Higher shows efficient use of shareholder capital
            </div>
            <div>
              <strong>Revenue Growth:</strong> Year-over-year revenue growth percentage
            </div>
          </div>
        </div>

        {/* Chart Analysis Modal */}
        {showAnalysisModal && analyzingStock && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold text-gray-900">
                  Chart Analysis - {analyzingStock.symbol}
                </h3>
                <button
                  onClick={() => setShowAnalysisModal(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Stock Info */}
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900">{analyzingStock.name}</h4>
                    <p className="text-2xl font-bold text-gray-900">
                      ₹{analyzingStock.price.toFixed(2)}
                      <span className={`ml-2 text-sm ${analyzingStock.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {analyzingStock.change >= 0 ? '+' : ''}{analyzingStock.change}%
                      </span>
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Market Cap:</span>
                      <span className="font-medium">{analyzingStock.marketCap}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Sector:</span>
                      <span className="font-medium">{analyzingStock.sector}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">P/E Ratio:</span>
                      <span className="font-medium">{analyzingStock.pe}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">D/E Ratio:</span>
                      <span className="font-medium">{analyzingStock.debtToEquity}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">ROE:</span>
                      <span className="font-medium">{analyzingStock.roe}%</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Revenue Growth:</span>
                      <span className="font-medium">{analyzingStock.revenueGrowth}%</span>
                    </div>
                  </div>
                </div>

                {/* Chart */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-4">Price Performance</h4>
                  <div className="h-64 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                        <i className="fas fa-chart-line text-gray-500 text-2xl"></i>
                      </div>
                      <p className="text-gray-600">Interactive chart coming soon</p>
                      <p className="text-sm text-gray-500 mt-2">
                        Technical analysis tools will be available in the next update
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Analysis Summary */}
              <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-2">Quick Analysis</h4>
                <div className="text-sm text-gray-700 space-y-2">
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                    <span>
                      <strong>Valuation:</strong> {analyzingStock.pe < 20 ? 'Potentially Undervalued' : analyzingStock.pe < 30 ? 'Fairly Valued' : 'Potentially Overvalued'}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                    <span>
                      <strong>Financial Health:</strong> {analyzingStock.debtToEquity < 0.5 ? 'Strong Balance Sheet' : analyzingStock.debtToEquity < 1 ? 'Moderate Debt' : 'High Debt'}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                    <span>
                      <strong>Efficiency:</strong> {analyzingStock.roe > 15 ? 'Excellent Returns' : analyzingStock.roe > 10 ? 'Good Returns' : 'Average Returns'}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
                    <span>
                      <strong>Growth:</strong> {analyzingStock.revenueGrowth > 15 ? 'High Growth' : analyzingStock.revenueGrowth > 10 ? 'Moderate Growth' : 'Low Growth'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  onClick={() => setShowAnalysisModal(false)}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    setShowAnalysisModal(false);
                    handleSelectStock({ symbol: analyzingStock.symbol, description: analyzingStock.name });
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Track Stock
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ScreenerPage;
