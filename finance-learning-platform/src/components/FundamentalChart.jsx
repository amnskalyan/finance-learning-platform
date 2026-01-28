import React, { useMemo, useState } from 'react';

const FundamentalChart = ({ stock }) => {
  const [selectedMetric, setSelectedMetric] = useState('revenue');

  const fundamentalsBySymbol = {
    RELIANCE: {
      sector: 'Energy',
      marketCapCr: 1900000,
      ratios: {
        pe: 25.4,
        pb: 2.1,
        debtToEquity: 0.45,
        roe: 12.8,
        roce: 10.6,
        netMargin: 8.4,
        dividendYield: 0.35
      },
      financials: {
        revenueCr: [
          { year: '2020', value: 590000 },
          { year: '2021', value: 660000 },
          { year: '2022', value: 790000 },
          { year: '2023', value: 920000 },
          { year: '2024', value: 1020000 }
        ],
        profitCr: [
          { year: '2020', value: 39000 },
          { year: '2021', value: 54000 },
          { year: '2022', value: 61000 },
          { year: '2023', value: 74000 },
          { year: '2024', value: 79000 }
        ],
        debtCr: [
          { year: '2020', value: 220000 },
          { year: '2021', value: 210000 },
          { year: '2022', value: 205000 },
          { year: '2023', value: 190000 },
          { year: '2024', value: 180000 }
        ],
        freeCashFlowCr: [
          { year: '2020', value: 22000 },
          { year: '2021', value: 28000 },
          { year: '2022', value: 24000 },
          { year: '2023', value: 31000 },
          { year: '2024', value: 35000 }
        ]
      }
    },
    TCS: {
      sector: 'Technology',
      marketCapCr: 1400000,
      ratios: {
        pe: 32.1,
        pb: 12.4,
        debtToEquity: 0.12,
        roe: 28.5,
        roce: 34.2,
        netMargin: 20.8,
        dividendYield: 1.35
      },
      financials: {
        revenueCr: [
          { year: '2020', value: 156000 },
          { year: '2021', value: 165000 },
          { year: '2022', value: 192000 },
          { year: '2023', value: 225000 },
          { year: '2024', value: 252000 }
        ],
        profitCr: [
          { year: '2020', value: 32000 },
          { year: '2021', value: 33000 },
          { year: '2022', value: 39000 },
          { year: '2023', value: 45000 },
          { year: '2024', value: 52000 }
        ],
        debtCr: [
          { year: '2020', value: 7000 },
          { year: '2021', value: 6500 },
          { year: '2022', value: 6000 },
          { year: '2023', value: 5800 },
          { year: '2024', value: 5600 }
        ],
        freeCashFlowCr: [
          { year: '2020', value: 27000 },
          { year: '2021', value: 29000 },
          { year: '2022', value: 34000 },
          { year: '2023', value: 41000 },
          { year: '2024', value: 48000 }
        ]
      }
    },
    HDFCBANK: {
      sector: 'Banking',
      marketCapCr: 1200000,
      ratios: {
        pe: 22.8,
        pb: 3.2,
        debtToEquity: 0.0,
        roe: 16.2,
        roce: 0.0,
        netMargin: 0.0,
        dividendYield: 1.05
      },
      financials: {
        revenueCr: [
          { year: '2020', value: 128000 },
          { year: '2021', value: 136000 },
          { year: '2022', value: 154000 },
          { year: '2023', value: 176000 },
          { year: '2024', value: 198000 }
        ],
        profitCr: [
          { year: '2020', value: 31000 },
          { year: '2021', value: 34000 },
          { year: '2022', value: 39000 },
          { year: '2023', value: 44000 },
          { year: '2024', value: 51000 }
        ],
        debtCr: [
          { year: '2020', value: 0 },
          { year: '2021', value: 0 },
          { year: '2022', value: 0 },
          { year: '2023', value: 0 },
          { year: '2024', value: 0 }
        ],
        freeCashFlowCr: [
          { year: '2020', value: 0 },
          { year: '2021', value: 0 },
          { year: '2022', value: 0 },
          { year: '2023', value: 0 },
          { year: '2024', value: 0 }
        ]
      }
    },
    INFY: {
      sector: 'Technology',
      marketCapCr: 650000,
      ratios: {
        pe: 28.9,
        pb: 8.7,
        debtToEquity: 0.08,
        roe: 26.3,
        roce: 32.0,
        netMargin: 18.5,
        dividendYield: 2.05
      },
      financials: {
        revenueCr: [
          { year: '2020', value: 100000 },
          { year: '2021', value: 110000 },
          { year: '2022', value: 128000 },
          { year: '2023', value: 146000 },
          { year: '2024', value: 160000 }
        ],
        profitCr: [
          { year: '2020', value: 19000 },
          { year: '2021', value: 21000 },
          { year: '2022', value: 26000 },
          { year: '2023', value: 29000 },
          { year: '2024', value: 31000 }
        ],
        debtCr: [
          { year: '2020', value: 2500 },
          { year: '2021', value: 2300 },
          { year: '2022', value: 2200 },
          { year: '2023', value: 2100 },
          { year: '2024', value: 2000 }
        ],
        freeCashFlowCr: [
          { year: '2020', value: 15000 },
          { year: '2021', value: 17000 },
          { year: '2022', value: 21000 },
          { year: '2023', value: 24000 },
          { year: '2024', value: 26000 }
        ]
      }
    },
    ITC: {
      sector: 'FMCG',
      marketCapCr: 560000,
      ratios: {
        pe: 24.6,
        pb: 7.1,
        debtToEquity: 0.02,
        roe: 22.1,
        roce: 28.4,
        netMargin: 23.0,
        dividendYield: 3.15
      },
      financials: {
        revenueCr: [
          { year: '2020', value: 46000 },
          { year: '2021', value: 49000 },
          { year: '2022', value: 55000 },
          { year: '2023', value: 62000 },
          { year: '2024', value: 69000 }
        ],
        profitCr: [
          { year: '2020', value: 12000 },
          { year: '2021', value: 13000 },
          { year: '2022', value: 15000 },
          { year: '2023', value: 17000 },
          { year: '2024', value: 19000 }
        ],
        debtCr: [
          { year: '2020', value: 1400 },
          { year: '2021', value: 1200 },
          { year: '2022', value: 1100 },
          { year: '2023', value: 900 },
          { year: '2024', value: 800 }
        ],
        freeCashFlowCr: [
          { year: '2020', value: 9500 },
          { year: '2021', value: 10000 },
          { year: '2022', value: 11500 },
          { year: '2023', value: 13200 },
          { year: '2024', value: 15000 }
        ]
      }
    }
  };

  const fundamentals = useMemo(() => {
    const key = stock?.symbol;
    return fundamentalsBySymbol[key] || {
      sector: 'Unknown',
      marketCapCr: 0,
      ratios: {
        pe: 0,
        pb: 0,
        debtToEquity: 0,
        roe: 0,
        roce: 0,
        netMargin: 0,
        dividendYield: 0
      },
      financials: {
        revenueCr: [
          { year: '2020', value: 0 },
          { year: '2021', value: 0 },
          { year: '2022', value: 0 },
          { year: '2023', value: 0 },
          { year: '2024', value: 0 }
        ],
        profitCr: [
          { year: '2020', value: 0 },
          { year: '2021', value: 0 },
          { year: '2022', value: 0 },
          { year: '2023', value: 0 },
          { year: '2024', value: 0 }
        ],
        debtCr: [
          { year: '2020', value: 0 },
          { year: '2021', value: 0 },
          { year: '2022', value: 0 },
          { year: '2023', value: 0 },
          { year: '2024', value: 0 }
        ],
        freeCashFlowCr: [
          { year: '2020', value: 0 },
          { year: '2021', value: 0 },
          { year: '2022', value: 0 },
          { year: '2023', value: 0 },
          { year: '2024', value: 0 }
        ]
      }
    };
  }, [stock?.symbol]);

  const seriesMap = useMemo(() => {
    return {
      revenue: fundamentals.financials.revenueCr,
      profit: fundamentals.financials.profitCr,
      debt: fundamentals.financials.debtCr,
      fcf: fundamentals.financials.freeCashFlowCr,
      roe: fundamentals.financials.profitCr.map((p, idx) => {
        const rev = fundamentals.financials.revenueCr[idx]?.value ?? 0;
        const proxy = rev > 0 ? (p.value / rev) * 100 : 0;
        return { year: p.year, value: proxy };
      })
    };
  }, [fundamentals]);

  const metrics = [
    { key: 'revenue', label: 'Revenue (₹ Cr)', color: 'bg-blue-500' },
    { key: 'profit', label: 'Net Profit (₹ Cr)', color: 'bg-green-500' },
    { key: 'fcf', label: 'Free Cash Flow (₹ Cr)', color: 'bg-emerald-500' },
    { key: 'debt', label: 'Total Debt (₹ Cr)', color: 'bg-red-500' },
    { key: 'roe', label: 'Profit Margin Proxy (%)', color: 'bg-purple-500' }
  ];

  const currentData = seriesMap[selectedMetric] || [];
  const maxValue = currentData.length ? Math.max(...currentData.map(d => d.value)) : 0;
  const minValue = currentData.length ? Math.min(...currentData.map(d => d.value)) : 0;

  const getBarHeight = (value) => {
    if (maxValue === minValue) return 0;
    return ((value - minValue) / (maxValue - minValue)) * 100;
  };

  const formatValue = (value) => {
    if (selectedMetric === 'roe') return `${value.toFixed(1)}%`;
    return `₹${value.toLocaleString('en-IN')} Cr`;
  };

  const insights = useMemo(() => {
    const r = fundamentals.ratios;
    const f = fundamentals.financials;
    const revenue = f.revenueCr;
    const profit = f.profitCr;
    const debt = f.debtCr;
    const fcf = f.freeCashFlowCr;

    const last = (arr) => (arr && arr.length ? arr[arr.length - 1].value : 0);
    const first = (arr) => (arr && arr.length ? arr[0].value : 0);
    const growthPct = (a, b) => (a > 0 ? ((b - a) / a) * 100 : 0);

    const revCagr = growthPct(first(revenue), last(revenue));
    const profitCagr = growthPct(first(profit), last(profit));
    const debtChange = growthPct(first(debt), last(debt));
    const fcfTrend = growthPct(first(fcf), last(fcf));

    const profitability = r.roe;
    const leverage = r.debtToEquity;
    const valuation = r.pe;
    const quality = (r.roce || r.roe);
    const margin = r.netMargin;

    const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));

    const scoreGrowth = clamp((revCagr / 25) * 25, 0, 25);
    const scoreProfitability = clamp((profitability / 30) * 25, 0, 25);
    const scoreBalanceSheet = clamp((1.5 - leverage) * 10, 0, 15);
    const scoreCashFlow = clamp((fcfTrend / 20) * 15, 0, 15);
    const scoreValuation = clamp(((40 - valuation) / 40) * 20, 0, 20);
    const overall = Math.round(clamp(scoreGrowth + scoreProfitability + scoreBalanceSheet + scoreCashFlow + scoreValuation, 0, 100));

    const pros = [];
    const cons = [];
    const flags = [];

    if (revCagr > 10) pros.push('Consistent revenue growth trend');
    else cons.push('Revenue growth looks muted');

    if (profitCagr > 10) pros.push('Profitability improving over time');
    else cons.push('Profit growth is not very strong');

    if (leverage <= 0.5) pros.push('Conservative leverage (low Debt/Equity)');
    else {
      cons.push('Higher leverage than preferred for conservative portfolios');
      flags.push('Leverage risk');
    }

    if (quality >= 18) pros.push('Strong returns (ROE/ROCE)');
    else if (quality > 0) cons.push('Returns (ROE/ROCE) could be better');

    if (valuation > 35) {
      cons.push('Valuation looks expensive (high P/E)');
      flags.push('Valuation risk');
    } else if (valuation > 0 && valuation < 15) {
      pros.push('Valuation looks reasonable (low P/E)');
    }

    if (margin > 18) pros.push('Healthy margins');
    else if (margin > 0 && margin < 8) {
      cons.push('Thin margins');
      flags.push('Margin pressure');
    }

    if (debtChange < -5) pros.push('Debt reduction trend');
    if (fcfTrend > 5) pros.push('Free cash flow trend improving');
    if (fcfTrend < -5) {
      cons.push('Free cash flow trend declining');
      flags.push('Cash flow risk');
    }

    const painPoints = flags.length ? flags : ['No major red flags detected (based on available metrics)'];
    const gainPoints = pros.length ? pros : ['Limited evidence of strong positives (based on available metrics)'];

    let stance = 'Neutral';
    if (overall >= 75) stance = 'Strong';
    else if (overall >= 60) stance = 'Positive';
    else if (overall < 45) stance = 'Cautious';

    return {
      overall,
      stance,
      revCagr,
      profitCagr,
      debtChange,
      fcfTrend,
      gainPoints,
      painPoints,
      pros,
      cons
    };
  }, [fundamentals]);

  return (
    <div className="bg-white rounded-lg p-6 border border-gray-200">
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{stock.symbol} - Fundamental Analysis</h3>
          <p className="text-sm text-gray-600">{stock.name} • {fundamentals.sector}</p>
        </div>
        <div className="flex gap-3 md:justify-end">
          <div className="px-4 py-2 bg-gray-50 rounded-lg border border-gray-200">
            <div className="text-xs text-gray-600">Current Price</div>
            <div className="text-lg font-bold text-gray-900">₹{stock.price.toFixed(2)}</div>
          </div>
          <div className="px-4 py-2 bg-gray-50 rounded-lg border border-gray-200">
            <div className="text-xs text-gray-600">Market Cap</div>
            <div className="text-lg font-bold text-gray-900">₹{(fundamentals.marketCapCr || 0).toLocaleString('en-IN')} Cr</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="rounded-lg border border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-600">AI/ML-style Score</div>
              <div className="text-2xl font-bold text-gray-900">{insights.overall}/100</div>
              <div className="text-sm text-gray-600">Stance: <span className="font-medium text-gray-900">{insights.stance}</span></div>
            </div>
            <div className="w-14 h-14 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center">
              <i className="fas fa-brain text-blue-600"></i>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-gray-200 p-4">
          <div className="text-sm text-gray-600">Growth Snapshot (5y)</div>
          <div className="mt-1 grid grid-cols-2 gap-2 text-sm">
            <div className="bg-gray-50 rounded-lg p-2 border border-gray-200">
              <div className="text-xs text-gray-500">Revenue</div>
              <div className="font-semibold text-gray-900">{insights.revCagr.toFixed(1)}%</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-2 border border-gray-200">
              <div className="text-xs text-gray-500">Profit</div>
              <div className="font-semibold text-gray-900">{insights.profitCagr.toFixed(1)}%</div>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-gray-200 p-4">
          <div className="text-sm text-gray-600">Balance Sheet & Cash</div>
          <div className="mt-1 grid grid-cols-2 gap-2 text-sm">
            <div className="bg-gray-50 rounded-lg p-2 border border-gray-200">
              <div className="text-xs text-gray-500">Debt/Equity</div>
              <div className="font-semibold text-gray-900">{fundamentals.ratios.debtToEquity.toFixed(2)}</div>
            </div>
            <div className="bg-gray-50 rounded-lg p-2 border border-gray-200">
              <div className="text-xs text-gray-500">FCF Trend</div>
              <div className="font-semibold text-gray-900">{insights.fcfTrend.toFixed(1)}%</div>
            </div>
          </div>
        </div>
      </div>

      {/* Metric Selector */}
      <div className="flex flex-wrap gap-2 mb-6">
        {metrics.map(metric => (
          <button
            key={metric.key}
            onClick={() => setSelectedMetric(metric.key)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              selectedMetric === metric.key
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {metric.label}
          </button>
        ))}
      </div>

      {/* Chart */}
      <div className="relative h-64 mb-6">
        <div className="absolute inset-0 flex items-end justify-between px-2">
          {currentData.map((data, index) => (
            <div key={data.year} className="flex flex-col items-center flex-1">
              <div className="w-full max-w-12 relative">
                <div
                  className={`w-full ${metrics.find(m => m.key === selectedMetric).color} rounded-t transition-all duration-500`}
                  style={{ height: `${getBarHeight(data.value)}%` }}
                ></div>
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-medium text-gray-700">
                  {formatValue(data.value)}
                </div>
              </div>
              <div className="text-xs text-gray-600 mt-2">{data.year}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-200 pt-6">
        <h4 className="font-medium text-gray-900 mb-3">Key Ratios</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="rounded-lg border border-gray-200 p-4">
            <div className="text-sm text-gray-600">P/E</div>
            <div className="text-2xl font-bold text-gray-900">{fundamentals.ratios.pe.toFixed(1)}</div>
            <div className="text-xs text-gray-500">Valuation</div>
          </div>
          <div className="rounded-lg border border-gray-200 p-4">
            <div className="text-sm text-gray-600">ROE</div>
            <div className="text-2xl font-bold text-gray-900">{fundamentals.ratios.roe.toFixed(1)}%</div>
            <div className="text-xs text-gray-500">Profitability</div>
          </div>
          <div className="rounded-lg border border-gray-200 p-4">
            <div className="text-sm text-gray-600">Debt/Equity</div>
            <div className="text-2xl font-bold text-gray-900">{fundamentals.ratios.debtToEquity.toFixed(2)}</div>
            <div className="text-xs text-gray-500">Leverage</div>
          </div>
          <div className="rounded-lg border border-gray-200 p-4">
            <div className="text-sm text-gray-600">Dividend Yield</div>
            <div className="text-2xl font-bold text-gray-900">{fundamentals.ratios.dividendYield.toFixed(2)}%</div>
            <div className="text-xs text-gray-500">Income</div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-lg border border-gray-200 p-4">
          <h5 className="font-medium text-gray-900 mb-3">AI/ML-style Gain Points</h5>
          <div className="space-y-2">
            {insights.gainPoints.slice(0, 5).map((item, idx) => (
              <div key={idx} className="flex items-start">
                <i className="fas fa-plus-circle text-green-600 mt-0.5 mr-2"></i>
                <span className="text-sm text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-gray-200 p-4">
          <h5 className="font-medium text-gray-900 mb-3">AI/ML-style Pain Points</h5>
          <div className="space-y-2">
            {insights.painPoints.slice(0, 5).map((item, idx) => (
              <div key={idx} className="flex items-start">
                <i className="fas fa-exclamation-triangle text-amber-600 mt-0.5 mr-2"></i>
                <span className="text-sm text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-100">
        <h5 className="font-medium text-blue-900 mb-2">AI/ML-style Summary (heuristic)</h5>
        <div className="text-sm text-blue-900 grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="bg-white/60 rounded-lg p-3 border border-blue-100">
            <div className="text-xs text-blue-800">Why it looks strong</div>
            <div className="mt-1 text-blue-900">{insights.pros.length ? insights.pros.slice(0, 3).join(' • ') : 'Limited positives based on available inputs'}</div>
          </div>
          <div className="bg-white/60 rounded-lg p-3 border border-blue-100">
            <div className="text-xs text-blue-800">Where to be cautious</div>
            <div className="mt-1 text-blue-900">{insights.cons.length ? insights.cons.slice(0, 3).join(' • ') : 'No major negatives detected based on available inputs'}</div>
          </div>
        </div>
        <div className="mt-3 text-xs text-blue-900">
          This section uses heuristic scoring on the displayed metrics (not real ML yet). Swap in real fundamentals API later to make it production-grade.
        </div>
      </div>
    </div>
  );
};

export default FundamentalChart;
