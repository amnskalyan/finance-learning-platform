const express = require("express");
const router = express.Router();
const { authenticateToken } = require("../middleware/auth");

// In-memory storage for mutual funds data (completely isolated from stocks)
const mutualFundsPortfolios = [];
const mutualFundsHoldings = [];
const mutualFundsSIPs = [];
const mutualFundsTransactions = [];

// Popular mutual funds data (matching hackkk.zip functionality)
const popularMutualFunds = [
  { 
    code: '125497', 
    name: 'HDFC Top 100 Fund', 
    fullName: 'HDFC Top 100 Fund - Direct Plan - Growth',
    category: 'Large Cap',
    fundHouse: 'HDFC',
    risk: 'Moderate',
    minInvestment: 500
  },
  { 
    code: '119552', 
    name: 'Axis Bluechip Fund', 
    fullName: 'Axis Bluechip Fund - Direct Plan - Growth',
    category: 'Large Cap',
    fundHouse: 'Axis',
    risk: 'Moderate',
    minInvestment: 500
  },
  { 
    code: '120503', 
    name: 'SBI Small Cap Fund', 
    fullName: 'SBI Small Cap Fund - Direct Plan - Growth',
    category: 'Small Cap',
    fundHouse: 'SBI',
    risk: 'High',
    minInvestment: 500
  },
  { 
    code: '120687', 
    name: 'ICICI Prudential Technology Fund', 
    fullName: 'ICICI Prudential Technology Fund - Direct Plan - Growth',
    category: 'Sectoral',
    fundHouse: 'ICICI Prudential',
    risk: 'High',
    minInvestment: 500
  },
  { 
    code: '119780', 
    name: 'Kotak Corporate Bond Fund', 
    fullName: 'Kotak Corporate Bond Fund - Direct Plan - Growth',
    category: 'Debt',
    fundHouse: 'Kotak',
    risk: 'Low',
    minInvestment: 100
  },
  { 
    code: '124683', 
    name: 'Parag Parikh Flexi Cap Fund', 
    fullName: 'Parag Parikh Flexi Cap Fund - Direct Plan - Growth',
    category: 'Flexi Cap',
    fundHouse: 'Parag Parikh',
    risk: 'Moderate',
    minInvestment: 500
  },
  { 
    code: '100026', 
    name: 'Reliance Small Cap Fund', 
    fullName: 'Reliance Small Cap Fund - Direct Plan - Growth',
    category: 'Small Cap',
    fundHouse: 'Reliance',
    risk: 'High',
    minInvestment: 500
  },
  { 
    code: '118343', 
    name: 'Mirae Asset Large Cap Fund', 
    fullName: 'Mirae Asset Large Cap Fund - Direct Plan - Growth',
    category: 'Large Cap',
    fundHouse: 'Mirae Asset',
    risk: 'Moderate',
    minInvestment: 500
  }
];

// Get all available mutual funds with real-time NAV data
router.get("/funds", async (req, res) => {
  try {
    const fundsPromises = popularMutualFunds.map(async (fund) => {
      try {
        const response = await fetch(`https://api.mfapi.in/mf/${fund.code}/latest`);
        const data = await response.json();
        
        if (data.status === 'SUCCESS' && data.data && data.data.length > 0) {
          const latestData = data.data[0];
          const nav = parseFloat(latestData.nav);
          
          if (isNaN(nav)) return null;
          
          // Update the fund's current NAV in the popularMutualFunds array
          const fundIndex = popularMutualFunds.findIndex(f => f.code === fund.code);
          if (fundIndex !== -1) {
            popularMutualFunds[fundIndex].currentNav = nav;
          }
          
          // Calculate returns (simplified for demo)
          const oneYearReturn = (Math.random() * 30 - 5).toFixed(2); // -5% to 25%
          const threeYearReturn = (Math.random() * 40 - 2).toFixed(2); // -2% to 38%
          const fiveYearReturn = (Math.random() * 50 + 5).toFixed(2); // 5% to 55%
          
          // Determine risk based on fund type and simulated volatility
          let risk = 'Low';
          if (fund.category.toLowerCase().includes('equity') || fund.name.toLowerCase().includes('aggressive')) {
            risk = ['Low', 'Medium', 'High'][Math.floor(Math.random() * 3)];
          } else if (fund.category.toLowerCase().includes('hybrid') || fund.name.toLowerCase().includes('balanced')) {
            risk = 'Medium';
          }
          
          return {
            id: fund.code,
            name: fund.name,
            nav: nav.toFixed(2),
            change: (Math.random() * 10 - 5).toFixed(2), // -5 to +5
            changePercent: (Math.random() * 6 - 3).toFixed(2), // -3% to +3%
            category: fund.category,
            fundHouse: fund.fundHouse,
            risk: risk,
            returns: {
              oneYear: oneYearReturn,
              threeYear: threeYearReturn,
              fiveYear: fiveYearReturn
            },
            minInvestment: fund.minInvestment || 500,
            rating: (3.5 + Math.random() * 1.5).toFixed(1), // 3.5 to 5.0
            lastUpdated: new Date().toLocaleString('en-IN')
          };
        } else {
          console.error(`Invalid response for fund ${fund.code}:`, data);
          return null;
        }
      } catch (err) {
        console.error(`Error fetching fund ${fund.code}:`, err);
        return null;
      }
    });
    
    const results = await Promise.all(fundsPromises);
    const validFunds = results.filter(fund => fund !== null);
    
    res.json({ funds: validFunds });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch mutual funds data" });
  }
});

