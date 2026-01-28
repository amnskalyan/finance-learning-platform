const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

// Simple in-memory cache to avoid API rate limits
const cache = new Map();
const CACHE_TTL = 15000; // 15 seconds

// Helper: check cache
function getCached(key) {
  const entry = cache.get(key);
  if (entry && Date.now() - entry.ts < CACHE_TTL) return entry.data;
  cache.delete(key);
  return null;
}

// Helper: set cache
function setCache(key, data) {
  cache.set(key, { data, ts: Date.now() });
}

// Middleware to check authentication
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Login required to access market data' });
  }

  // For demo: accept any token that looks like our format
  if (token.startsWith('demo-token-') || token.startsWith('local-token-')) {
    req.user = { id: parseInt(token.split('-')[2]) || 1 };
    return next();
  }

  // For real JWT tokens (when you implement proper auth)
  jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret', (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid token' });
    req.user = user;
    next();
  });
}

// Alpha Vantage API (free tier - 500 calls/day)
const ALPHA_VANTAGE_API_KEY = process.env.ALPHA_VANTAGE_API_KEY || 'demo';

// Get real-time quote from Alpha Vantage
const getQuote = async (symbol) => {
  try {
    const url = `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}.BSE&apikey=${ALPHA_VANTAGE_API_KEY}`;
    const resp = await fetch(url);
    const data = await resp.json();
    const quote = data['Global Quote'];
    
    if (!quote || Object.keys(quote).length === 0) {
      // Try NSE if BSE fails
      const nseUrl = `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}.NS&apikey=${ALPHA_VANTAGE_API_KEY}`;
      const nseResp = await fetch(nseUrl);
      const nseData = await nseResp.json();
      const nseQuote = nseData['Global Quote'];
      
      if (!nseQuote || Object.keys(nseQuote).length === 0) {
        throw new Error('No data found');
      }
      
      return {
        current: parseFloat(nseQuote['05. price']),
        change: parseFloat(nseQuote['09. change']),
        changePercent: parseFloat(nseQuote['10. change percent'].replace('%', '')),
        high: parseFloat(nseQuote['03. high']),
        low: parseFloat(nseQuote['04. low']),
        open: parseFloat(nseQuote['02. open']),
        prevClose: parseFloat(nseQuote['08. previous close']),
        timestamp: Date.now(),
        name: symbol
      };
    }
    
    return {
      current: parseFloat(quote['05. price']),
      change: parseFloat(quote['09. change']),
      changePercent: parseFloat(quote['10. change percent'].replace('%', '')),
      high: parseFloat(quote['03. high']),
      low: parseFloat(quote['04. low']),
      open: parseFloat(quote['02. open']),
      prevClose: parseFloat(quote['08. previous close']),
      timestamp: Date.now(),
      name: symbol
    };
  } catch (err) {
    console.error('Alpha Vantage API error:', err);
    // Fallback to static price
    return { current: 2850.75, change: 1.2, changePercent: 1.2, high: 2900, low: 2800, open: 2850, prevClose: 2815, timestamp: Date.now(), name: symbol };
  }
};

// Search stocks using Alpha Vantage symbol search
const searchStocks = async (query) => {
  try {
    const url = `https://www.alphavantage.co/query?function=SYMBOL_SEARCH&keywords=${encodeURIComponent(query)}&apikey=${ALPHA_VANTAGE_API_KEY}`;
    const resp = await fetch(url);
    const data = await resp.json();
    
    if (!data.bestMatches || data.bestMatches.length === 0) {
      return [];
    }
    
    // Filter for Indian stocks (BSE/NS) and get real-time quotes
    const indianStocks = data.bestMatches
      .filter(match => match['3. type'] === 'Equity' && 
        (match['1. symbol'].includes('.BSE') || match['1. symbol'].includes('.NS')))
      .slice(0, 8);
    
    // Get real-time quotes for each stock
    const stocksWithQuotes = await Promise.all(
      indianStocks.map(async (stock) => {
        const symbol = stock['1. symbol'];
        const quote = await getQuote(symbol);
        return {
          symbol: symbol.replace('.BSE', '').replace('.NS', ''),
          name: stock['2. name'],
          price: quote.current,
          change: quote.changePercent
        };
      })
    );
    
    return stocksWithQuotes;
  } catch (err) {
    console.error('Alpha Vantage search error:', err);
    return [];
  }
};

// GET /api/market/search?q=...
router.get('/search', authenticateToken, async (req, res) => {
  const { q } = req.query;
  if (!q || q.length < 1) return res.json([]);
  const cacheKey = `search:${q}`;
  const cached = getCached(cacheKey);
  if (cached) return res.json(cached);
  try {
    const results = await searchStocks(q);
    setCache(cacheKey, results);
    res.json(results);
  } catch (err) {
    console.error('Market search error:', err);
    res.status(500).json({ error: 'Search failed' });
  }
});

// GET /api/market/quote?symbol=...
router.get('/quote', authenticateToken, async (req, res) => {
  const { symbol } = req.query;
  if (!symbol) return res.status(400).json({ error: 'Symbol required' });
  const cacheKey = `quote:${symbol}`;
  const cached = getCached(cacheKey);
  if (cached) return res.json(cached);
  try {
    const quote = await getQuote(symbol);
    setCache(cacheKey, quote);
    res.json(quote);
  } catch (err) {
    console.error('Market quote error:', err);
    res.status(500).json({ error: 'Quote failed' });
  }
});

module.exports = router;
