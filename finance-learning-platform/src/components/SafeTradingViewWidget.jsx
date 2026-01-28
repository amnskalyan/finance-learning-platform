import React, { useEffect, useRef, useState } from 'react';

const SafeTradingViewWidget = ({ symbol, theme = 'light', height = '500px' }) => {
  const containerRef = useRef(null);
  const widgetRef = useRef(null);
  const [loadError, setLoadError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (!containerRef.current) return;
    if (retryCount > 2) {
      setLoadError(true);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setLoadError(false);

    // Clear previous content
    if (containerRef.current) {
      containerRef.current.innerHTML = '';
    }

    // Create unique container ID
    const containerId = `tradingview_chart_${symbol}_${Date.now()}`;
    containerRef.current.id = containerId;

    // Create a div for the widget
    const widgetDiv = document.createElement('div');
    widgetDiv.style.height = height;
    widgetDiv.style.width = '100%';
    containerRef.current.appendChild(widgetDiv);
    widgetRef.current = widgetDiv;

    // Create script element
    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.async = true;
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
    
    script.innerHTML = JSON.stringify({
      "autosize": true,
      "symbol": symbol,
      "interval": "D",
      "timezone": "Asia/Kolkata",
      "theme": theme,
      "style": "1",
      "locale": "en",
      "allow_symbol_change": true,
      "calendar": false,
      "support_host": "https://www.tradingview.com",
      "container_id": containerId
    });

    // Add timeout for loading
    const timeoutId = setTimeout(() => {
      if (isLoading) {
        console.log('TradingView widget loading timeout, retrying...');
        setRetryCount(prev => prev + 1);
      }
    }, 5000);

    script.onload = () => {
      clearTimeout(timeoutId);
      setIsLoading(false);
      console.log('TradingView widget loaded successfully');
    };
    
    script.onerror = () => {
      clearTimeout(timeoutId);
      console.log('Script loading failed, retrying...');
      setRetryCount(prev => prev + 1);
    };

    widgetDiv.appendChild(script);

    // Cleanup
    return () => {
      clearTimeout(timeoutId);
      if (widgetRef.current && widgetRef.current.parentNode) {
        try {
          widgetRef.current.parentNode.removeChild(widgetRef.current);
        } catch (error) {
          console.log('Widget cleanup error:', error);
        }
      }
    };
  }, [symbol, theme, height, retryCount]);

  const handleRetry = () => {
    setRetryCount(0);
    setLoadError(false);
    setIsLoading(true);
  };

  if (loadError) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="p-4 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-900">Professional Chart - {symbol}</h3>
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <span className="text-yellow-500">⚠️</span>
              <span>Chart Unavailable</span>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center bg-gray-50" style={{ height }}>
          <div className="text-center p-8">
            <span className="text-4xl text-yellow-500 mb-4 block">📊</span>
            <p className="text-gray-600 mb-2">Unable to load TradingView chart</p>
            <p className="text-sm text-gray-500 mb-4">External service may be temporarily unavailable</p>
            <div className="space-y-2">
              <button 
                onClick={handleRetry} 
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 block w-full"
              >
                Retry Loading
              </button>
              <p className="text-xs text-gray-400">
                Trading functionality works normally - this is just the chart display
              </p>
            </div>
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
                <span className="text-blue-600 animate-spin">⟳</span>
                <span>Loading{retryCount > 0 ? ` (Retry ${retryCount})` : ''}...</span>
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
          <div className="absolute inset-0 flex items-center justify-center bg-gray-50 z-10" style={{ height }}>
            <div className="text-center">
              <span className="text-3xl text-blue-600 mb-3 animate-spin block">⟳</span>
              <p className="text-gray-600">
                Loading TradingView Chart{retryCount > 0 ? ` (Attempt ${retryCount + 1})` : ''}...
              </p>
              {retryCount > 0 && (
                <p className="text-xs text-gray-500 mt-2">
                  This may take a moment due to external service
                </p>
              )}
            </div>
          </div>
        )}
        <div 
          ref={containerRef} 
          className="w-full" 
          style={{ height }} 
        />
      </div>
    </div>
  );
};

export default SafeTradingViewWidget;
