import React, { useEffect, useRef, useState } from 'react';

const TradingViewWidget = ({ symbol, theme = 'light' }) => {
  const containerRef = useRef(null);
  const scriptRef = useRef(null);
  const [loadError, setLoadError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!containerRef.current) return;

    setIsLoading(true);
    setLoadError(false);

    // Clear previous content
    containerRef.current.innerHTML = '';

    // Create unique container ID
    const containerId = `tradingview_chart_${Math.random().toString(36).slice(2)}`;
    containerRef.current.id = containerId;

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
    script.async = true;
    script.type = 'text/javascript';
    scriptRef.current = script;
    
    script.onload = () => {
      setIsLoading(false);
      console.log('TradingView widget loaded successfully');
    };
    
    script.onerror = () => {
      setLoadError(true);
      setIsLoading(false);
      console.error('Failed to load TradingView widget');
    };

    // TradingView embed expects configuration as the script's innerHTML
    script.innerHTML = JSON.stringify({
      autosize: true,
      symbol,
      interval: 'D',
      timezone: 'Asia/Kolkata',
      theme,
      style: '1',
      locale: 'en',
      allow_symbol_change: true,
      calendar: false,
      support_host: 'https://www.tradingview.com',
      container_id: containerId
    });

    containerRef.current.appendChild(script);

    // Cleanup
    return () => {
      if (scriptRef.current && scriptRef.current.parentNode) {
        try {
          scriptRef.current.parentNode.removeChild(scriptRef.current);
        } catch (error) {
          console.log('Script cleanup error:', error);
        }
      }
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [symbol, theme]);

  if (loadError) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="p-4 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-900">Professional Chart - {symbol}</h3>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <span className="text-yellow-500">⚠️</span>
              <span>Chart Loading Error</span>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center h-96 bg-gray-50">
          <div className="text-center">
            <span className="text-4xl text-yellow-500 mb-4">⚠️</span>
            <p className="text-gray-600 mb-2">Unable to load TradingView chart</p>
            <p className="text-sm text-gray-500">Please check your internet connection</p>
            <button 
              onClick={() => window.location.reload()} 
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-200">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold text-gray-900">Professional Chart - {symbol}</h3>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            {isLoading ? (
              <>
                <span className="text-blue-600">⟳</span>
                <span>Loading...</span>
              </>
            ) : (
              <>
                <span className="text-green-600">📈</span>
                <span>Powered by TradingView</span>
              </>
            )}
          </div>
        </div>
      </div>
      <div className="relative">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-50 z-10">
            <div className="text-center">
              <span className="text-3xl text-blue-600 mb-3">⟳</span>
              <p className="text-gray-600">Loading TradingView Chart...</p>
            </div>
          </div>
        )}
        <div 
          ref={containerRef} 
          className="w-full" 
          style={{ height: '500px' }} 
        />
      </div>
    </div>
  );
};

export default TradingViewWidget;
