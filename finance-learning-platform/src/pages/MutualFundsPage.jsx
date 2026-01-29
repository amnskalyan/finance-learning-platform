import React, { useState, useEffect } from 'react';
import { Search, RefreshCw, DollarSign, Activity, TrendingUp, TrendingDown, Clock, Star, AlertCircle, Shield, BookOpen } from 'lucide-react';
import authService from '../services/authService';

const MutualFundsPage = () => {
  const [fundsData, setFundsData] = useState([]);
  const [portfolio, setPortfolio] = useState(null);
  const [sips, setSips] = useState([]);
  const [currentUser, setCurrentUser] = useState(
    authService.getUser() || JSON.parse(localStorage.getItem('currentUser') || 'null')
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showQuizGate, setShowQuizGate] = useState(true);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [selectedFund, setSelectedFund] = useState(null);
  const [showInvestModal, setShowInvestModal] = useState(false);
  const [investAmount, setInvestAmount] = useState('');
  const [investType, setInvestType] = useState('lumpsum');
  const [sipAmount, setSipAmount] = useState('');
  const [sipStartDate, setSipStartDate] = useState('');

  // Quiz questions for learning-first gate
  const quizQuestions = [
    {
      question: "What is a Mutual Fund?",
      options: [
        "A pool of money collected from many investors to invest in securities",
        "A type of bank deposit",
        "A government bond",
        "An insurance policy"
      ],
      correct: 0
    },
    {
      question: "What does NAV (Net Asset Value) represent?",
      options: [
        "Total assets of the fund",
        "Per unit value of the fund",
        "Fund manager's salary",
        "Fund's expense ratio"
      ],
      correct: 1
    },
    {
      question: "Which type of mutual fund typically has the lowest risk?",
      options: [
        "Small Cap Fund",
        "Sectoral Fund",
        "Debt Fund",
        "Mid Cap Fund"
      ],
      correct: 2
    },
    {
      question: "What is SIP (Systematic Investment Plan)?",
      options: [
        "One-time investment",
        "Regular periodic investments",
        "Emergency fund",
        "Tax saving scheme"
      ],
      correct: 1
    },
    {
      question: "What is the minimum investment period for most equity mutual funds?",
      options: [
        "1 week",
        "1 month",
        "1 year",
        "5 years"
      ],
      correct: 2
    }
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState([]);
  const [quizScore, setQuizScore] = useState(0);

  // Check if quiz was previously completed
  useEffect(() => {
    // Always set quiz as completed to bypass the requirement
    setQuizCompleted(true);
    setShowQuizGate(false);
  }, []);

  useEffect(() => {
    const handleAuthUpdated = (e) => {
      if (e?.detail?.user !== undefined) {
        setCurrentUser(e.detail.user);
        return;
      }
      setCurrentUser(authService.getUser() || JSON.parse(localStorage.getItem('currentUser') || 'null'));
    };

    window.addEventListener('auth:updated', handleAuthUpdated);
    window.addEventListener('storage', handleAuthUpdated);
    return () => {
      window.removeEventListener('auth:updated', handleAuthUpdated);
      window.removeEventListener('storage', handleAuthUpdated);
    };
  }, []);

  // Fetch user data to get updated balance
  const fetchUserData = async () => {
    try {
      const response = await authService.authenticatedFetch('http://localhost:5001/api/users/profile');
      
      if (response.ok) {
        const data = await response.json();
        // Update the user in authService
        authService.setAuth(authService.getToken(), data.user);
      }
    } catch (err) {
      console.error('Failed to fetch user data:', err);
    }
  };

  // Fetch mutual funds data
  const fetchFundsData = async () => {
    setLoading(true);
    setError('');
    
    try {
      const response = await authService.authenticatedFetch('http://localhost:5001/api/mutual-funds/funds');
      
      if (!response.ok) {
        throw new Error('Failed to fetch funds data');
      }
      
      const data = await response.json();
      setFundsData(data.funds);
    } catch (err) {
      setError('Failed to fetch mutual funds data. Please try again later.');
      console.error('Error fetching funds:', err);
    } finally {
      setLoading(false);
    }
  };

  // Fetch portfolio data
  const fetchPortfolio = async () => {
    try {
      const response = await authService.authenticatedFetch('http://localhost:5001/api/mutual-funds/portfolio');
      
      if (response.ok) {
        const data = await response.json();
        setPortfolio(data.portfolio);
      }
    } catch (err) {
      console.error('Failed to fetch portfolio:', err);
    }
  };

  // Fetch SIPs data
  const fetchSips = async () => {
    try {
      const response = await authService.authenticatedFetch('http://localhost:5001/api/mutual-funds/sips');
      
      if (response.ok) {
        const data = await response.json();
        setSips(data.sips);
      }
    } catch (err) {
      console.error('Failed to fetch SIPs:', err);
    }
  };

  // Load data when quiz is completed
  useEffect(() => {
    if (quizCompleted) {
      fetchFundsData();
      fetchPortfolio();
      fetchSips();
      fetchUserData(); // Fetch initial user balance
    }
  }, [quizCompleted]);

  // Handle quiz answer
  const handleQuizAnswer = (answerIndex) => {
    const newAnswers = [...quizAnswers, answerIndex];
    setQuizAnswers(newAnswers);
    
    if (answerIndex === quizQuestions[currentQuestion].correct) {
      setQuizScore(quizScore + 1);
    }
    
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Quiz completed
      const finalScore = quizScore + (answerIndex === quizQuestions[currentQuestion].correct ? 1 : 0);
      if (finalScore >= 4) { // 80% pass mark
        setQuizCompleted(true);
        setShowQuizGate(false);
        localStorage.setItem('mfQuizCompleted', 'true');
      } else {
        // Failed quiz, restart
        setCurrentQuestion(0);
        setQuizAnswers([]);
        setQuizScore(0);
        alert('You need to score at least 80% to proceed. Please try again.');
      }
    }
  };

  // Handle investment
  const handleInvest = async () => {
    if (!selectedFund || !investAmount) return;
    
    try {
      const response = await authService.authenticatedFetch('http://localhost:5001/api/mutual-funds/invest', {
        method: 'POST',
        body: JSON.stringify({
          fundId: selectedFund.id,
          amount: parseFloat(investAmount),
          type: investType
        })
      });
      
      if (response.ok) {
        const data = await response.json();
        alert(`Investment successful! You got ${data.units} units.`);

        if (typeof data.balance === 'number') {
          const user = authService.getUser() || JSON.parse(localStorage.getItem('currentUser') || 'null') || {};
          authService.setAuth(authService.getToken(), { ...user, balance: data.balance });
        } else {
          fetchUserData();
        }

        setShowInvestModal(false);
        setInvestAmount('');
        setSelectedFund(null);
        fetchPortfolio();
      } else {
        const errorData = await response.json();
        alert(errorData.message || 'Investment failed');
      }
    } catch (err) {
      alert('Investment failed. Please try again.');
      console.error('Investment error:', err);
    }
  };

  // Handle SIP creation
  const handleCreateSIP = async () => {
    if (!selectedFund || !sipAmount || !sipStartDate) return;
    
    try {
      const response = await authService.authenticatedFetch('http://localhost:5001/api/mutual-funds/sip', {
        method: 'POST',
        body: JSON.stringify({
          fundId: selectedFund.id,
          monthlyAmount: parseFloat(sipAmount),
          startDate: sipStartDate
        })
      });
      
      if (response.ok) {
        const data = await response.json();
        alert('SIP created successfully!');

        if (typeof data.balance === 'number') {
          const user = authService.getUser() || JSON.parse(localStorage.getItem('currentUser') || 'null') || {};
          authService.setAuth(authService.getToken(), { ...user, balance: data.balance });
        } else {
          fetchUserData();
        }

        setShowInvestModal(false);
        setSipAmount('');
        setSipStartDate('');
        setSelectedFund(null);
        fetchSips();
      } else {
        const errorData = await response.json();
        alert(errorData.message || 'SIP creation failed');
      }
    } catch (err) {
      alert('SIP creation failed. Please try again.');
      console.error('SIP error:', err);
    }
  };

  const filteredFunds = fundsData.filter(fund =>
    fund.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    fund.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'Low': return '#10b981';
      case 'Moderate': return '#f59e0b';
      case 'High': return '#ef4444';
      default: return '#6b7280';
    }
  };

  // Quiz Gate Component
  if (showQuizGate) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
                <BookOpen className="w-8 h-8 text-blue-600" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Mutual Funds Knowledge Check</h1>
              <p className="text-gray-600">Complete this short quiz to unlock Mutual Funds investing</p>
            </div>

            <div className="mb-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm text-gray-500">Question {currentQuestion + 1} of {quizQuestions.length}</span>
                <span className="text-sm text-gray-500">Score: {quizScore}/{currentQuestion}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
                />
              </div>
            </div>

            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                {quizQuestions[currentQuestion].question}
              </h2>
              <div className="space-y-3">
                {quizQuestions[currentQuestion].options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuizAnswer(index)}
                    className="w-full text-left p-4 border border-gray-200 rounded-lg hover:bg-gray-50 hover:border-blue-300 transition-colors"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-center text-sm text-gray-500">
              <Shield className="w-4 h-4 mr-2" />
              Score 80% or higher to unlock Mutual Funds investing
            </div>
          </div>
        </div>
      </div>
    );
  }

  const FundCard = ({ fund }) => (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-200">
      <div className="mb-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-900 flex-1">{fund.name}</h3>
          <span 
            className="px-2 py-1 rounded-full text-xs font-medium text-white"
            style={{ backgroundColor: getRiskColor(fund.risk) }}
          >
            {fund.risk}
          </span>
        </div>
        <p className="text-sm text-gray-600 mb-1">{fund.category}</p>
        <p className="text-xs text-gray-500">{fund.fundHouse}</p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <p className="text-xs text-gray-500 mb-1">NAV</p>
          <p className="text-xl font-bold text-gray-900">₹{fund.nav}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Change</p>
          <div className="flex items-center gap-1">
            {fund.change >= 0 ? 
              <TrendingUp size={16} className="text-green-600" /> : 
              <TrendingDown size={16} className="text-red-600" />
            }
            <span className={`text-xl font-bold ${fund.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {fund.changePercent >= 0 ? '+' : ''}{fund.changePercent}%
            </span>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-xs text-gray-500 mb-2">Returns</p>
        <div className="grid grid-cols-3 gap-2">
          <div className="text-center">
            <p className="text-xs text-gray-500">1Y</p>
            <p className="text-sm font-semibold">{fund.returns.oneYear}%</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-500">3Y</p>
            <p className="text-sm font-semibold">{fund.returns.threeYear}%</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-500">5Y</p>
            <p className="text-sm font-semibold">{fund.returns.fiveYear}%</p>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center pt-4 border-t border-gray-200">
        <div>
          <p className="text-xs text-gray-500">Min. Investment</p>
          <p className="text-sm font-semibold">₹{fund.minInvestment}</p>
        </div>
        <div className="flex items-center gap-1">
          <Star className="w-4 h-4 text-yellow-500 fill-current" />
          <span className="text-sm font-semibold">{fund.rating}</span>
        </div>
      </div>
      
      <div className="mt-4 flex gap-2">
        <button
          onClick={() => {
            setSelectedFund(fund);
            setInvestType('lumpsum');
            setShowInvestModal(true);
          }}
          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
        >
          Invest Now
        </button>
        <button
          onClick={() => {
            setSelectedFund(fund);
            setInvestType('sip');
            setShowInvestModal(true);
          }}
          className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
        >
          Start SIP
        </button>
      </div>
      
      <div className="mt-2 text-xs text-gray-500 text-center">
        Last updated: {fund.lastUpdated}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-4 pb-24">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Mutual Funds</h1>
          <p className="text-gray-600">Invest in professionally managed portfolios</p>
        </header>

        {/* Portfolio Overview */}
        {portfolio && (
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <DollarSign className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Available Balance</p>
                  <p className="text-xl font-bold text-gray-900">
                    ₹{(currentUser?.balance ?? 0).toLocaleString('en-IN')}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <DollarSign className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Total Investment</p>
                  <p className="text-xl font-bold text-gray-900">
                    ₹{portfolio.totalInvestment.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-green-100 rounded-lg">
                  <Activity className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Current Value</p>
                  <p className="text-xl font-bold text-gray-900">
                    ₹{portfolio.currentValue.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-lg ${portfolio.totalGainLoss >= 0 ? 'bg-green-100' : 'bg-red-100'}`}>
                  <TrendingUp className={`w-6 h-6 ${portfolio.totalGainLoss >= 0 ? 'text-green-600' : 'text-red-600'}`} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Profit/Loss</p>
                  <p className={`text-xl font-bold ${portfolio.totalGainLoss >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {portfolio.totalGainLoss >= 0 ? '+' : ''}₹{portfolio.totalGainLoss.toLocaleString()}
                  </p>
                  <p className={`text-xs ${portfolio.totalGainLoss >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {portfolio.totalInvestment > 0 ? 
                      `${((portfolio.totalGainLoss / portfolio.totalInvestment) * 100).toFixed(2)}%` : 
                      '0.00%'
                    }
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Clock className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Active SIPs</p>
                  <p className="text-xl font-bold text-gray-900">{sips.length}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Holdings Details */}
        {portfolio && portfolio.holdings && portfolio.holdings.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Your Holdings</h2>
            <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fund Name</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Units</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Avg NAV</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Current NAV</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Investment</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Current Value</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">P&L</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {portfolio.holdings.map((holding, index) => {
                      const currentValue = holding.units * (fundsData.find(f => f.id === holding.fundId)?.nav || holding.avgNav);
                      const gainLoss = currentValue - holding.amount;
                      const gainLossPercent = ((gainLoss / holding.amount) * 100).toFixed(2);
                      
                      return (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div>
                              <div className="text-sm font-medium text-gray-900">
                                {fundsData.find(f => f.id === holding.fundId)?.name || `Fund ${holding.fundId}`}
                              </div>
                              <div className="text-xs text-gray-500">
                                {holding.type === 'sip' ? 'SIP' : 'Lumpsum'}
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {holding.units.toFixed(3)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            ₹{holding.avgNav.toFixed(2)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            ₹{fundsData.find(f => f.id === holding.fundId)?.nav || holding.avgNav.toFixed(2)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            ₹{holding.amount.toLocaleString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            ₹{currentValue.toLocaleString()}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className={`text-sm font-medium ${gainLoss >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                              {gainLoss >= 0 ? '+' : ''}₹{gainLoss.toLocaleString()}
                              <div className="text-xs">
                                {gainLoss >= 0 ? '+' : ''}{gainLossPercent}%
                              </div>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* SIP Details */}
        {sips && sips.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Your SIPs</h2>
            <div className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fund Name</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Monthly Amount</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Start Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Next Investment</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Invested</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Installments</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {sips.map((sip, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">
                            {fundsData.find(f => f.id === sip.fundId)?.name || `Fund ${sip.fundId}`}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          ₹{sip.monthlyAmount.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {new Date(sip.startDate).toLocaleDateString('en-IN')}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {new Date(sip.nextInvestmentDate).toLocaleDateString('en-IN')}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          ₹{sip.totalInvested.toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {sip.installments}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            sip.active 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {sip.active ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Search and Controls */}
        <div className="mb-6 flex gap-4 items-center flex-wrap">
          <div className="flex-1 min-w-[300px] relative">
            <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search funds by name or category..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button
            onClick={fetchFundsData}
            disabled={loading}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            <RefreshCw size={20} className={loading ? 'animate-spin' : ''} />
            {loading ? 'Refreshing...' : 'Refresh'}
          </button>
          <button
            onClick={() => {
              fetchPortfolio();
              fetchSips();
              fetchUserData();
            }}
            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2"
          >
            <Activity size={20} />
            Refresh Balance
          </button>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="w-12 h-12 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading mutual funds data...</p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div className="flex items-center gap-3">
              <AlertCircle size={24} className="text-red-600" />
              <div>
                <h3 className="font-semibold text-red-900">Error Loading Data</h3>
                <p className="text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Funds Grid */}
        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFunds.map((fund) => (
              <FundCard key={fund.id} fund={fund} />
            ))}
          </div>
        )}

        {/* No Results */}
        {!loading && !error && filteredFunds.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">
              No funds found matching "{searchTerm}"
            </p>
          </div>
        )}

        {/* Investment Modal */}
        {showInvestModal && selectedFund && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl p-6 max-w-md w-full">
              <h3 className="text-xl font-bold mb-4">
                {investType === 'lumpsum' ? 'Invest in' : 'Start SIP in'} {selectedFund.name}
              </h3>
              
              {investType === 'lumpsum' ? (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Investment Amount (₹)
                  </label>
                  <input
                    type="number"
                    value={investAmount}
                    onChange={(e) => setInvestAmount(e.target.value)}
                    min={selectedFund.minInvestment}
                    step="100"
                    className="w-full p-3 border border-gray-300 rounded-lg mb-4"
                    placeholder={`Min: ₹${selectedFund.minInvestment}`}
                  />
                </div>
              ) : (
                <div>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Monthly SIP Amount (₹)
                    </label>
                    <input
                      type="number"
                      value={sipAmount}
                      onChange={(e) => setSipAmount(e.target.value)}
                      min={selectedFund.minInvestment}
                      step="100"
                      className="w-full p-3 border border-gray-300 rounded-lg"
                      placeholder={`Min: ₹${selectedFund.minInvestment}`}
                    />
                  </div>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Start Date
                    </label>
                    <input
                      type="date"
                      value={sipStartDate}
                      onChange={(e) => setSipStartDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full p-3 border border-gray-300 rounded-lg"
                    />
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setShowInvestModal(false);
                    setSelectedFund(null);
                    setInvestAmount('');
                    setSipAmount('');
                    setSipStartDate('');
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  onClick={investType === 'lumpsum' ? handleInvest : handleCreateSIP}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  {investType === 'lumpsum' ? 'Invest' : 'Start SIP'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MutualFundsPage;