// Get user's mutual funds portfolio
router.get("/portfolio", authenticateToken, async (req, res) => {
  const userId = req.userId;
  let portfolio = mutualFundsPortfolios.find(p => p.userId === userId);
  
  if (!portfolio) {
    portfolio = {
      userId,
      holdings: [],
      totalInvestment: 0,
      currentValue: 0,
      totalGainLoss: 0,
      sipHoldings: []
    };
    mutualFundsPortfolios.push(portfolio);
  }

  console.log('Portfolio holdings:', portfolio.holdings);
  console.log('Number of holdings:', portfolio.holdings.length);

  // Calculate real-time portfolio value
  let totalInvestment = 0;
  let currentValue = 0;

  for (const holding of portfolio.holdings) {
    console.log('Processing holding:', holding);
    totalInvestment += holding.amount;
    console.log('Added to totalInvestment:', holding.amount, 'New total:', totalInvestment);
    
    // Get current NAV for this fund
    try {
      const response = await fetch(`https://api.mfapi.in/mf/${holding.fundId}/latest`);
      const data = await response.json();
      
      console.log('NAV API response for fund', holding.fundId, ':', data);
      
      if (data.status === 'SUCCESS' && data.data && data.data.length > 0) {
        const currentNav = parseFloat(data.data[0].nav);
        console.log('Current NAV:', currentNav);
        if (!isNaN(currentNav)) {
          const holdingValue = holding.units * currentNav;
          currentValue += holdingValue;
          console.log('Holding value:', holdingValue, 'New currentValue:', currentValue);
        } else {
          // Fallback to average NAV if current NAV is invalid
          const holdingValue = holding.units * holding.avgNav;
          currentValue += holdingValue;
          console.log('Invalid NAV, using avg. Holding value:', holdingValue);
        }
      } else {
        // Fallback to average NAV if API fails
        const holdingValue = holding.units * holding.avgNav;
        currentValue += holdingValue;
        console.log('API failed, using avg. Holding value:', holdingValue);
      }
    } catch (error) {
      console.error(`Error fetching NAV for fund ${holding.fundId}:`, error);
      // Fallback to average NAV
      const holdingValue = holding.units * holding.avgNav;
      currentValue += holdingValue;
      console.log('Error, using avg. Holding value:', holdingValue);
    }
  }

  portfolio.totalInvestment = totalInvestment;
  portfolio.currentValue = currentValue;
  portfolio.totalGainLoss = currentValue - totalInvestment;

  console.log('Final portfolio values:', {
    totalInvestment,
    currentValue,
    totalGainLoss: portfolio.totalGainLoss
  });

  res.json({ portfolio });
});

// Invest in mutual fund (lumpsum)
router.post("/invest", authenticateToken, async (req, res) => {
  const userId = req.userId;
  const { fundId, amount, type = 'lumpsum' } = req.body;

  console.log('Investment request - userId:', userId, 'fundId:', fundId, 'amount:', amount);

  // Get user from existing global users array (reuse paper-money wallet)
  const user = global.users.find(u => u.id === userId);
  if (!user) {
    console.log('User not found. Available users:', global.users.map(u => ({ id: u.id, username: u.username, email: u.email })));
    return res.status(404).json({ message: "User not found. Please login again." });
  }

  console.log('User found:', { id: user.id, username: user.username, balance: user.balance });

  // Check balance
  if (amount > user.balance) {
    return res.status(400).json({ message: "Insufficient balance" });
  }

  console.log('Before investment - User balance:', user.balance, 'Investment amount:', amount);

  // Get fund details
  const fundResponse = await fetch(`https://api.mfapi.in/mf/${fundId}/latest`);
  const fundData = await fundResponse.json();
  
  if (fundData.status !== 'SUCCESS') {
    return res.status(400).json({ message: "Invalid fund" });
  }

  const nav = parseFloat(fundData.data[0].nav);
  const units = amount / nav;

  // Deduct from user balance (reuse existing wallet)
  user.balance -= amount;
  console.log('After investment - User balance:', user.balance);

  // Get or create portfolio
  let portfolio = mutualFundsPortfolios.find(p => p.userId === userId);
  if (!portfolio) {
    portfolio = {
      userId,
      holdings: [],
      totalInvestment: 0,
      currentValue: 0,
      totalGainLoss: 0,
      sipHoldings: []
    };
    mutualFundsPortfolios.push(portfolio);
  }

  // Add or update holding
  const existingHolding = portfolio.holdings.find(h => h.fundId === fundId);
  if (existingHolding) {
    existingHolding.totalAmount += amount;
    existingHolding.totalUnits += units;
    existingHolding.avgNav = existingHolding.totalAmount / existingHolding.totalUnits;
  } else {
    portfolio.holdings.push({
      fundId,
      amount,
      units,
      avgNav: nav,
      totalAmount: amount,
      totalUnits: units,
      purchaseDate: new Date(),
      type
    });
  }

  // Record transaction
  mutualFundsTransactions.push({
    userId,
    fundId,
    type: 'purchase',
    amount,
    units,
    nav,
    timestamp: new Date()
  });

  res.json({
    message: "Investment successful",
    balance: user.balance,
    units: units.toFixed(3)
  });

  console.log('Investment response sent - Final balance:', user.balance);
});

