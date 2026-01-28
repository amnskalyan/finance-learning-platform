const express = require("express");
const jwt = require("jsonwebtoken");
const Portfolio = require("../models/Portfolio");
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

// Get user portfolio
router.get("/", authMiddleware, async (req, res) => {
  try {
    let portfolio = await Portfolio.findOne({ userId: req.user.userId });
    
    if (!portfolio) {
      // Create new portfolio for user
      portfolio = new Portfolio({ userId: req.user.userId });
      await portfolio.save();
    }

    // Calculate current metrics
    const metrics = portfolio.calculateMetrics();
    
    res.json({
      portfolio: {
        id: portfolio._id,
        holdings: portfolio.holdings,
        ...metrics
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add holding to portfolio
router.post("/add", authMiddleware, async (req, res) => {
  try {
    const { symbol, name, quantity, avgPrice, currentPrice, sector, type = "stock" } = req.body;

    // Validate input
    if (!symbol || !name || !quantity || !avgPrice || !currentPrice || !sector) {
      return res.status(400).json({ message: "All fields are required" });
    }

    let portfolio = await Portfolio.findOne({ userId: req.user.userId });
    
    if (!portfolio) {
      portfolio = new Portfolio({ userId: req.user.userId });
    }

    // Add holding
    const metrics = portfolio.addHolding({
      symbol,
      name,
      quantity,
      avgPrice,
      currentPrice,
      sector,
      type
    });

    await portfolio.save();

    res.json({
      message: "Holding added successfully",
      portfolio: {
        holdings: portfolio.holdings,
        ...metrics
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Remove holding from portfolio
router.delete("/remove/:symbol", authMiddleware, async (req, res) => {
  try {
    const { symbol } = req.params;
    const { quantity } = req.body;

    let portfolio = await Portfolio.findOne({ userId: req.user.userId });
    
    if (!portfolio) {
      return res.status(404).json({ message: "Portfolio not found" });
    }

    // Remove holding
    const metrics = portfolio.removeHolding(symbol, quantity);
    await portfolio.save();

    res.json({
      message: "Holding removed successfully",
      portfolio: {
        holdings: portfolio.holdings,
        ...metrics
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update holding prices
router.put("/update-prices", authMiddleware, async (req, res) => {
  try {
    const { priceUpdates } = req.body; // Array of { symbol, currentPrice }

    let portfolio = await Portfolio.findOne({ userId: req.user.userId });
    
    if (!portfolio) {
      return res.status(404).json({ message: "Portfolio not found" });
    }

    // Update prices
    priceUpdates.forEach(update => {
      const holding = portfolio.holdings.find(h => h.symbol === update.symbol);
      if (holding) {
        holding.currentPrice = update.currentPrice;
        holding.lastUpdated = new Date();
      }
    });

    // Recalculate metrics
    const metrics = portfolio.calculateMetrics();
    await portfolio.save();

    res.json({
      message: "Prices updated successfully",
      portfolio: {
        holdings: portfolio.holdings,
        ...metrics
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get sector allocation
router.get("/allocation", authMiddleware, async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ userId: req.user.userId });
    
    if (!portfolio) {
      return res.status(404).json({ message: "Portfolio not found" });
    }

    const metrics = portfolio.calculateMetrics();

    res.json({
      sectorAllocation: portfolio.sectorAllocation,
      totalValue: metrics.currentValue,
      totalInvestment: metrics.totalInvestment
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
