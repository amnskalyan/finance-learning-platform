const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");
const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

// Import market routes
const marketRoutes = require("./routes/market");
const aiRoutes = require("./routes/ai");
const tradingRoutes = require("./routes/trading");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// In-memory storage (for demo without MongoDB)
const users = [];
const portfolios = [];

// Make users globally accessible for trading routes
global.users = users;

// Create a demo user for testing
const demoUser = {
  id: 'demo-user-123',
  username: 'demo_user',
  email: 'demo@example.com',
  password: 'hashed_password', // In real app, this would be hashed
  balance: 100000,
  holdings: [
    {
      symbol: 'TCS',
      quantity: 5,
      avgPrice: 3750,
      timestamp: new Date()
    },
    {
      symbol: 'HDFCBANK',
      quantity: 10,
      avgPrice: 1800,
      timestamp: new Date()
    }
  ],
  sips: [
    {
      id: 'sip-1',
      name: 'Tech Growth SIP',
      stocks: ['TCS', 'INFY', 'WIPRO'],
      monthlyAmount: 5000,
      expectedReturn: '18-22%',
      risk: 'Medium-High',
      description: 'Invest in top IT companies for long-term growth',
      startDate: new Date('2024-01-01'),
      nextInvestmentDate: new Date('2024-02-01'),
      totalInvested: 55000,
      currentValue: 62000,
      active: true,
      minInvestment: 12
    },
    {
      id: 'sip-2',
      name: 'Blue Chip SIP',
      stocks: ['RELIANCE', 'HDFCBANK', 'ICICIBANK'],
      monthlyAmount: 3000,
      expectedReturn: '12-15%',
      risk: 'Low-Medium',
      description: 'Stable investment in market leaders',
      startDate: new Date('2023-06-01'),
      nextInvestmentDate: new Date('2024-02-01'),
      totalInvested: 27000,
      currentValue: 30500,
      active: true,
      minInvestment: 24
    }
  ],
  tradingStats: {
    totalTrades: 2,
    winningTrades: 1,
    totalProfit: 500,
    totalLoss: 200
  },
  badges: [],
  createdAt: new Date(),
  lastLogin: new Date()
};

// Add demo user to the array
users.push(demoUser);

// Routes
app.get("/", (req, res) => {
  res.json({ 
    message: "Finance Learning Platform API - Running Successfully!",
    status: "Backend is working with in-memory storage",
    users: users.length,
    portfolios: portfolios.length
  });
});

// Market data routes
app.use("/api/market", marketRoutes);
// AI routes
app.use("/api/ai", aiRoutes);

// Simple portfolio endpoint for testing (no auth required)
app.get("/api/trading/portfolio", (req, res) => {
  // For demo, return the first user's portfolio or empty
  // In real app, this would be user-specific based on JWT token
  if (users.length > 0) {
    const user = users[0]; // Get first user for demo
    // Add currentPrice to holdings (simulated)
    const holdingsWithCurrentPrice = user.holdings.map(holding => ({
      ...holding,
      currentPrice: holding.symbol === 'TCS' ? 3734 : holding.symbol === 'HDFCBANK' ? 1836 : holding.avgPrice
    }));
    res.json({ holdings: holdingsWithCurrentPrice });
  } else {
    res.json({ holdings: [] });
  }
});

// Simple SIP endpoint for testing (no auth required)
app.get("/api/trading/sips", (req, res) => {
  // For demo, return the first user's SIPs or empty
  // In real app, this would be user-specific based on JWT token
  if (users.length > 0) {
    const user = users[0]; // Get first user for demo
    res.json({ sips: user.sips || [] });
  } else {
    res.json({ sips: [] });
  }
});

// Trading routes
app.use("/api/trading", tradingRoutes);

// User routes (simplified for demo)
app.post("/api/users/register", (req, res) => {
  const { username, email, password } = req.body;
  
  // Check if user already exists
  const existingUser = users.find(u => u.email === email || u.username === username);
  if (existingUser) {
    return res.status(400).json({ message: "User already exists" });
  }

  // Create new user
  const user = {
    id: users.length + 1,
    username,
    email,
    password, // In production, hash this!
    balance: 0,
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
    createdAt: new Date()
  };

  users.push(user);

  res.status(201).json({
    message: "User created successfully",
    token: "demo-token-" + user.id,
    user: {
      id: user.id,
      username: user.username,
      email: user.email,
      balance: user.balance
    }
  });
});

