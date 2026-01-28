const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const router = express.Router();

// Middleware to verify JWT token
const authMiddleware = async (req, res, next) => {
  try {
    const token = req.header("Authorization")?.replace("Bearer ", "");
    
    if (!token) {
      return res.status(401).json({ message: "No token, authorization denied" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "your-secret-key");
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: "Token is not valid" });
  }
};

// Execute trade
router.post("/execute", authMiddleware, async (req, res) => {
  try {
    const { symbol, quantity, price, type, orderType, limitPrice, stopLoss, takeProfit } = req.body; // type: "buy" or "sell"

    if (!symbol || !quantity || !price || !type) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // For demo, use in-memory storage instead of MongoDB
    // In real app, this would be: const user = await User.findById(req.user.userId);
    const users = global.users || []; // Access global users array from server.js
    const userIndex = users.findIndex(u => u.id === req.user.userId);
    
    if (userIndex === -1) {
      return res.status(404).json({ message: "User not found" });
    }
    
    const user = users[userIndex];

    const totalCost = quantity * price;

    if (type === "buy") {
      if (totalCost > user.balance) {
        return res.status(400).json({ message: "Insufficient balance" });
      }
      
      user.balance -= totalCost;
      
      // Add to holdings or update existing
      const existingHolding = user.holdings ? user.holdings.find(h => h.symbol === symbol) : null;
      if (existingHolding) {
        // Calculate new average price
        const totalQuantity = existingHolding.quantity + quantity;
        const totalCostBasis = (existingHolding.avgPrice * existingHolding.quantity) + totalCost;
        existingHolding.avgPrice = totalCostBasis / totalQuantity;
        existingHolding.quantity = totalQuantity;
      } else {
        // Initialize holdings array if it doesn't exist
        if (!user.holdings) user.holdings = [];
        // Add new holding
        user.holdings.push({
          symbol: symbol,
          quantity: quantity,
          avgPrice: price,
          timestamp: new Date()
        });
      }
    } else if (type === "sell") {
      // Check if user has enough holdings to sell
      const holding = user.holdings ? user.holdings.find(h => h.symbol === symbol) : null;
      if (!holding || holding.quantity < quantity) {
        return res.status(400).json({ message: "Insufficient holdings to sell" });
      }
      
      user.balance += totalCost;
      
      // Update or remove holding
      if (holding.quantity === quantity) {
        // Remove entire holding
        user.holdings = user.holdings.filter(h => h.symbol !== symbol);
      } else {
        // Partial sell
        holding.quantity -= quantity;
      }
    }

    // Update trading stats
    if (!user.tradingStats) user.tradingStats = {
      totalTrades: 0,
      winningTrades: 0,
      totalProfit: 0,
      totalLoss: 0,
      bestTrade: 0,
      worstTrade: 0
    };
    
    user.tradingStats.totalTrades += 1;
    
    // Simulate profit/loss (in real app, this would be calculated from actual portfolio)
    const profitLoss = type === "buy" ? -totalCost * 0.001 : totalCost * 0.001; // Small fee
    
    if (profitLoss > 0) {
      user.tradingStats.winningTrades += 1;
      user.tradingStats.totalProfit += profitLoss;
    } else {
      user.tradingStats.totalLoss += Math.abs(profitLoss);
    }

    // Award badges
    if (!user.badges) user.badges = [];
    if (user.tradingStats.totalTrades === 1) {
      user.badges.push("first_trade");
    }

    // Update the user in the global array
    users[userIndex] = user;

    res.json({
      message: "Trade executed successfully",
      balance: user.balance,
      holdings: user.holdings || [],
      tradingStats: user.tradingStats
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get user portfolio
router.get("/portfolio", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      holdings: user.holdings || []
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get trading stats
router.get("/stats", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      balance: user.balance,
      tradingStats: user.tradingStats,
      winRate: user.getWinRate(),
      totalPL: user.getTotalPL()
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
