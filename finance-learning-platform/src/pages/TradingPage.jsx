import React, { useState, useEffect } from 'react';
import dataService from '../services/dataService';
import marketDataService from '../services/marketDataService';

const TradingPage = () => {
  const [balance, setBalance] = useState(100000);
  const [portfolio, setPortfolio] = useState([]);
  const [sips, setSips] = useState([]);
  const [selectedStock, setSelectedStock] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [tradeType, setTradeType] = useState('buy');
  const [orderType, setOrderType] = useState('market');
  const [limitPrice, setLimitPrice] = useState('');
  const [stopLoss, setStopLoss] = useState('');
  const [takeProfit, setTakeProfit] = useState('');
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [tradeJournal, setTradeJournal] = useState([]);
  const [stockSearch, setStockSearch] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [realTimePrices, setRealTimePrices] = useState({});
  const [selectedTimeframe, setSelectedTimeframe] = useState('1M');
  const [showJournal, setShowJournal] = useState(false);
  const [showRiskCalculator, setShowRiskCalculator] = useState(false);
  const [riskPercent, setRiskPercent] = useState(1); // % risk per trade
  const [isSearchingStocks, setIsSearchingStocks] = useState(false);
  const [stockSearchError, setStockSearchError] = useState('');

  // Sample stock data - MUST be declared before useEffect that uses it
  const [stocks] = useState([
    { symbol: 'RELIANCE', name: 'Reliance Industries', price: 2850.75, change: 1.2 },
    { symbol: 'TCS', name: 'Tata Consultancy Services', price: 3750.50, change: -0.8 },
    { symbol: 'HDFCBANK', name: 'HDFC Bank', price: 1650.25, change: 0.5 },
    { symbol: 'INFY', name: 'Infosys', price: 1450.80, change: 1.8 },
    { symbol: 'ITC', name: 'ITC Limited', price: 450.30, change: -0.3 }
  ]);

  // Load user data on component mount
  useEffect(() => {
    const loadUserData = async () => {
      try {
        const user = dataService.getCurrentUser();
        if (user) {
          setBalance(user.balance ?? 0);
        }
        
        // Try to fetch portfolio from backend first
        try {
          const portfolio = await dataService.fetchPortfolio();
          const holdings = portfolio.holdings || [];
          setPortfolio(holdings);
          console.log('Portfolio loaded from backend:', holdings);
        } catch (err) {
          console.error('Failed to fetch portfolio from backend, using localStorage:', err);
          // Fallback to localStorage
          const userPortfolio = dataService.getPortfolio();
          setPortfolio(userPortfolio.holdings || []);
        }

        // Try to fetch SIPs from backend
        try {
          const sipsData = await dataService.fetchSips();
          const userSips = sipsData.sips || [];
          setSips(userSips);
          console.log('SIPs loaded from backend:', userSips);
        } catch (err) {
          console.error('Failed to fetch SIPs from backend, using localStorage:', err);
          // Fallback to localStorage
          const userSips = dataService.getSips();
          setSips(userSips.sips || []);
        }
        
        const savedJournal = localStorage.getItem('tradeJournal');
        if (savedJournal) setTradeJournal(JSON.parse(savedJournal));
      } catch (err) {
        console.error('Error loading user data:', err);
        // Set defaults to prevent white screen
        setBalance(100000);
        setPortfolio([]);
        setSips([]);
      }
    };
    
    loadUserData();
  }, []);

  // Simulate real-time price updates
  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimePrices((prev) => {
        const updated = { ...prev };
        
        // Update sample stocks
        stocks.forEach((stock) => {
          const change = (Math.random() - 0.5) * 0.02; // ±1% random change
          updated[stock.symbol] = (prev[stock.symbol] || stock.price) * (1 + change);
        });
        
        // Update portfolio holdings with real-time prices
        portfolio.forEach((holding) => {
          const change = (Math.random() - 0.5) * 0.02; // ±1% random change
          const currentPrice = prev[holding.symbol] || holding.avgPrice;
          updated[holding.symbol] = currentPrice * (1 + change);
        });
        
        return updated;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, [stocks, portfolio]);

  // Calculate position size based on risk %
  const calculatePositionSize = () => {
    if (!selectedStock || !stopLoss) return 0;
    const riskAmount = (balance * riskPercent) / 100;
    const price = realTimePrices[selectedStock.symbol] || selectedStock.price;
    const stopPrice = parseFloat(stopLoss);
    const riskPerShare = Math.abs(price - stopPrice);
    return Math.floor(riskAmount / riskPerShare);
  };

  // Calculate P&L for a position
  const calculatePnL = (holding) => {
    const currentPrice = realTimePrices[holding.symbol] || holding.avgPrice;
    const pnl = (currentPrice - holding.avgPrice) * holding.quantity;
    const pnlPercent = ((currentPrice - holding.avgPrice) / holding.avgPrice) * 100;
    return { pnl, pnlPercent, currentPrice };
  };

  // Calculate total portfolio P&L
  const calculateTotalPnL = () => {
    if (portfolio.length === 0) return 0;
    const total = portfolio.reduce((total, holding) => {
      const { pnl } = calculatePnL(holding);
      console.log(`Holding ${holding.symbol}: P&L = ₹${pnl.toFixed(2)}`);
      return total + pnl;
    }, 0);
    console.log('Total P&L:', total);
    return total;
  };

  // Force re-render when prices or portfolio changes
  const [totalPnL, setTotalPnL] = useState(0);
  
  useEffect(() => {
    const pnl = calculateTotalPnL();
    console.log('P&L Effect triggered - New P&L:', pnl);
    setTotalPnL(pnl);
  }, [portfolio, realTimePrices]);

  const displayedStocks = stockSearch.trim() ? searchResults : stocks;

  // Search real symbols when the user types
  useEffect(() => {
    const q = stockSearch.trim();
    if (!q) {
      setSearchResults([]);
      setIsSearchingStocks(false);
      setStockSearchError('');
      return;
    }

    const searchStocks = async () => {
      setIsSearchingStocks(true);
      setStockSearchError('');
      try {
        const results = await marketDataService.searchStocks(q);
        setSearchResults(results || []);
      } catch (err) {
        console.error('Search error:', err);
        setStockSearchError(err.message || 'Search failed');
        // Fallback to local search
        const fallback = stocks.filter(stock =>
          stock.symbol.toLowerCase().includes(q.toLowerCase()) ||
          stock.name.toLowerCase().includes(q.toLowerCase())
        );
        setSearchResults(fallback);
      } finally {
        setIsSearchingStocks(false);
      }
    };

    const debounceTimer = setTimeout(searchStocks, 300);
    return () => clearTimeout(debounceTimer);
  }, [stockSearch, stocks]);

  // Simulate real-time price updates
  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimePrices((prev) => {
        const updated = { ...prev };
        
        // Update sample stocks
        stocks.forEach((stock) => {
          const change = (Math.random() - 0.5) * 0.02; // ±1% random change
          updated[stock.symbol] = (prev[stock.symbol] || stock.price) * (1 + change);
        });
        
        // Update portfolio holdings with real-time prices
        portfolio.forEach((holding) => {
          const change = (Math.random() - 0.5) * 0.02; // ±1% random change
          const currentPrice = prev[holding.symbol] || holding.avgPrice;
          updated[holding.symbol] = currentPrice * (1 + change);
        });
        
        return updated;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, [stocks, portfolio]);

  const handleTrade = async () => {
    if (!selectedStock || quantity <= 0) return;

    const price = realTimePrices[selectedStock.symbol] || selectedStock.price;
    const trade = {
      symbol: selectedStock.symbol,
      quantity,
      price,
      type: tradeType,
      orderType,
      limitPrice: orderType === 'limit' ? parseFloat(limitPrice) : null,
      stopLoss: stopLoss ? parseFloat(stopLoss) : null,
      takeProfit: takeProfit ? parseFloat(takeProfit) : null,
      timestamp: new Date().toISOString(),
      status: orderType === 'market' ? 'executed' : 'pending'
    };

    // Add to journal
    const updatedJournal = [trade, ...tradeJournal];
    setTradeJournal(updatedJournal);
    localStorage.setItem('tradeJournal', JSON.stringify(updatedJournal));

    try {
      const result = await dataService.api('/trading/execute', {
        symbol: selectedStock.symbol,
        quantity,
        price,
        type: tradeType,
        orderType,
        limitPrice: trade.limitPrice,
        stopLoss: trade.stopLoss,
        takeProfit: trade.takeProfit
      });

      // Update local state
      setBalance(result.balance);
      
      // Fetch updated portfolio from backend
      try {
        const updatedPortfolio = await dataService.fetchPortfolio();
        const holdings = updatedPortfolio.holdings || [];
        setPortfolio(holdings);
        console.log('Portfolio updated after trade:', holdings);
        console.log('New balance:', result.balance);
      } catch (err) {
        console.error('Failed to fetch updated portfolio:', err);
        // Fallback to localStorage
        const updatedPortfolio = dataService.getPortfolio();
        setPortfolio(updatedPortfolio.holdings || []);
      }

      setShowConfirmModal(false);
      alert(`${tradeType === 'buy' ? 'Buy' : 'Sell'} ${orderType} order executed!`);
    } catch (error) {
      alert(error.message || 'Trade failed. Please try again.');
    }
  };

  const calculatePortfolioValue = () => {
    return portfolio.reduce((total, holding) => {
      const currentStock = stocks.find(s => s.symbol === holding.symbol);
      return total + (currentStock ? currentStock.price * holding.quantity : 0);
    }, 0);
  };

  const totalValue = balance + calculatePortfolioValue();

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Trading Simulator</h1>
          <p className="text-gray-600">Practice trading with fake money - No real risk involved</p>
        </div>

        {/* Warning Banner */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <div className="flex items-center">
            <i className="fas fa-exclamation-triangle text-yellow-600 mr-3"></i>
            <div>
              <p className="font-medium text-yellow-800">Educational Purpose Only</p>
              <p className="text-yellow-700 text-sm">This is a practice environment with fake money. No real trading involved.</p>
            </div>
          </div>
        </div>

        {/* Portfolio Summary */}
        <div className="grid md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow p-4">
            <div className="text-sm text-gray-600 mb-1">Available Balance</div>
            <div className="text-2xl font-bold text-gray-900">₹{balance.toLocaleString('en-IN')}</div>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <div className="text-sm text-gray-600 mb-1">Total P&L</div>
            <div className={`text-2xl font-bold ${totalPnL >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {totalPnL >= 0 ? '+' : ''}₹{totalPnL.toFixed(2)}
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <div className="text-sm text-gray-600 mb-1">Total Value</div>
            <div className="text-2xl font-bold text-blue-600">₹{(balance + totalPnL).toLocaleString('en-IN')}</div>
          </div>
        </div>

        {/* Holdings with Real-time P&L */}
        {portfolio.length > 0 ? (
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Your Holdings</h2>
            <div className="space-y-2">
              {portfolio.map((holding) => {
                const { pnl, pnlPercent, currentPrice } = calculatePnL(holding);
                return (
                  <div key={holding.symbol} className="card flex justify-between items-center">
                    <div>
                      <div className="font-semibold">{holding.symbol}</div>
                      <div className="text-sm text-gray-600">{holding.quantity} shares @ ₹{holding.avgPrice.toFixed(2)}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-600">Current: ₹{currentPrice.toFixed(2)}</div>
                      <div className={`font-semibold ${pnl >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {pnl >= 0 ? '+' : ''}₹{pnl.toFixed(2)} ({pnlPercent >= 0 ? '+' : ''}{pnlPercent.toFixed(2)}%)
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Your Holdings</h2>
            <div className="card text-center py-8 text-gray-500">
              <div className="text-4xl mb-3">📊</div>
              <p>No holdings yet. Buy some stocks to see your portfolio here!</p>
            </div>
          </div>
        )}

        {/* Active SIPs */}
        {sips.length > 0 ? (
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Active SIPs</h2>
            <div className="space-y-3">
              {sips.map((sip) => {
                const sipReturn = ((sip.currentValue - sip.totalInvested) / sip.totalInvested) * 100;
                return (
                  <div key={sip.id} className="card bg-gradient-to-r from-green-50 to-blue-50 border-l-4 border-green-500">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <div className="font-semibold text-gray-900">{sip.name}</div>
                        <div className="text-sm text-gray-600">{sip.stocks.join(', ')}</div>
                        <div className="text-xs text-gray-500 mt-1">
                          Next investment: {new Date(sip.nextInvestmentDate).toLocaleDateString('en-IN')}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-600">₹{sip.monthlyAmount}/month</div>
                        <div className="text-sm font-semibold text-green-600">{sip.expectedReturn}</div>
                        <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                          sip.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                        }`}>
                          {sip.active ? 'Active' : 'Paused'}
                        </span>
                      </div>
                    </div>
                    <div className="text-xs text-gray-700 mb-2">{sip.description}</div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Total Invested:</span>
                        <div className="font-semibold">₹{sip.totalInvested.toLocaleString('en-IN')}</div>
                      </div>
                      <div>
                        <span className="text-gray-600">Current Value:</span>
                        <div className="font-semibold text-green-600">₹{sip.currentValue.toLocaleString('en-IN')}</div>
                      </div>
                      <div>
                        <span className="text-gray-600">Returns:</span>
                        <div className={`font-semibold ${sipReturn >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {sipReturn >= 0 ? '+' : ''}₹{(sip.currentValue - sip.totalInvested).toLocaleString('en-IN')} ({sipReturn >= 0 ? '+' : ''}{sipReturn.toFixed(2)}%)
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-between items-center mt-3 text-xs">
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded">
                        Risk: {sip.risk}
                      </span>
                      <span className="text-gray-600">
                        📅 {sip.minInvestment} months completed
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Active SIPs</h2>
            <div className="card text-center py-8 text-gray-500">
              <div className="text-4xl mb-3">📈</div>
              <p>No active SIPs. Start a Systematic Investment Plan to build wealth gradually!</p>
            </div>
          </div>
        )}

        {/* Stock Recommendations */}
        <div className="card mb-6 bg-gradient-to-r from-blue-50 to-green-50 border-l-4 border-blue-500">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">📈 Smart Investment Recommendations</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Stock Recommendations */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-3">Top Stock Picks</h3>
              <div className="space-y-3">
                {[
                  {
                    symbol: 'RELIANCE',
                    name: 'Reliance Industries',
                    price: 2500,
                    potential: '+15-20%',
                    risk: 'Medium',
                    reason: 'Diversified conglomerate with strong oil-to-chemicals business and growing retail presence',
                    timeHorizon: '6-12 months'
                  },
                  {
                    symbol: 'INFY',
                    name: 'Infosys',
                    price: 1450,
                    potential: '+12-18%',
                    risk: 'Low-Medium',
                    reason: 'Leading IT services company with strong digital transformation demand',
                    timeHorizon: '12-18 months'
                  },
                  {
                    symbol: 'HDFCBANK',
                    name: 'HDFC Bank',
                    price: 1650,
                    potential: '+10-15%',
                    risk: 'Low',
                    reason: 'Largest private sector bank with consistent growth and low NPA',
                    timeHorizon: '12-24 months'
                  }
                ].map((stock, index) => (
                  <div key={index} className="bg-white p-3 rounded-lg shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <div className="font-semibold text-gray-900">{stock.symbol}</div>
                        <div className="text-sm text-gray-600">{stock.name}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-600">₹{stock.price}</div>
                        <div className="text-sm font-semibold text-green-600">{stock.potential}</div>
                      </div>
                    </div>
                    <div className="text-xs text-gray-700 mb-2">{stock.reason}</div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded">
                        Risk: {stock.risk}
                      </span>
                      <span className="text-gray-600">
                        📅 {stock.timeHorizon}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SIP Recommendations */}
            <div>
              <h3 className="font-semibold text-gray-800 mb-3">SIP Investment Plans</h3>
              <div className="space-y-3">
                {[
                  {
                    name: 'Tech Growth SIP',
                    stocks: ['TCS', 'INFY', 'WIPRO'],
                    monthlyAmount: 5000,
                    expectedReturn: '18-22%',
                    risk: 'Medium-High',
                    description: 'Invest in top IT companies for long-term growth',
                    minInvestment: 6-12
                  },
                  {
                    name: 'Blue Chip SIP',
                    stocks: ['RELIANCE', 'HDFCBANK', 'ICICIBANK'],
                    monthlyAmount: 3000,
                    expectedReturn: '12-15%',
                    risk: 'Low-Medium',
                    description: 'Stable investment in market leaders',
                    minInvestment: 12-24
                  },
                  {
                    name: 'Balanced Portfolio SIP',
                    stocks: ['HDFCBANK', 'TCS', 'SUNPHARMA'],
                    monthlyAmount: 4000,
                    expectedReturn: '14-18%',
                    risk: 'Medium',
                    description: 'Mix of banking, IT, and pharma for diversification',
                    minInvestment: 12-18
                  }
                ].map((sip, index) => (
                  <div key={index} className="bg-white p-3 rounded-lg shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <div className="font-semibold text-gray-900">{sip.name}</div>
                        <div className="text-xs text-gray-600">{sip.stocks.join(', ')}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-600">₹{sip.monthlyAmount}/mo</div>
                        <div className="text-sm font-semibold text-green-600">{sip.expectedReturn}</div>
                      </div>
                    </div>
                    <div className="text-xs text-gray-700 mb-2">{sip.description}</div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded">
                        Risk: {sip.risk}
                      </span>
                      <span className="text-gray-600">
                        ⏰ {sip.minInvestment} months min
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Risk Disclaimer */}
          <div className="mt-4 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
            <div className="flex items-start">
              <i className="fas fa-exclamation-triangle text-yellow-600 mr-2 mt-1"></i>
              <div className="text-sm text-yellow-800">
                <strong>Risk Warning:</strong> All investments carry risk. Past performance doesn't guarantee future returns. 
                Please invest based on your risk appetite and financial goals. Consult a financial advisor if needed.
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Stock Selection */}
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Select Stock</h2>
            <div className="mb-3">
              <input
                type="text"
                value={stockSearch}
                onChange={(e) => setStockSearch(e.target.value)}
                placeholder="Search stocks by name or code (e.g., TCS, Reliance)"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            {stockSearchError && (
              <div className="text-sm text-warning mb-3">{stockSearchError}</div>
            )}
            {isSearchingStocks && (
              <div className="text-sm text-gray-500 mb-3">Searching...</div>
            )}
            <div className="space-y-2">
              {displayedStocks.map(stock => {
                const currentPrice = realTimePrices[stock.symbol] || stock.price;
                const priceChange = currentPrice - stock.price;
                return (
                  <div
                    key={stock.symbol}
                    onClick={() => setSelectedStock(stock)}
                    className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                      selectedStock?.symbol === stock.symbol
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-semibold text-gray-900">{stock.symbol}</div>
                        <div className="text-sm text-gray-600">{stock.name}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold text-gray-900">₹{currentPrice.toFixed(2)}</div>
                        <div className={`text-sm font-medium ${
                          priceChange >= 0 ? 'text-success' : 'text-warning'
                        }`}>
                          {priceChange >= 0 ? '+' : ''}{priceChange.toFixed(2)}%
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
              {displayedStocks.length === 0 && !isSearchingStocks && (
                <div className="text-sm text-gray-500 text-center py-6">
                  No stocks found.
                </div>
              )}
            </div>
          </div>

          {/* Trading Panel */}
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Place Order</h2>
            
            {selectedStock ? (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Selected Stock
                  </label>
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <div className="font-semibold">{selectedStock.symbol}</div>
                    <div className="text-sm text-gray-600">{selectedStock.name}</div>
                    <div className="text-lg font-bold text-gray-900 mt-1">
                      ₹{(realTimePrices[selectedStock.symbol] || selectedStock.price).toFixed(2)}
                      <span className={`ml-2 text-sm ${
                        (realTimePrices[selectedStock.symbol] || selectedStock.price) >= selectedStock.price ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {((realTimePrices[selectedStock.symbol] || selectedStock.price) - selectedStock.price) >= 0 ? '+' : ''}
                        {((realTimePrices[selectedStock.symbol] || selectedStock.price) - selectedStock.price).toFixed(2)}%
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Order Type
                  </label>
                  <select
                    value={orderType}
                    onChange={(e) => setOrderType(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="market">Market</option>
                    <option value="limit">Limit</option>
                    <option value="stop">Stop Loss</option>
                    <option value="bracket">Bracket (SL/TP)</option>
                  </select>
                </div>

                {(orderType === 'limit' || orderType === 'bracket') && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Limit Price
                    </label>
                    <input
                      type="number"
                      value={limitPrice}
                      onChange={(e) => setLimitPrice(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter limit price"
                    />
                  </div>
                )}

                {(orderType === 'stop' || orderType === 'bracket') && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Stop Loss
                    </label>
                    <input
                      type="number"
                      value={stopLoss}
                      onChange={(e) => setStopLoss(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter stop loss price"
                    />
                  </div>
                )}

                {orderType === 'bracket' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Take Profit
                    </label>
                    <input
                      type="number"
                      value={takeProfit}
                      onChange={(e) => setTakeProfit(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter take profit price"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Order Side
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setTradeType('buy')}
                      className={`py-2 px-4 rounded-lg font-medium transition-colors ${
                        tradeType === 'buy'
                          ? 'bg-green-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      Buy
                    </button>
                    <button
                      onClick={() => setTradeType('sell')}
                      className={`py-2 px-4 rounded-lg font-medium transition-colors ${
                        tradeType === 'sell'
                          ? 'bg-red-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      Sell
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Quantity
                    <span className="ml-2 text-xs text-gray-500">
                      (Max: {calculatePositionSize() || quantity})
                    </span>
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Risk per Trade (%)
                  </label>
                  <input
                    type="range"
                    min="0.5"
                    max="5"
                    step="0.5"
                    value={riskPercent}
                    onChange={(e) => setRiskPercent(parseFloat(e.target.value))}
                    className="w-full"
                  />
                  <div className="text-center text-sm text-gray-600">{riskPercent}%</div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setShowRiskCalculator(!showRiskCalculator)}
                    className="py-2 px-3 bg-blue-100 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-200"
                  >
                    Risk Calculator
                  </button>
                  <button
                    onClick={() => setShowJournal(!showJournal)}
                    className="py-2 px-3 bg-purple-100 text-purple-700 rounded-lg text-sm font-medium hover:bg-purple-200"
                  >
                    Trade Journal
                  </button>
                </div>

                {showRiskCalculator && (
                  <div className="p-3 bg-gray-50 rounded-lg text-sm">
                    <div className="font-semibold mb-2">Position Sizing</div>
                    <div>Risk Amount: ₹{((balance * riskPercent) / 100).toFixed(2)}</div>
                    <div>Risk per Share: ₹{Math.abs((realTimePrices[selectedStock?.symbol] || selectedStock?.price) - parseFloat(stopLoss || 0)).toFixed(2)}</div>
                    <div>Max Quantity: {calculatePositionSize()}</div>
                    <div>Max Loss: ₹{((balance * riskPercent) / 100).toFixed(2)}</div>
                  </div>
                )}

                <div className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex justify-between text-sm">
                    <span>Total Cost:</span>
                    <span className="font-semibold">
                      ₹{((realTimePrices[selectedStock?.symbol] || selectedStock?.price) * quantity).toFixed(2)}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setShowConfirmModal(true)}
                  className={`w-full py-3 rounded-lg font-medium transition-colors ${
                    tradeType === 'buy'
                      ? 'bg-green-600 text-white hover:bg-green-700'
                      : 'bg-red-600 text-white hover:bg-red-700'
                  }`}
                >
                  {tradeType === 'buy' ? 'Place Buy Order' : 'Place Sell Order'}
                </button>
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <i className="fas fa-chart-line text-4xl mb-3"></i>
                <p>Select a stock to start trading</p>
              </div>
            )}
          </div>
        </div>

        {/* Trade Journal Modal */}
        {showJournal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 max-w-4xl w-full max-h-[80vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold text-gray-900">Trade Journal</h3>
                <button
                  onClick={() => setShowJournal(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-2">Time</th>
                      <th className="text-left py-2">Symbol</th>
                      <th className="text-left py-2">Type</th>
                      <th className="text-left py-2">Order</th>
                      <th className="text-left py-2">Qty</th>
                      <th className="text-left py-2">Price</th>
                      <th className="text-left py-2">SL</th>
                      <th className="text-left py-2">TP</th>
                      <th className="text-left py-2">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tradeJournal.map((trade, i) => (
                      <tr key={i} className="border-b">
                        <td className="py-2">{new Date(trade.timestamp).toLocaleString()}</td>
                        <td className="py-2">{trade.symbol}</td>
                        <td className="py-2">
                          <span className={`px-2 py-1 rounded text-xs ${
                            trade.type === 'buy' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                          }`}>
                            {trade.type}
                          </span>
                        </td>
                        <td className="py-2">{trade.orderType}</td>
                        <td className="py-2">{trade.quantity}</td>
                        <td className="py-2">₹{trade.price.toFixed(2)}</td>
                        <td className="py-2">{trade.stopLoss ? `₹${trade.stopLoss.toFixed(2)}` : '-'}</td>
                        <td className="py-2">{trade.takeProfit ? `₹${trade.takeProfit.toFixed(2)}` : '-'}</td>
                        <td className="py-2">
                          <span className={`px-2 py-1 rounded text-xs ${
                            trade.status === 'executed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {trade.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Portfolio Holdings */}
        {portfolio.length > 0 && (
          <div className="card mt-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Your Holdings</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-2 text-sm font-medium text-gray-700">Stock</th>
                    <th className="text-right py-2 text-sm font-medium text-gray-700">Quantity</th>
                    <th className="text-right py-2 text-sm font-medium text-gray-700">Avg Price</th>
                    <th className="text-right py-2 text-sm font-medium text-gray-700">Current Price</th>
                    <th className="text-right py-2 text-sm font-medium text-gray-700">P&L</th>
                  </tr>
                </thead>
                <tbody>
                  {portfolio.map(holding => {
                    const currentStock = stocks.find(s => s.symbol === holding.symbol);
                    const currentValue = currentStock ? currentStock.price * holding.quantity : 0;
                    const costValue = holding.avgPrice * holding.quantity;
                    const pnl = currentValue - costValue;
                    const pnlPercent = (pnl / costValue) * 100;

                    return (
                      <tr key={holding.symbol} className="border-b border-gray-100">
                        <td className="py-3">
                          <div>
                            <div className="font-medium">{holding.symbol}</div>
                            <div className="text-sm text-gray-600">{holding.name}</div>
                          </div>
                        </td>
                        <td className="text-right py-3">{holding.quantity}</td>
                        <td className="text-right py-3">₹{holding.avgPrice.toFixed(2)}</td>
                        <td className="text-right py-3">₹{currentStock ? currentStock.price.toFixed(2) : '0.00'}</td>
                        <td className={`text-right py-3 font-medium ${pnl >= 0 ? 'text-success' : 'text-warning'}`}>
                          {pnl >= 0 ? '+' : ''}₹{pnl.toFixed(2)} ({pnlPercent >= 0 ? '+' : ''}{pnlPercent.toFixed(2)}%)
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Confirmation Modal */}
        {showConfirmModal && selectedStock && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Confirm {tradeType === 'buy' ? 'Buy' : 'Sell'} Order
              </h3>
              <div className="space-y-2 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Stock:</span>
                  <span className="font-medium">{selectedStock.symbol}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Quantity:</span>
                  <span className="font-medium">{quantity}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Price:</span>
                  <span className="font-medium">₹{selectedStock.price.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-semibold text-lg">
                  <span>Total:</span>
                  <span>₹{(selectedStock.price * quantity).toFixed(2)}</span>
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowConfirmModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleTrade}
                  className={`flex-1 px-4 py-2 rounded-lg text-white font-medium ${
                    tradeType === 'buy' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'
                  }`}
                >
                  Confirm {tradeType === 'buy' ? 'Buy' : 'Sell'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TradingPage;
