import React, { useState, useEffect } from 'react';
import dataService from '../services/dataService';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js';

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend, ArcElement);

const PortfolioPage = () => {
  const [portfolio, setPortfolio] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load portfolio data on component mount
  useEffect(() => {
    const loadPortfolio = async () => {
      try {
        setLoading(true);
        // Try to fetch from backend first
        const portfolioData = await dataService.fetchPortfolio();
        const holdings = portfolioData.holdings || [];
        
        // Add current prices for holdings (simulate real-time data)
        const holdingsWithPrices = holdings.map(holding => ({
          ...holding,
          currentPrice: holding.avgPrice * (1 + (Math.random() - 0.5) * 0.05), // ±2.5% variation
          sector: 'Technology' // Default sector for demo
        }));
        
        setPortfolio(holdingsWithPrices);
      } catch (error) {
        console.error('Failed to load portfolio:', error);
        // Fallback to empty portfolio
        setPortfolio([]);
      } finally {
        setLoading(false);
      }
    };

    loadPortfolio();
    
    // Refresh portfolio every 5 seconds for real-time updates
    const interval = setInterval(loadPortfolio, 5000);
    return () => clearInterval(interval);
  }, []);

  const [selectedTimeframe, setSelectedTimeframe] = useState('1M');
  const timeframes = ['1D', '1W', '1M', '3M', '6M', '1Y'];

  // Calculate portfolio metrics
  const calculateMetrics = () => {
    let totalInvestment = 0;
    let currentValue = 0;
    let totalGainLoss = 0;

    portfolio.forEach(holding => {
      const investment = holding.quantity * holding.avgPrice;
      const current = holding.quantity * holding.currentPrice;
      
      totalInvestment += investment;
      currentValue += current;
      totalGainLoss += (current - investment);
    });

    const totalReturnPercentage = totalInvestment > 0 ? (totalGainLoss / totalInvestment) * 100 : 0;

    return {
      totalInvestment,
      currentValue,
      totalGainLoss,
      totalReturnPercentage
    };
  };

  const metrics = calculateMetrics();
  
  // Debug logging
  console.log('Portfolio data:', portfolio);
  console.log('Metrics:', metrics);

  // Generate performance data for charts
  const generatePerformanceData = () => {
    const labels = [];
    const portfolioValues = [];
    const investmentValues = [];
    
    // Generate last 30 days of data
    const days = 30;
    const baseValue = metrics.totalInvestment;
    const currentValue = metrics.currentValue;
    
    for (let i = days; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      labels.push(date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }));
      
      // Simulate portfolio growth/decline with some randomness
      const progress = (days - i) / days;
      const randomVariation = (Math.random() - 0.5) * baseValue * 0.02;
      const portfolioValue = baseValue + (currentValue - baseValue) * progress + randomVariation;
      
      portfolioValues.push(portfolioValue);
      investmentValues.push(baseValue);
    }
    
    return { labels, portfolioValues, investmentValues };
  };

  // Generate sector allocation data
  const generateSectorData = () => {
    const sectors = {};
    portfolio.forEach(holding => {
      const value = holding.quantity * holding.currentPrice;
      // Assign proper sectors based on stock symbols
      let sector = 'Technology'; // default
      if (holding.symbol === 'TCS' || holding.symbol === 'INFY' || holding.symbol === 'WIPRO') {
        sector = 'Technology';
      } else if (holding.symbol === 'HDFCBANK' || holding.symbol === 'ICICIBANK' || holding.symbol === 'SBIN') {
        sector = 'Banking';
      } else if (holding.symbol === 'RELIANCE' || holding.symbol === 'ONGC') {
        sector = 'Energy';
      } else if (holding.symbol === 'SUNPHARMA' || holding.symbol === 'DRREDDY') {
        sector = 'Pharmaceuticals';
      } else if (holding.symbol === 'HINDUNILVER' || holding.symbol === 'ITC') {
        sector = 'Consumer Goods';
      } else if (holding.symbol === 'TATAMOTORS' || holding.symbol === 'MARUTI') {
        sector = 'Automobile';
      }
      
      sectors[sector] = (sectors[sector] || 0) + value;
    });
    
    // If no sectors, add default data
    if (Object.keys(sectors).length === 0) {
      sectors['No Holdings'] = 0;
    }
    
    const result = {
      labels: Object.keys(sectors),
      data: Object.values(sectors),
      backgroundColor: [
        '#3B82F6', // Technology - Blue
        '#10B981', // Banking - Green
        '#F59E0B', // Energy - Yellow
        '#EF4444', // Pharmaceuticals - Red
        '#8B5CF6', // Consumer Goods - Purple
        '#EC4899', // Automobile - Pink
        '#6366F1', // Other - Indigo
        '#14B8A6'  // No Holdings - Teal
      ]
    };
    
    console.log('Sector data:', result);
    return result;
  };

  // Generate holding performance data
  const generateHoldingPerformance = () => {
    const labels = [];
    const returns = [];
    
    portfolio.forEach(holding => {
      labels.push(holding.symbol);
      const returnPercent = ((holding.currentPrice - holding.avgPrice) / holding.avgPrice) * 100;
      returns.push(returnPercent);
    });
    
    // If no holdings, add default data
    if (labels.length === 0) {
      labels.push('No Holdings');
      returns.push(0);
    }
    
    const result = { labels, returns };
    console.log('Holding performance:', result);
    return result;
  };

  const performanceData = generatePerformanceData();
  const sectorData = generateSectorData();
  const holdingPerformance = generateHoldingPerformance();

  console.log('Performance data:', performanceData);
  console.log('Sector data:', sectorData);
  console.log('Holding performance:', holdingPerformance);

  // Chart configurations
  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Portfolio Performance Over Time'
      }
    },
    scales: {
      y: {
        beginAtZero: false,
        ticks: {
          callback: function(value) {
            return '₹' + value.toLocaleString('en-IN');
          }
        }
      }
    }
  };

  const barChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      title: {
        display: true,
        text: 'Individual Stock Returns (%)'
      }
    },
    scales: {
      y: {
        ticks: {
          callback: function(value) {
            return value + '%';
          }
        }
      }
    }
  };

  const doughnutChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right',
      },
      title: {
        display: true,
        text: 'Sector Allocation'
      }
    }
  };

  const lineChartData = {
    labels: performanceData.labels,
    datasets: [
      {
        label: 'Portfolio Value',
        data: performanceData.portfolioValues,
        borderColor: '#3B82F6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        borderWidth: 2,
        fill: true,
        tension: 0.4
      },
      {
        label: 'Investment Value',
        data: performanceData.investmentValues,
        borderColor: '#10B981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        borderWidth: 2,
        borderDash: [5, 5],
        fill: false
      }
    ]
  };

  const barChartData = {
    labels: holdingPerformance.labels,
    datasets: [
      {
        label: 'Return %',
        data: holdingPerformance.returns,
        backgroundColor: holdingPerformance.returns.map(value => 
          value >= 0 ? '#10B981' : '#EF4444'
        ),
        borderWidth: 0
      }
    ]
  };

  const doughnutChartData = {
    labels: sectorData.labels,
    datasets: [
      {
        data: sectorData.data,
        backgroundColor: sectorData.backgroundColor,
        borderWidth: 2,
        borderColor: '#ffffff'
      }
    ]
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Portfolio Analysis</h1>
          <p className="text-gray-600">Track your investment performance and allocation</p>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="card text-center py-8">
            <div className="text-2xl text-gray-500 mb-2">Loading portfolio data...</div>
            <div className="text-gray-400">Fetching your latest holdings</div>
          </div>
        )}

        {/* Empty State */}
        {!loading && portfolio.length === 0 && (
          <div className="card text-center py-8">
            <div className="text-4xl mb-3">📊</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No Holdings Found</h3>
            <p className="text-gray-500 mb-4">Start trading to see your portfolio analysis here</p>
            <a href="/trading" className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Go to Trading
            </a>
          </div>
        )}

        {/* Portfolio Content */}
        {!loading && portfolio.length > 0 && (
          <>
            <div className="grid md:grid-cols-4 gap-4 mb-6">
              <div className="card">
                <div className="text-sm text-gray-600 mb-1">Total Investment</div>
                <div className="text-2xl font-bold text-gray-900">₹{metrics.totalInvestment.toLocaleString('en-IN')}</div>
              </div>
              <div className="card">
                <div className="text-sm text-gray-600 mb-1">Current Value</div>
                <div className="text-2xl font-bold text-blue-600">₹{metrics.currentValue.toLocaleString('en-IN')}</div>
              </div>
              <div className="card">
                <div className="text-sm text-gray-600 mb-1">Total P&L</div>
                <div className={`text-2xl font-bold ${metrics.totalGainLoss >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {metrics.totalGainLoss >= 0 ? '+' : ''}₹{metrics.totalGainLoss.toLocaleString('en-IN')}
                </div>
              </div>
              <div className="card">
                <div className="text-sm text-gray-600 mb-1">Return %</div>
                <div className={`text-2xl font-bold ${metrics.totalReturnPercentage >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {metrics.totalReturnPercentage >= 0 ? '+' : ''}{metrics.totalReturnPercentage.toFixed(2)}%
                </div>
              </div>
            </div>

            {/* Performance Charts */}
            <div className="grid lg:grid-cols-2 gap-6 mb-6">
              {/* Portfolio Performance Chart */}
              <div className="card">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-semibold text-gray-900">Performance</h2>
                  <div className="flex gap-2">
                    {timeframes.map(timeframe => (
                      <button
                        key={timeframe}
                        onClick={() => setSelectedTimeframe(timeframe)}
                        className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                          selectedTimeframe === timeframe
                            ? 'bg-blue-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {timeframe}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="h-64">
                  {portfolio.length > 0 ? (
                    <Line data={lineChartData} options={lineChartOptions} />
                  ) : (
                    <div className="h-full flex items-center justify-center text-gray-500">
                      <div className="text-center">
                        <i className="fas fa-chart-line text-4xl mb-3"></i>
                        <p>No portfolio data available</p>
                        <p className="text-sm">Buy stocks to see performance charts</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-4 text-sm text-gray-600">
                  <div className="flex justify-between mb-2">
                    <span>Starting Value:</span>
                    <span>₹{metrics.totalInvestment.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span>Current Value:</span>
                    <span>₹{metrics.currentValue.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Return:</span>
                    <span className={metrics.totalGainLoss >= 0 ? 'text-green-600' : 'text-red-600'}>
                      {metrics.totalGainLoss >= 0 ? '+' : ''}₹{metrics.totalGainLoss.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>

              {/* Sector Allocation Chart */}
              <div className="card">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Sector Allocation</h2>
                <div className="h-64">
                  {portfolio.length > 0 ? (
                    <Doughnut data={doughnutChartData} options={doughnutChartOptions} />
                  ) : (
                    <div className="h-full flex items-center justify-center text-gray-500">
                      <div className="text-center">
                        <i className="fas fa-chart-pie text-4xl mb-3"></i>
                        <p>No sector data available</p>
                        <p className="text-sm">Buy stocks to see sector allocation</p>
                      </div>
                    </div>
                  )}
                </div>
                <div className="mt-4 text-sm text-gray-600">
                  <div className="flex justify-between items-center">
                    <span>Total Sectors:</span>
                    <span>{sectorData.labels.length}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Individual Stock Performance */}
            <div className="card mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Individual Stock Performance</h2>
              <div className="h-64">
                  {portfolio.length > 0 ? (
                    <Bar data={barChartData} options={barChartOptions} />
                  ) : (
                    <div className="h-full flex items-center justify-center text-gray-500">
                      <div className="text-center">
                        <i className="fas fa-chart-bar text-4xl mb-3"></i>
                        <p>No stock performance data available</p>
                        <p className="text-sm">Buy stocks to see individual performance</p>
                      </div>
                    </div>
                  )}
                </div>
              <div className="mt-4 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Best Performer:</span>
                  <span className="text-green-600">
                    {holdingPerformance.labels.length > 0 ? 
                      `${holdingPerformance.labels[holdingPerformance.returns.indexOf(Math.max(...holdingPerformance.returns))]} (+${Math.max(...holdingPerformance.returns).toFixed(2)}%)` : 
                      'N/A'
                    }
                  </span>
                </div>
                <div className="flex justify-between mt-1">
                  <span>Worst Performer:</span>
                  <span className="text-red-600">
                    {holdingPerformance.labels.length > 0 ? 
                      `${holdingPerformance.labels[holdingPerformance.returns.indexOf(Math.min(...holdingPerformance.returns))]} (${Math.min(...holdingPerformance.returns).toFixed(2)}%)` : 
                      'N/A'
                    }
                  </span>
                </div>
              </div>
            </div>

            {/* Holdings Table */}
            <div className="card mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Your Holdings</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-2 text-sm font-medium text-gray-700">Symbol</th>
                      <th className="text-right py-2 text-sm font-medium text-gray-700">Quantity</th>
                      <th className="text-right py-2 text-sm font-medium text-gray-700">Avg Price</th>
                      <th className="text-right py-2 text-sm font-medium text-gray-700">Current Price</th>
                      <th className="text-right py-2 text-sm font-medium text-gray-700">Investment</th>
                      <th className="text-right py-2 text-sm font-medium text-gray-700">Current Value</th>
                      <th className="text-right py-2 text-sm font-medium text-gray-700">P&L</th>
                    </tr>
                  </thead>
                  <tbody>
                    {portfolio.map((holding) => {
                      const investment = holding.quantity * holding.avgPrice;
                      const currentValue = holding.quantity * holding.currentPrice;
                      const pnl = currentValue - investment;
                      const pnlPercent = (pnl / investment) * 100;

                      return (
                        <tr key={holding.symbol} className="border-b border-gray-100">
                          <td className="py-3 font-medium">{holding.symbol}</td>
                          <td className="py-3 text-right">{holding.quantity}</td>
                          <td className="py-3 text-right">₹{holding.avgPrice.toFixed(2)}</td>
                          <td className="py-3 text-right">₹{holding.currentPrice.toFixed(2)}</td>
                          <td className="py-3 text-right">₹{investment.toLocaleString('en-IN')}</td>
                          <td className="py-3 text-right">₹{currentValue.toLocaleString('en-IN')}</td>
                          <td className={`py-3 text-right font-medium ${pnl >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {pnl >= 0 ? '+' : ''}₹{pnl.toFixed(2)} ({pnlPercent >= 0 ? '+' : ''}{pnlPercent.toFixed(2)}%)
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Investment Insights */}
            <div className="card">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Investment Insights</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Diversification</h4>
                  <p className="text-sm text-gray-700">
                    Your portfolio is well-diversified across different sectors. Consider maintaining this balance to reduce risk.
                  </p>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Risk Management</h4>
                  <p className="text-sm text-gray-700">
                    Keep some cash for opportunities. Consider stop-loss levels for individual holdings to limit downside risk.
                  </p>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 mb-2">Long-term Perspective</h4>
                  <p className="text-sm text-gray-700">
                    Focus on long-term wealth creation. Avoid frequent trading based on short-term market movements.
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default PortfolioPage;
