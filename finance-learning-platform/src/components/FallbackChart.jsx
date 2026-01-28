import React, { useState, useEffect } from 'react';

const FallbackChart = ({ symbol }) => {
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Generate mock chart data for demonstration
    const generateMockData = () => {
      const data = [];
      const basePrice = 2000 + Math.random() * 1000;
      const now = new Date();
      
      for (let i = 30; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);
        
        const randomChange = (Math.random() - 0.5) * basePrice * 0.05;
        const price = basePrice + randomChange + (Math.random() - 0.5) * 100;
        const volume = Math.floor(Math.random() * 1000000) + 500000;
        
        data.push({
          date: date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
          price: price,
          volume: volume,
          change: i === 30 ? 0 : price - data[data.length - 1].price
        });
      }
      
      return data;
    };

    setTimeout(() => {
      setChartData(generateMockData());
      setLoading(false);
    }, 1000);
  }, [symbol]);

  if (loading) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="p-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Chart - {symbol}</h3>
        </div>
        <div className="flex items-center justify-center h-96 bg-gray-50">
          <div className="text-center">
            <i className="fas fa-spinner fa-spin text-3xl text-blue-600 mb-3"></i>
            <p className="text-gray-600">Loading chart...</p>
          </div>
        </div>
      </div>
    );
  }

  const currentPrice = chartData[chartData.length - 1]?.price || 0;
  const previousPrice = chartData[chartData.length - 2]?.price || currentPrice;
  const priceChange = currentPrice - previousPrice;
  const percentChange = previousPrice > 0 ? (priceChange / previousPrice) * 100 : 0;

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-200">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold text-gray-900">Chart - {symbol}</h3>
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="text-2xl font-bold text-gray-900">
                ₹{currentPrice.toFixed(2)}
              </div>
              <div className={`text-sm font-medium ${priceChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {priceChange >= 0 ? '+' : ''}₹{priceChange.toFixed(2)} ({percentChange >= 0 ? '+' : ''}{percentChange.toFixed(2)}%)
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        {/* Simple SVG Chart */}
        <div className="h-64 mb-4">
          <svg width="100%" height="100%" viewBox="0 0 800 256">
            {/* Grid lines */}
            {[0, 64, 128, 192, 256].map((y, i) => (
              <line
                key={i}
                x1="0"
                y1={y}
                x2="800"
                y2={y}
                stroke="#e5e7eb"
                strokeWidth="1"
              />
            ))}
            
            {/* Price line */}
            <polyline
              fill="none"
              stroke={priceChange >= 0 ? '#10b981' : '#ef4444'}
              strokeWidth="2"
              points={chartData.map((point, index) => {
                const x = (index / (chartData.length - 1)) * 800;
                const maxPrice = Math.max(...chartData.map(d => d.price));
                const minPrice = Math.min(...chartData.map(d => d.price));
                const y = 256 - ((point.price - minPrice) / (maxPrice - minPrice)) * 256;
                return `${x},${y}`;
              }).join(' ')}
            />
            
            {/* Data points */}
            {chartData.map((point, index) => {
              const x = (index / (chartData.length - 1)) * 800;
              const maxPrice = Math.max(...chartData.map(d => d.price));
              const minPrice = Math.min(...chartData.map(d => d.price));
              const y = 256 - ((point.price - minPrice) / (maxPrice - minPrice)) * 256;
              
              return (
                <circle
                  key={index}
                  cx={x}
                  cy={y}
                  r="3"
                  fill={priceChange >= 0 ? '#10b981' : '#ef4444'}
                  className="opacity-50"
                />
              );
            })}
          </svg>
        </div>
        
        {/* Chart Info */}
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div className="text-center p-3 bg-gray-50 rounded">
            <div className="text-gray-600">Period</div>
            <div className="font-semibold">30 Days</div>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded">
            <div className="text-gray-600">Data Points</div>
            <div className="font-semibold">{chartData.length}</div>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded">
            <div className="text-gray-600">Type</div>
            <div className="font-semibold">Line Chart</div>
          </div>
        </div>
        
        <div className="mt-4 p-3 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-800">
            <i className="fas fa-info-circle mr-2"></i>
            This is a demo chart. Real-time data would be available in production.
          </p>
        </div>
      </div>
    </div>
  );
};

export default FallbackChart;
