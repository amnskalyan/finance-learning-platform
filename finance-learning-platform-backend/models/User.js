const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3,
    maxlength: 30
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  balance: {
    type: Number,
    default: 100000, // Starting balance for practice trading
    min: 0
  },
  holdings: [{
    symbol: {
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
    timestamp: {
      type: Date,
      default: Date.now
    }
  }],
  profile: {
    firstName: String,
    lastName: String,
    avatar: String,
    bio: String
  },
  learningProgress: {
    completedModules: [{
      moduleId: Number,
      completedAt: {
        type: Date,
        default: Date.now
      },
      score: Number
    }],
    currentStreak: {
      type: Number,
      default: 0
    },
    totalStudyTime: {
      type: Number,
      default: 0
    }
  },
  tradingStats: {
    totalTrades: {
      type: Number,
      default: 0
    },
    winningTrades: {
      type: Number,
      default: 0
    },
    totalProfit: {
      type: Number,
      default: 0
    },
    totalLoss: {
      type: Number,
      default: 0
    },
    bestTrade: {
      type: Number,
      default: 0
    },
    worstTrade: {
      type: Number,
      default: 0
    }
  },
  badges: [{
    type: String,
    enum: ["first_trade", "week_streak", "profitable_trader", "risk_manager", "consistent_learner", "market_expert"]
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  lastLogin: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Hash password before saving
userSchema.pre("save", async function(next) {
  if (!this.isModified("password")) return next();
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Calculate win rate
userSchema.methods.getWinRate = function() {
  if (this.tradingStats.totalTrades === 0) return 0;
  return (this.tradingStats.winningTrades / this.tradingStats.totalTrades) * 100;
};

// Calculate total P&L
userSchema.methods.getTotalPL = function() {
  return this.tradingStats.totalProfit - this.tradingStats.totalLoss;
};

module.exports = mongoose.model("User", userSchema);