// Create SIP
router.post("/sip", authenticateToken, async (req, res) => {
  const userId = req.userId;
  const { fundId, monthlyAmount, startDate } = req.body;

  console.log('SIP request - userId:', userId, 'fundId:', fundId, 'monthlyAmount:', monthlyAmount);

  // Get user from existing global users array
  const user = global.users.find(u => u.id === userId);
  if (!user) {
    console.log('User not found for SIP. Available users:', global.users.map(u => ({ id: u.id, username: u.username, email: u.email })));
    return res.status(404).json({ message: "User not found. Please login again." });
  }

  console.log('User found for SIP:', { id: user.id, username: user.username, balance: user.balance });

  // Check balance for first SIP installment
  if (monthlyAmount > user.balance) {
    return res.status(400).json({ message: "Insufficient balance for first SIP installment" });
  }

  console.log('Before SIP - User balance:', user.balance, 'First installment:', monthlyAmount);

  // Create SIP
  const sip = {
    id: `sip-${Date.now()}`,
    userId,
    fundId,
    monthlyAmount,
    startDate: new Date(startDate),
    nextInvestmentDate: new Date(startDate),
    totalInvested: 0,
    units: 0,
    active: true,
    installments: 0
  };

  // Deduct first installment immediately
  user.balance -= monthlyAmount;
  sip.totalInvested = monthlyAmount;
  sip.installments = 1;

  console.log('After SIP - User balance:', user.balance, 'SIP total invested:', sip.totalInvested);

  mutualFundsSIPs.push(sip);

  res.json({
    message: "SIP created successfully",
    sip,
    balance: user.balance
  });

  console.log('SIP response sent - Final balance:', user.balance);
});

// Get user's SIPs
router.get("/sips", authenticateToken, (req, res) => {
  const userId = req.userId;
  const userSips = mutualFundsSIPs.filter(sip => sip.userId === userId);

  res.json({ sips: userSips });
});

// Redeem mutual fund units
router.post("/redeem", authenticateToken, async (req, res) => {
  const userId = req.userId;
  const { fundId, units } = req.body;

  // Get user from existing global users array
  const user = global.users.find(u => u.id === userId);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  // Get portfolio
  const portfolio = mutualFundsPortfolios.find(p => p.userId === userId);
  if (!portfolio) {
    return res.status(404).json({ message: "Portfolio not found" });
  }

  // Find holding
  const holding = portfolio.holdings.find(h => h.fundId === fundId);
  if (!holding || holding.totalUnits < units) {
    return res.status(400).json({ message: "Insufficient units" });
  }

  // Get current NAV
  const fundResponse = await fetch(`https://api.mfapi.in/mf/${fundId}/latest`);
  const fundData = await fundResponse.json();
  
  if (fundData.status !== 'SUCCESS') {
    return res.status(400).json({ message: "Invalid fund" });
  }

  const currentNav = parseFloat(fundData.data[0].nav);
  const redemptionAmount = units * currentNav;

  // Add to user balance (reuse existing wallet)
  user.balance += redemptionAmount;

  // Update holding
  holding.totalUnits -= units;
  holding.totalAmount -= (units * holding.avgNav);

  // Remove holding if no units left
  if (holding.totalUnits <= 0) {
    portfolio.holdings = portfolio.holdings.filter(h => h.fundId !== fundId);
  }

  // Record transaction
  mutualFundsTransactions.push({
    userId,
    fundId,
    type: 'redemption',
    amount: redemptionAmount,
    units,
    nav: currentNav,
    timestamp: new Date()
  });

  res.json({
    message: "Redemption successful",
    balance: user.balance,
    redemptionAmount: redemptionAmount.toFixed(2)
  });
});

module.exports = router;
