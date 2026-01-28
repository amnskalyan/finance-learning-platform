import React, { useState, useEffect, useRef } from 'react';

const StockChart = ({ stock, onPriceUpdate }) => {
  const [priceData, setPriceData] = useState([]);
  const [currentPrice, setCurrentPrice] = useState(stock.price);
  const [priceChange, setPriceChange] = useState(stock.change);
  const canvasRef = useRef(null);

  // Initialize with historical data
  useEffect(() => {
    const generateHistoricalData = () => {
      const data = [];
      let basePrice = stock.price;
      const now = Date.now();
      
      // Generate 50 data points (simulating historical data)
      for (let i = 49; i >= 0; i--) {
        const variation = (Math.random() - 0.5) * basePrice * 0.02; // ±2% variation
        basePrice = basePrice + variation;
        data.push({
          time: now - (i * 60000), // 1 minute intervals
          price: basePrice
        });
      }
      return data;
    };

    setPriceData(generateHistoricalData());
  }, [stock.price]);

  // Simulate real-time price updates
  useEffect(() => {
    const interval = setInterval(() => {
      setPriceData(prevData => {
        const newPrice = prevData[prevData.length - 1].price + (Math.random() - 0.5) * prevData[prevData.length - 1].price * 0.001;
        const newChange = ((newPrice - stock.price) / stock.price) * 100;
        
        setCurrentPrice(newPrice);
        setPriceChange(newChange);
        
        // Notify parent component of price update
        if (onPriceUpdate) {
          onPriceUpdate({
            ...stock,
            price: newPrice,
            change: newChange
          });
        }
        
        // Add new data point and remove oldest to maintain 50 points
        const newData = [...prevData.slice(1), {
          time: Date.now(),
          price: newPrice
        }];
        
        return newData;
      });
    }, 2000); // Update every 2 seconds

    return () => clearInterval(interval);
  }, [stock, onPriceUpdate]);

  // Draw chart on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || priceData.length === 0) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Find min and max prices for scaling
    const prices = priceData.map(d => d.price);
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    const priceRange = maxPrice - minPrice;

    // Draw grid lines
    ctx.strokeStyle = '#e5e7eb';
    ctx.lineWidth = 1;
    
    // Horizontal grid lines
    for (let i = 0; i <= 5; i++) {
      const y = (height / 5) * i;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Draw price line
    ctx.strokeStyle = priceChange >= 0 ? '#10b981' : '#ef4444';
    ctx.lineWidth = 2;
    ctx.beginPath();

    priceData.forEach((point, index) => {
      const x = (width / (priceData.length - 1)) * index;
      const y = height - ((point.price - minPrice) / priceRange) * height;

      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });

    ctx.stroke();

    // Draw gradient fill
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, priceChange >= 0 ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)');
    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

    ctx.fillStyle = gradient;
    ctx.beginPath();

    priceData.forEach((point, index) => {
      const x = (width / (priceData.length - 1)) * index;
      const y = height - ((point.price - minPrice) / priceRange) * height;

      if (index === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });

    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();
    ctx.fill();

    // Draw current price line
    const currentY = height - ((currentPrice - minPrice) / priceRange) * height;
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(0, currentY);
    ctx.lineTo(width, currentY);
    ctx.stroke();
    ctx.setLineDash([]);

  }, [priceData, currentPrice, priceChange]);

  return (
    <div className="bg-white rounded-lg p-4 border border-gray-200">
      <div className="flex justify-between items-center mb-3">
        <div>
          <h3 className="font-semibold text-gray-900">{stock.symbol}</h3>
          <p className="text-sm text-gray-600">{stock.name}</p>
        </div>
        <div className="text-right">
          <div className="text-lg font-bold text-gray-900">
            ₹{currentPrice.toFixed(2)}
          </div>
          <div className={`text-sm font-medium ${priceChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {priceChange >= 0 ? '+' : ''}{priceChange.toFixed(2)}%
          </div>
        </div>
      </div>
      
      <div className="relative">
        <canvas
          ref={canvasRef}
          width={400}
          height={200}
          className="w-full h-48"
        />
        <div className="absolute top-2 left-2 bg-white px-2 py-1 rounded text-xs text-gray-600">
          Live
        </div>
      </div>
      
      <div className="mt-3 flex justify-between text-xs text-gray-500">
        <span>Last updated: {new Date().toLocaleTimeString()}</span>
        <span>Updates every 2s</span>
      </div>
    </div>
  );
};

export default StockChart;
