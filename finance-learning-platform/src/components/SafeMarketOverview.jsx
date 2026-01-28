import React, { useEffect, useMemo, useRef, useState } from 'react';

const SafeMarketOverview = ({ selectedSymbol }) => {
  const containerRef = useRef(null);
  const widgetRef = useRef(null);
  const [loadError, setLoadError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [retryCount, setRetryCount] = useState(0);

  const selectedLabel = useMemo(() => {
    if (!selectedSymbol) return null;
    const parts = String(selectedSymbol).split(':');
    return parts.length > 1 ? parts[1] : parts[0];
  }, [selectedSymbol]);

  const symbols = useMemo(() => {
    const list = [];

    if (selectedSymbol) {
      list.push({
        s: selectedSymbol,
        d: selectedLabel || selectedSymbol
      });
    }

    list.push(
      { s: 'INDEX:NIFTY', d: 'NIFTY 50' },
      { s: 'INDEX:BANKNIFTY', d: 'BANK NIFTY' },
      { s: 'INDEX:SENSEX', d: 'SENSEX' },
      { s: 'FOREX:USDINR', d: 'USD/INR' },
      { s: 'COMMODITY:GOLD1!', d: 'GOLD' },
      { s: 'COMMODITY:CRUDEOIL', d: 'CRUDE OIL' }
    );

    return list;
  }, [selectedSymbol, selectedLabel]);

  useEffect(() => {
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
    const containerId = `tradingview_market_overview_${Date.now()}`;
    containerRef.current.id = containerId;

    // Create a div for the widget
    const widgetDiv = document.createElement('div');
    widgetDiv.style.height = '400px';
    widgetDiv.style.width = '100%';
    containerRef.current.appendChild(widgetDiv);
    widgetRef.current = widgetDiv;

    // Create script element
    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.async = true;
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-market-overview.js';
    
    script.innerHTML = JSON.stringify({
      "autosize": true,
      "symbols": symbols,
      "chartOnly": false,
      "locale": "en",
      "colorTheme": "light",
      "isTransparent": false,
      "showVolume": false,
      "showMA": false,
      "hideDateRanges": false,
      "hideMarketStatus": false,
      "hideSymbolLogo": false,
      "scalePosition": "right",
      "scaleMode": "Normal",
      "fontFamily": "-apple-system, BlinkMacSystemFont, \"Trebuchet MS\", Roboto, sans-serif",
      "fontSize": "10",
      "noTimeScale": false,
      "valuesTracking": "1",
      "changeMode": "price-and-percent",
      "fontColor": "#000",
      "colorUnderChartBackground": "#ffffff",
      "colorGridLines": "#e1e3e6",
      "scaleTextColor": "#666",
      "belowLineFillColor": "#e6f4ff",
      "belowLineColor": "#4a8ff7",
      "aboveLineFillColor": "rgba(255, 255, 255, 0)",
      "aboveLineColor": "#4a8ff7",
      "container_id": containerId
    });

    // Add timeout for loading
    const timeoutId = setTimeout(() => {
      if (isLoading) {
        console.log('Market overview loading timeout, retrying...');
        setRetryCount(prev => prev + 1);
      }
    }, 5000);

    script.onload = () => {
      clearTimeout(timeoutId);
      setIsLoading(false);
      console.log('Market overview loaded successfully');
    };
    
    script.onerror = () => {
      clearTimeout(timeoutId);
      console.log('Market overview script loading failed, retrying...');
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
          console.log('Market overview cleanup error:', error);
        }
      }
    };
  }, [symbols, retryCount, isLoading]);

  const handleRetry = () => {
    setRetryCount(0);
    setLoadError(false);
    setIsLoading(true);
  };

  if (loadError) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="p-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Market Overview</h3>
          <p className="text-sm text-gray-600">
            {selectedLabel ? `Selected: ${selectedLabel} • ` : ''}Indices, Forex & Commodities
          </p>
        </div>
        <div className="flex items-center justify-center h-64 bg-gray-50">
          <div className="text-center p-8">
            <span className="text-4xl text-yellow-500 mb-4 block">📊</span>
            <p className="text-gray-600 mb-2">Unable to load market overview</p>
            <p className="text-sm text-gray-500 mb-4">External service may be temporarily unavailable</p>
            <div className="space-y-2">
              <button 
                onClick={handleRetry} 
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 block w-full"
              >
                Retry Loading
              </button>
              <p className="text-xs text-gray-400">
                Trading functionality works normally - this is just the market display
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
          <h3 className="text-lg font-semibold text-gray-900">Market Overview</h3>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            {isLoading ? (
              <>
                <span className="text-blue-600 animate-spin">⟳</span>
                <span>Loading{retryCount > 0 ? ` (Retry ${retryCount})` : ''}...</span>
              </>
            ) : (
              <>
                <span className="text-green-600">📊</span>
                <span>Live Markets</span>
              </>
            )}
          </div>
        </div>
        <p className="text-sm text-gray-600">
          {selectedLabel ? `Selected: ${selectedLabel} • ` : ''}Indices, Forex & Commodities
        </p>
      </div>
      <div className="relative">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-50 z-10">
            <div className="text-center">
              <span className="text-3xl text-blue-600 mb-3 animate-spin block">⟳</span>
              <p className="text-gray-600">
                Loading Market Overview{retryCount > 0 ? ` (Attempt ${retryCount + 1})` : ''}...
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
          style={{ height: '400px' }}
        />
      </div>
    </div>
  );
};

export default SafeMarketOverview;
