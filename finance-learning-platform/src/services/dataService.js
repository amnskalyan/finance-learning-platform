import hybridDataService from './hybridDataService';

// Simple data service - no backend required!
// All data is stored in localStorage

class DataService {
  constructor() {
    this.initializeData();
  }

  initializeData() {
    // Initialize empty data structures if not exists
    if (!localStorage.getItem('users')) {
      localStorage.setItem('users', JSON.stringify([]));
    }

    if (!localStorage.getItem('portfolio')) {
      const defaultPortfolio = {
        userId: null,
        holdings: [],
        totalInvestment: 0,
        currentValue: 0,
        totalGainLoss: 0
      };
      localStorage.setItem('portfolio', JSON.stringify(defaultPortfolio));
    }
  }

  // User methods
  getCurrentUser() {
    const user = localStorage.getItem('currentUser');
    if (user) {
      const parsedUser = JSON.parse(user);
      return this.initializeUserFields(parsedUser);
    }
    return null;
  }

  updateUser(userData) {
    localStorage.setItem('currentUser', JSON.stringify(userData));
    return userData;
  }

  // Portfolio methods
  getPortfolio() {
    const user = this.getCurrentUser();
    if (!user) return { holdings: [] };
    
    const portfolioKey = 'portfolio_' + user.id;
    const portfolio = localStorage.getItem(portfolioKey);
    return portfolio ? JSON.parse(portfolio) : { holdings: [], totalInvestment: 0, currentValue: 0 };
  }

