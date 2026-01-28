import React, { useEffect, useMemo, useRef, useState } from 'react';

const MarketOverview = ({ selectedSymbol }) => {
  const containerRef = useRef(null);
  const containerIdRef = useRef(`tradingview_market_overview_${Math.random().toString(36).slice(2)}`);
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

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

  // Load TradingView script once
  useEffect(() => {
    const existing = document.querySelector('script[data-tv-market-overview="true"]');
    if (existing) {
      setScriptLoaded(true);
      setIsLoading(false);
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-market-overview.js';
    script.async = true;
    script.type = 'text/javascript';
    script.setAttribute('data-tv-market-overview', 'true');
    
    script.onload = () => {
      setScriptLoaded(true);
      setIsLoading(false);
      console.log('Market overview script loaded successfully');
    };
    
    script.onerror = () => {
      setLoadError(true);
      setIsLoading(false);
      console.error('Failed to load market overview script');
    };
    
    document.head.appendChild(script);

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  // (Re)create widget whenever the selected symbol changes
  useEffect(() => {
    if (!scriptLoaded) return;
    if (!containerRef.current) return;
    if (loadError) return;

    setIsLoading(true);

    // Clear container before re-creating widget
    containerRef.current.innerHTML = '';

    // Check if TradingView is available
    if (!window.TradingView || !window.TradingView.widget) {
      console.error('TradingView widget not available');
      setLoadError(true);
      setIsLoading(false);
      return;
    }

    try {
      new window.TradingView.widget({
        autosize: true,
        symbols,
        chartOnly: false,
        locale: 'en',
        colorTheme: 'light',
        isTransparent: false,
        showVolume: false,
        showMA: false,
        hideDateRanges: false,
        hideMarketStatus: false,
        hideSymbolLogo: false,
        scalePosition: 'right',
        scaleMode: 'Normal',
        fontFamily: "-apple-system, BlinkMacSystemFont, \"Trebuchet MS\", Roboto, sans-serif",
        fontSize: '10',
        noTimeScale: false,
        valuesTracking: '1',
        changeMode: 'price-and-percent',
        fontColor: '#000',
        colorUnderChartBackground: '#ffffff',
        colorGridLines: '#e1e3e6',
        scaleTextColor: '#666',
        belowLineFillColor: '#e6f4ff',
        belowLineColor: '#4a8ff7',
        aboveLineFillColor: 'rgba(255, 255, 255, 0)',
        aboveLineColor: '#4a8ff7',
        container_id: containerIdRef.current
      });
      
      setTimeout(() => setIsLoading(false), 1000);
    } catch (error) {
      console.error('Error creating TradingView widget:', error);
      setLoadError(true);
      setIsLoading(false);
    }
  }, [scriptLoaded, symbols, loadError]);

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
          <div className="text-center">
            <span className="text-4xl text-yellow-500 mb-4">⚠️</span>
            <p className="text-gray-600 mb-2">Unable to load market overview</p>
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
          <h3 className="text-lg font-semibold text-gray-900">Market Overview</h3>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            {isLoading ? (
              <>
                <span className="text-blue-600">⟳</span>
                <span>Loading...</span>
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
              <span className="text-3xl text-blue-600 mb-3">⟳</span>
              <p className="text-gray-600">Loading Market Overview...</p>
            </div>
          </div>
        )}
        <div 
          id={containerIdRef.current}
          ref={containerRef}
          className="w-full"
          style={{ height: '400px' }}
        />
      </div>
    </div>
  );
};

export default MarketOverview;
