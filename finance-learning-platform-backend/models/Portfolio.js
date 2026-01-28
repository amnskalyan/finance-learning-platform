const mongoose = require("mongoose");

const portfolioSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  holdings: [{
    symbol: {
      type: String,
      required: true
    },
    name: {
      type: String,
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 0
    },
    avgPrice: {
      type: Number,
      required: true,
      min: 0
    },
    currentPrice: {
      type: Number,
      required: true,
      min: 0
    },
    sector: {
      type: String,
      required: true
    },
    type: {
      type: String,
      enum: ["stock", "mutual_fund", "etf"],
      default: "stock"
    },
    purchaseDate: {
      type: Date,
      default: Date.now
    },
    lastUpdated: {
      type: Date,
      default: Date.now
    }
  }],
  totalInvestment: {
    type: Number,
    default: 0
  },
  currentValue: {
    type: Number,
    default: 0
  },
  totalGainLoss: {
    type: Number,
    default: 0
  },
  sectorAllocation: [{
    sector: String,
    percentage: Number,
    value: Number
  }],
  lastRebalanced: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Calculate portfolio metrics
portfolioSchema.methods.calculateMetrics = function() {
  let totalInvestment = 0;
  let currentValue = 0;
  const sectorMap = {};

  this.holdings.forEach(holding => {
    const investment = holding.quantity * holding.avgPrice;
    const current = holding.quantity * holding.currentPrice;
    
    totalInvestment += investment;
    currentValue += current;
    
    // Calculate sector allocation
    if (!sectorMap[holding.sector]) {
      sectorMap[holding.sector] = 0;
    }
    sectorMap[holding.sector] += current;
  });

  this.totalInvestment = totalInvestment;
  this.currentValue = currentValue;
  this.totalGainLoss = currentValue - totalInvestment;
  
  // Update sector allocation
  this.sectorAllocation = Object.entries(sectorMap).map(([sector, value]) => ({
    sector,
    value,
    percentage: totalInvestment > 0 ? (value / currentValue) * 100 : 0
  }));

  return {
    totalInvestment,
    currentValue,
    totalGainLoss: this.totalGainLoss,
    returnPercentage: totalInvestment > 0 ? (this.totalGainLoss / totalInvestment) * 100 : 0
  };
};

// Add holding
portfolioSchema.methods.addHolding = function(holdingData) {
  const existingHolding = this.holdings.find(h => h.symbol === holdingData.symbol);
  
  if (existingHolding) {
    // Update existing holding
    const totalQuantity = existingHolding.quantity + holdingData.quantity;
    existingHolding.avgPrice = ((existingHolding.avgPrice * existingHolding.quantity) + (holdingData.avgPrice * holdingData.quantity)) / totalQuantity;
    existingHolding.quantity = totalQuantity;
    existingHolding.currentPrice = holdingData.currentPrice;
    existingHolding.lastUpdated = new Date();
  } else {
    // Add new holding
    this.holdings.push({
      ...holdingData,
      purchaseDate: new Date(),
      lastUpdated: new Date()
    });
  }
  
  return this.calculateMetrics();
};

// Remove holding
portfolioSchema.methods.removeHolding = function(symbol, quantity) {
  const holdingIndex = this.holdings.findIndex(h => h.symbol === symbol);
  
  if (holdingIndex === -1) {
    throw new Error("Holding not found");
  }
  
  const holding = this.holdings[holdingIndex];
  
  if (quantity >= holding.quantity) {
    // Remove entire holding
    this.holdings.splice(holdingIndex, 1);
  } else {
    // Partial sale
    holding.quantity -= quantity;
    holding.lastUpdated = new Date();
  }
  
  return this.calculateMetrics();
};

module.exports = mongoose.model("Portfolio", portfolioSchema);