  async fetchPortfolio() {
    try {
      // Direct API call to backend without authentication for demo
      const response = await fetch('http://localhost:5001/api/trading/portfolio', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      if (response.ok) {
        const result = await response.json();
        // Update localStorage with backend data
        const user = this.getCurrentUser();
        if (user) {
          const portfolioKey = 'portfolio_' + user.id;
          localStorage.setItem(portfolioKey, JSON.stringify(result));
        }
        console.log('Portfolio fetched from backend:', result);
        return result;
      } else {
        throw new Error('Backend request failed');
      }
    } catch (err) {
      console.error('Failed to fetch portfolio from backend:', err);
      // Fallback to localStorage
      return this.getPortfolio();
    }
  }

  async fetchSips() {
    try {
      // Direct API call to backend without authentication for demo
      const response = await fetch('http://localhost:5001/api/trading/sips', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      
      if (response.ok) {
        const result = await response.json();
        // Update localStorage with backend data
        localStorage.setItem('sips', JSON.stringify(result));
        console.log('SIPs fetched from backend:', result);
        return result;
      } else {
        throw new Error('Backend request failed');
      }
    } catch (err) {
      console.error('Failed to fetch SIPs from backend:', err);
      // Fallback to localStorage
      return this.getSips();
    }
  }

  getSips() {
    // For now, return localStorage SIPs
    // TODO: Fetch from backend /api/user/sips
    const sips = localStorage.getItem('sips');
    return sips ? JSON.parse(sips) : { sips: [] };
  }

  addToPortfolio(holding) {
    const user = this.getCurrentUser();
    if (!user) return;
    
    const portfolioKey = 'portfolio_' + user.id;
    let portfolio = JSON.parse(localStorage.getItem(portfolioKey) || '{"holdings":[],"totalInvestment":0,"currentValue":0}');
    
    // Check if user already has this stock
    const existingHolding = portfolio.holdings.find(h => h.symbol === holding.symbol);
    
    if (existingHolding) {
      // Update existing holding
      const totalQuantity = existingHolding.quantity + holding.quantity;
      const totalCost = (existingHolding.avgPrice * existingHolding.quantity) + (holding.avgPrice * holding.quantity);
      existingHolding.quantity = totalQuantity;
      existingHolding.avgPrice = totalCost / totalQuantity;
      existingHolding.currentPrice = holding.currentPrice;
    } else {
      // Add new holding
      portfolio.holdings.push({
        ...holding,
        purchaseDate: new Date().toISOString()
      });
    }
    
    localStorage.setItem(portfolioKey, JSON.stringify(portfolio));
    return portfolio;
  }

  removeFromPortfolio(holding) {
    const user = this.getCurrentUser();
    if (!user) return;
    
    const portfolioKey = 'portfolio_' + user.id;
    let portfolio = JSON.parse(localStorage.getItem(portfolioKey) || '{"holdings":[],"totalInvestment":0,"currentValue":0}');
    
    const existingHolding = portfolio.holdings.find(h => h.symbol === holding.symbol);
    
    if (existingHolding) {
      if (existingHolding.quantity <= holding.quantity) {
        // Remove entire holding
        portfolio.holdings = portfolio.holdings.filter(h => h.symbol !== holding.symbol);
      } else {
        // Partial sell
        existingHolding.quantity -= holding.quantity;
      }
    }
    
    localStorage.setItem(portfolioKey, JSON.stringify(portfolio));
    return portfolio;
  }

  // Trading methods
  executeTrade(tradeData) {
    const user = this.getCurrentUser();
    if (!user) {
      throw new Error('User not found');
    }

    const { type, quantity, price, symbol } = tradeData;
    const totalCost = quantity * price;

    if (type === 'buy') {
      if (totalCost > user.balance) {
        throw new Error('Insufficient balance');
      }
      user.balance -= totalCost;
      
      // Add stock to portfolio
      this.addToPortfolio({
        symbol,
        quantity,
        avgPrice: price,
        currentPrice: price
      });
    } else {
      // Sell logic
      user.balance += totalCost;
      this.removeFromPortfolio({
        symbol,
        quantity,
        price
      });
    }

    // User is already initialized with tradingStats
    user.tradingStats.totalTrades += 1;
    if (type === 'buy') {
      user.tradingStats.winningTrades += 1;
    }

    this.updateUser(user);
    return { balance: user.balance, tradingStats: user.tradingStats };
  }

  // Progress methods
  completeModule(moduleData) {
    const user = this.getCurrentUser();
    
    // User is already initialized with learningProgress
    user.learningProgress.completedModules.push({
      ...moduleData,
      completedAt: new Date().toISOString()
    });
    user.learningProgress.currentStreak += 1;
    this.updateUser(user);
    return user.learningProgress;
  }

  // Helper method to ensure user has all required fields
  initializeUserFields(user) {
    if (!user.tradingStats) {
      user.tradingStats = {
        totalTrades: 0,
        winningTrades: 0,
        totalProfit: 0,
        totalLoss: 0
      };
    }
    
    if (!user.learningProgress) {
      user.learningProgress = {
        completedModules: [],
        currentStreak: 0,
        totalStudyTime: 0
      };
    }
    
    if (!user.badges) {
      user.badges = [];
    }
    
    return user;
  }

  // Simple API simulation
  async api(endpoint, data = {}) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300));

    switch (endpoint) {
      case '/users/login':
        return {
          message: 'Login successful',
          token: 'demo-token',
          user: this.getCurrentUser()
        };

      case '/users/register':
        return {
          message: 'User created successfully',
          token: 'demo-token',
          user: this.getCurrentUser()
        };

      case '/users/profile':
        return {
          user: this.getCurrentUser()
        };

      case '/portfolio':
        return {
          portfolio: this.getPortfolio()
        };

      case '/portfolio/add':
        return {
          message: 'Holding added successfully',
          portfolio: this.addToPortfolio(data)
        };

      case '/trading/execute':
        return {
          message: 'Trade executed successfully',
          ...this.executeTrade(data)
        };

      case '/progress/complete-module':
        return {
          message: 'Module completed successfully',
          learningProgress: this.completeModule(data)
        };

      default:
        throw new Error('Endpoint not found');
    }
  }
}

export default new DataService();
