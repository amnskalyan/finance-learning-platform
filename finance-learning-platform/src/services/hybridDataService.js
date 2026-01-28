// Hybrid Data Service - Smart Backend Connection
// Falls back to localStorage when backend is unavailable
// Perfect for development and production

class HybridDataService {
  constructor() {
    this.backendUrl = 'http://localhost:5001';
    this.isBackendAvailable = false;
    this.checkBackendStatus();
  }

  // Check if backend is available
  async checkBackendStatus() {
    try {
      const response = await fetch(`${this.backendUrl}/`, {
        method: 'GET',
        timeout: 2000
      });
      this.isBackendAvailable = response.ok;
      console.log('Backend Status:', this.isBackendAvailable ? 'Available' : 'Unavailable');
    } catch (error) {
      this.isBackendAvailable = false;
      console.log('Backend Status: Unavailable - Using localStorage');
    }
  }

  // Smart API call - tries backend first, falls back to localStorage
  async api(endpoint, data = {}) {
    // Try backend first
    if (this.isBackendAvailable) {
      try {
        const response = await fetch(`${this.backendUrl}/api${endpoint}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': localStorage.getItem('token') ? `Bearer ${localStorage.getItem('token')}` : ''
          },
          body: Object.keys(data).length > 0 ? JSON.stringify(data) : undefined
        });

        if (response.ok) {
          return await response.json();
        } else {
          throw new Error('Backend request failed');
        }
      } catch (error) {
        console.log('Backend failed, falling back to localStorage');
        this.isBackendAvailable = false;
        // Fall back to localStorage
        return this.localStorageAPI(endpoint, data);
      }
    } else {
      // Use localStorage directly
      return this.localStorageAPI(endpoint, data);
    }
  }

  // localStorage fallback implementation
  localStorageAPI(endpoint, data = {}) {
    // Simulate network delay
    return new Promise((resolve) => {
      setTimeout(() => {
        switch (endpoint) {
          case '/users/register':
            return this.handleRegister(data, resolve);
          case '/users/login':
            return this.handleLogin(data, resolve);
          case '/users/profile':
            return this.handleProfile(resolve);
          case '/portfolio':
            return this.handlePortfolio(resolve);
          case '/portfolio/add':
            return this.handleAddToPortfolio(data, resolve);
          case '/trading/execute':
            return this.handleExecuteTrade(data, resolve);
          case '/progress/complete-module':
            return this.handleCompleteModule(data, resolve);
          default:
            resolve({ error: 'Endpoint not found' });
        }
      }, 300); // Simulate network delay
    });
  }

  // localStorage implementations
  handleRegister(data, resolve) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Check if user already exists
    if (users.find(u => u.email === data.email || u.username === data.username)) {
      resolve({ message: 'User already exists' });
      return;
    }

    // Create new user
    const newUser = {
      id: users.length + 1,
      ...data,
      balance: 100000,
      learningProgress: {
        completedModules: [],
        currentStreak: 0,
        totalStudyTime: 0
      },
      tradingStats: {
        totalTrades: 0,
        winningTrades: 0,
        totalProfit: 0,
        totalLoss: 0
      },
      badges: [],
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    localStorage.setItem('token', 'local-token-' + newUser.id);

    // Initialize empty portfolio for new user
    const emptyPortfolio = {
      userId: newUser.id,
      holdings: [],
      transactions: [],
      totalInvestment: 0,
      currentValue: 0,
      totalGainLoss: 0,
      createdAt: new Date().toISOString()
    };
    localStorage.setItem('portfolio', JSON.stringify(emptyPortfolio));
    localStorage.setItem('portfolio_' + newUser.id, JSON.stringify(emptyPortfolio));

    resolve({
      message: 'User created successfully',
      token: 'local-token-' + newUser.id,
      user: {
        id: newUser.id,
        username: newUser.username,
        email: newUser.email,
        balance: newUser.balance
      }
    });
  }

  handleLogin(data, resolve) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === data.email && u.password === data.password);

    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
      localStorage.setItem('token', 'local-token-' + user.id);
      
      resolve({
        message: 'Login successful',
        token: 'local-token-' + user.id,
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          balance: user.balance,
          learningProgress: user.learningProgress || {
            completedModules: [],
            currentStreak: 0,
            totalStudyTime: 0
          },
          tradingStats: user.tradingStats || {
            totalTrades: 0,
            winningTrades: 0,
            totalProfit: 0,
            totalLoss: 0
          },
          badges: user.badges || []
        }
      });
    } else {
      resolve({ message: 'Invalid credentials' });
    }
  }

  handleProfile(resolve) {
    const user = this.getCurrentUser();
    if (user) {
      resolve({
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          balance: user.balance,
          learningProgress: user.learningProgress,
          tradingStats: user.tradingStats,
          badges: user.badges
        }
      });
    } else {
      resolve({ message: 'User not found' });
    }
  }

  handlePortfolio(resolve) {
    const user = this.getCurrentUser();
    if (!user) {
      resolve({ portfolio: { holdings: [], totalInvestment: 0, currentValue: 0 } });
      return;
    }
    
    const portfolio = JSON.parse(localStorage.getItem('portfolio_' + user.id) || '{"holdings":[],"transactions":[],"totalInvestment":0,"currentValue":0,"totalGainLoss":0}');
    resolve({ portfolio });
  }

  handleAddToPortfolio(data, resolve) {
    const user = this.getCurrentUser();
    if (!user) {
      resolve({ message: 'User not found' });
      return;
    }
    
    const portfolio = JSON.parse(localStorage.getItem('portfolio_' + user.id) || '{"holdings":[],"transactions":[],"totalInvestment":0,"currentValue":0,"totalGainLoss":0}');
    
    // Add to holdings
    portfolio.holdings.push({
      ...data,
      purchaseDate: new Date().toISOString()
    });
    
    // Add to transactions
    portfolio.transactions.push({
      type: 'buy',
      ...data,
      timestamp: new Date().toISOString()
    });
    
    localStorage.setItem('portfolio_' + user.id, JSON.stringify(portfolio));
    resolve({ message: 'Holding added successfully', portfolio });
  }

  handleExecuteTrade(data, resolve) {
    const user = this.getCurrentUser();
    if (!user) {
      resolve({ message: 'User not found' });
      return;
    }

    const { type, quantity, price } = data;
    const totalCost = quantity * price;

    if (type === 'buy') {
      if (totalCost > user.balance) {
        resolve({ message: 'Insufficient balance' });
        return;
      }
      user.balance -= totalCost;
    } else {
      user.balance += totalCost;
    }

    // User is already initialized with tradingStats
    user.tradingStats.totalTrades += 1;
    if (type === 'buy') {
      user.tradingStats.winningTrades += 1;
    }

    // Update current user in localStorage
    localStorage.setItem('currentUser', JSON.stringify(user));
    
    // Also update user in users array
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.id === user.id);
    if (userIndex !== -1) {
      users[userIndex] = user;
      localStorage.setItem('users', JSON.stringify(users));
    }
    
    resolve({
      message: 'Trade executed successfully',
      balance: user.balance,
      tradingStats: user.tradingStats
    });
  }

  handleCompleteModule(data, resolve) {
    const user = this.getCurrentUser();
    if (!user) {
      resolve({ message: 'User not found' });
      return;
    }

    user.learningProgress.completedModules.push({
      ...data,
      completedAt: new Date().toISOString()
    });
    user.learningProgress.currentStreak += 1;

    localStorage.setItem('currentUser', JSON.stringify(user));
    
    resolve({
      message: 'Module completed successfully',
      learningProgress: user.learningProgress
    });
  }

  // Helper methods
  getCurrentUser() {
    const user = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if (user) {
      return this.initializeUserFields(user);
    }
    return null;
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

  isLoggedIn() {
    return !!localStorage.getItem('token') && !!localStorage.getItem('currentUser');
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('currentUser');
  }

  getConnectionStatus() {
    return {
      backendAvailable: this.isBackendAvailable,
      mode: this.isBackendAvailable ? 'Backend' : 'LocalStorage (Offline)',
      userCount: JSON.parse(localStorage.getItem('users') || '[]').length
    };
  }
}

export default new HybridDataService();