app.post("/api/users/login", (req, res) => {
  const { email, password } = req.body;
  
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  res.json({
    message: "Login successful",
    token: "demo-token-" + user.id,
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
});

app.get("/api/users/profile", (req, res) => {
  const token = req.header("Authorization")?.replace("Bearer ", "");
  
  if (!token || !token.startsWith("demo-token-")) {
    return res.status(401).json({ message: "Invalid token" });
  }

  const userId = parseInt(token.replace("demo-token-", ""));
  const user = users.find(u => u.id === userId);
  
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({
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
});

// Portfolio routes
app.get("/api/portfolio", (req, res) => {
  const token = req.header("Authorization")?.replace("Bearer ", "");
  
  if (!token || !token.startsWith("demo-token-")) {
    return res.status(401).json({ message: "Invalid token" });
  }

  const userId = parseInt(token.replace("demo-token-", ""));
  let portfolio = portfolios.find(p => p.userId === userId);
  
  if (!portfolio) {
    portfolio = {
      userId,
      holdings: [],
      totalInvestment: 0,
      currentValue: 0,
      totalGainLoss: 0
    };
    portfolios.push(portfolio);
  }

  res.json({ portfolio });
});

app.post("/api/portfolio/add", (req, res) => {
  const token = req.header("Authorization")?.replace("Bearer ", "");
  
  if (!token || !token.startsWith("demo-token-")) {
    return res.status(401).json({ message: "Invalid token" });
  }

  const userId = parseInt(token.replace("demo-token-", ""));
  let portfolio = portfolios.find(p => p.userId === userId);
  
  if (!portfolio) {
    portfolio = {
      userId,
      holdings: [],
      totalInvestment: 0,
      currentValue: 0,
      totalGainLoss: 0
    };
    portfolios.push(portfolio);
  }

  const { symbol, name, quantity, avgPrice, currentPrice, sector } = req.body;
  
  portfolio.holdings.push({
    symbol,
    name,
    quantity,
    avgPrice,
    currentPrice,
    sector,
    purchaseDate: new Date()
  });

  res.json({
    message: "Holding added successfully",
    portfolio
  });
});

// Trading routes
app.post("/api/trading/execute", (req, res) => {
  const token = req.header("Authorization")?.replace("Bearer ", "");
  
  if (!token || !token.startsWith("demo-token-")) {
    return res.status(401).json({ message: "Invalid token" });
  }

  const userId = parseInt(token.replace("demo-token-", ""));
  const user = users.find(u => u.id === userId);
  
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const { symbol, quantity, price, type } = req.body;
  const totalCost = quantity * price;

  if (type === "buy") {
    if (totalCost > user.balance) {
      return res.status(400).json({ message: "Insufficient balance" });
    }
    user.balance -= totalCost;
  } else {
    user.balance += totalCost;
  }

  user.tradingStats.totalTrades += 1;
  user.tradingStats.winningTrades += 1;

  res.json({
    message: "Trade executed successfully",
    balance: user.balance,
    tradingStats: user.tradingStats
  });
});

// Progress routes
app.post("/api/progress/complete-module", (req, res) => {
  const token = req.header("Authorization")?.replace("Bearer ", "");
  
  if (!token || !token.startsWith("demo-token-")) {
    return res.status(401).json({ message: "Invalid token" });
  }

  const userId = parseInt(token.replace("demo-token-", ""));
  const user = users.find(u => u.id === userId);
  
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const { moduleId, score } = req.body;
  
  user.learningProgress.completedModules.push({
    moduleId,
    score,
    completedAt: new Date()
  });

  user.learningProgress.currentStreak += 1;

  res.json({
    message: "Module completed successfully",
    learningProgress: user.learningProgress
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong!" });
});

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
  console.log(`📊 API is ready for testing!`);
  console.log(`🌐 Visit: http://localhost:${PORT}`);
  console.log(`📝 Test with: curl http://localhost:${PORT}`);
});
