import React, { useEffect, useRef, useState } from 'react';

const TradingViewTicker = () => {
  const containerRef = useRef(null);
  const [prices, setPrices] = useState({
    'NSE:RELIANCE': { price: 2850.75, change: 1.2 },
    'NSE:TCS': { price: 3750.50, change: -0.8 },
    'NSE:HDFCBANK': { price: 1650.25, change: 0.5 },
    'NSE:INFY': { price: 1450.80, change: 1.8 },
    'NSE:ITC': { price: 450.30, change: -0.3 }
  });

  useEffect(() => {
    if (containerRef.current && window.TradingView) {
      // Create TradingView ticker widget
      new window.TradingView.widget({
        width: '100%',
        height: 80,
        symbols: [
          {
            "title": "RELIANCE",
            "proName": "NSE:RELIANCE"
          },
          {
            "title": "TCS",
            "proName": "NSE:TCS"
          },
          {
            "title": "HDFC BANK",
            "proName": "NSE:HDFCBANK"
          },
          {
            "title": "INFY",
            "proName": "NSE:INFY"
          },
          {
            "title": "ITC",
            "proName": "NSE:ITC"
          }
        ],
        colorTheme: "light",
        isTransparent: false,
        showSymbolLogo: true,
        displayMode: "regular",
        locale: "en",
        container_id: containerRef.current.id
      });
    }
  }, []);

  // Load TradingView script
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js';
    script.async = true;
    script.onload = () => {
      // Script loaded
    };
    document.head.appendChild(script);

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-lg font-semibold text-gray-900">Market Ticker</h3>
        <span className="text-sm text-gray-600">Live Prices</span>
      </div>
      <div 
        id="tradingview_ticker"
        ref={containerRef}
        className="w-full"
      />
    </div>
  );
};

export default TradingViewTicker;
