import hybridDataService from './hybridDataService';

class MarketDataService {
  constructor() {
    this.baseUrl = hybridDataService.backendUrl;
  }

  async searchStocks(query) {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('Login required');
      }
      const response = await fetch(`${this.baseUrl}/api/market/search?q=${encodeURIComponent(query)}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.status === 401) {
        throw new Error('Login required to search stocks');
      }
      if (!response.ok) throw new Error('Search failed');
      return await response.json();
    } catch (err) {
      console.error('Market search error:', err);
      if (err.message === 'Login required' || err.message === 'Login required to search stocks') {
        throw err;
      }
      return [];
    }
  }

  async getQuote(symbol) {
    try {
      const token = localStorage.getItem('token');
      if (!token) {
        throw new Error('Login required');
      }
      const response = await fetch(`${this.baseUrl}/api/market/quote?symbol=${encodeURIComponent(symbol)}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.status === 401) {
        throw new Error('Login required to view quotes');
      }
      if (!response.ok) throw new Error('Quote failed');
      return await response.json();
    } catch (err) {
      console.error('Market quote error:', err);
      if (err.message === 'Login required' || err.message === 'Login required to view quotes') {
        throw err;
      }
      return null;
    }
  }
}

export default new MarketDataService();
