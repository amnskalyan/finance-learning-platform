import React, { useState } from 'react';

const MentorPage = () => {
  const [selectedDay, setSelectedDay] = useState('today');
  const [chatMessages, setChatMessages] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showChat, setShowChat] = useState(false);

  const mentorFeedback = {
    today: {
      date: 'Today',
      disciplineScore: 85,
      riskAwareness: 'Good',
      feedback: [
        'You\'ve been consistent with your learning modules - great progress!',
        'Your trading practice shows good risk management with position sizing.',
        'Consider spending more time on Module 3: Stock Market Basics before advancing.',
        'Your portfolio diversification needs improvement - avoid concentrating in one sector.'
      ],
      improvements: [
        'Complete the remaining lessons in Module 2',
        'Practice paper trading for 1 more week before considering real trading',
        'Learn about stop-loss orders and risk-reward ratios',
        'Study market timing vs time in the market concepts'
      ],
      encouragement: 'You\'re building a strong foundation. Remember, successful investing is a marathon, not a sprint!'
    },
    yesterday: {
      date: 'Yesterday',
      disciplineScore: 78,
      riskAwareness: 'Moderate',
      feedback: [
        'Good job completing Module 1 lessons.',
        'Your trading frequency was a bit high - focus on quality over quantity.',
        'Portfolio shows some concentration risk in tech stocks.',
        'Consider reviewing the SIP concepts from Module 2.'
      ],
      improvements: [
        'Reduce trading frequency to 2-3 trades per day maximum',
        'Diversify across different sectors',
        'Complete the quiz in Module 2',
        'Practice setting stop-loss orders'
      ],
      encouragement: 'Every professional was once a beginner. Stay consistent and keep learning!'
    },
    week: {
      date: 'This Week',
      disciplineScore: 82,
      riskAwareness: 'Good',
      feedback: [
        'Excellent consistency in daily learning - 6 out of 7 days!',
        'Trading discipline improved significantly from last week.',
        'You\'ve mastered the basic concepts of mutual funds.',
        'Risk management practices are showing positive results.'
      ],
      improvements: [
        'Focus on understanding technical indicators',
        'Learn about fundamental analysis basics',
        'Practice with different time frames (intraday vs positional)',
        'Study market psychology and behavioral finance'
      ],
      encouragement: 'Your dedication to learning is impressive. Keep up the excellent work!'
    }
  };

  const currentFeedback = mentorFeedback[selectedDay];

  const getScoreColor = (score) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getRiskColor = (awareness) => {
    if (awareness === 'Excellent') return 'text-green-600';
    if (awareness === 'Good') return 'text-blue-600';
    if (awareness === 'Moderate') return 'text-yellow-600';
    return 'text-red-600';
  };

  // AI Tutor responses based on common finance questions
  const generateAIResponse = (question) => {
    const lowerQuestion = question.toLowerCase();
    
    // Stock market basics
    if (lowerQuestion.includes('what is stock') || lowerQuestion.includes('share')) {
      return "A stock represents ownership in a company. When you buy a stock, you become a partial owner of that company and can benefit from its growth through price appreciation and dividends.";
    }
    
    if (lowerQuestion.includes('mutual fund')) {
      return "A mutual fund pools money from many investors to invest in stocks, bonds, or other securities. It's managed by professionals and offers diversification, making it ideal for beginners.";
    }
    
    if (lowerQuestion.includes('sip')) {
      return "SIP (Systematic Investment Plan) allows you to invest small amounts regularly in mutual funds. It helps in rupee cost averaging and disciplined investing, perfect for beginners with limited capital.";
    }
    
    if (lowerQuestion.includes('risk') || lowerQuestion.includes('risky')) {
      return "Risk in investing refers to the possibility of losing money. Different investments have different risk levels - stocks are higher risk but offer higher potential returns, while debt instruments are lower risk with moderate returns.";
    }
    
    if (lowerQuestion.includes('diversification')) {
      return "Diversification means spreading your investments across different assets, sectors, and geographies. It reduces risk by ensuring that poor performance in one area doesn't significantly impact your overall portfolio.";
    }
    
    if (lowerQuestion.includes('buy') || lowerQuestion.includes('sell')) {
      return "Buy when you believe an asset is undervalued and has growth potential. Sell when you've achieved your target returns or if the investment fundamentals have changed. Always have a clear strategy and stop-loss.";
    }
    
    if (lowerQuestion.includes('beginner') || lowerQuestion.includes('start')) {
      return "As a beginner, start with: 1) Learn basic concepts through our modules, 2) Start with mutual funds via SIP, 3) Practice with our trading simulator, 4) Never invest more than you can afford to lose, 5) Focus on long-term wealth creation.";
    }
    
    if (lowerQuestion.includes('trading') && lowerQuestion.includes('investing')) {
      return "Trading is short-term buying/selling for quick profits, requiring active monitoring. Investing is long-term wealth creation through holding quality assets. For beginners, investing is generally safer and more recommended.";
    }
    
    if (lowerQuestion.includes('portfolio')) {
      return "A portfolio is your collection of investments. A good portfolio should be diversified across different asset classes based on your risk tolerance, investment horizon, and financial goals.";
    }
    
    if (lowerQuestion.includes('dividend')) {
      return "Dividends are profits that companies distribute to shareholders. They provide regular income and are a sign of company's financial health. Reinvesting dividends can significantly boost your long-term returns.";
    }
    
    // Default response
    return "That's a great question! Based on our learning modules, I recommend reviewing the relevant lessons first. For specific topics like stocks, mutual funds, or trading strategies, our structured modules provide comprehensive coverage. Would you like me to guide you to a specific module, or do you have a more detailed question about any finance concept?";
  };

  const handleSendMessage = () => {
    if (!currentQuestion.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: currentQuestion,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString()
    };

    setChatMessages(prev => [...prev, userMessage]);
    setCurrentQuestion('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const aiResponse = {
        id: Date.now() + 1,
        text: generateAIResponse(currentQuestion),
        sender: 'ai',
        timestamp: new Date().toLocaleTimeString()
      };

      setChatMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Mentor</h1>
          <p className="text-gray-600">Personalized guidance to improve your trading and learning journey</p>
        </div>

        {/* Day Selector */}
        <div className="flex gap-2 mb-6">
          {Object.keys(mentorFeedback).map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedDay === day
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {mentorFeedback[day].date}
            </button>
          ))}
        </div>

        {/* AI Tutor Chat Button */}
        <div className="mb-6">
          <button
            onClick={() => setShowChat(!showChat)}
            className={`w-full py-3 rounded-lg font-medium transition-colors flex items-center justify-center ${
              showChat
                ? 'bg-purple-600 text-white hover:bg-purple-700'
                : 'bg-purple-100 text-purple-700 hover:bg-purple-200'
            }`}
          >
            <i className="fas fa-robot mr-2"></i>
            {showChat ? 'Close AI Tutor' : 'Ask AI Tutor - Get Instant Help'}
          </button>
        </div>

        {/* AI Tutor Chat Interface */}
        {showChat && (
          <div className="card mb-6">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                <i className="fas fa-robot text-purple-600"></i>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">AI Finance Tutor</h3>
                <p className="text-sm text-gray-600">Ask any finance-related questions</p>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="bg-gray-50 rounded-lg p-4 h-80 overflow-y-auto mb-4">
              {chatMessages.length === 0 ? (
                <div className="text-center text-gray-500 py-8">
                  <i className="fas fa-comments text-4xl mb-3"></i>
                  <p>Hi! I'm your AI Finance Tutor. Ask me anything about:</p>
                  <div className="mt-3 text-sm">
                    <p>• Stocks and Mutual Funds</p>
                    <p>• SIP and Investment Strategies</p>
                    <p>• Trading Basics and Risk Management</p>
                    <p>• Portfolio Diversification</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  {chatMessages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-xs px-4 py-2 rounded-lg ${
                          message.sender === 'user'
                            ? 'bg-blue-600 text-white'
                            : 'bg-white border border-gray-200 text-gray-800'
                        }`}
                      >
                        <p className="text-sm">{message.text}</p>
                        <p className={`text-xs mt-1 ${
                          message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                        }`}>
                          {message.timestamp}
                        </p>
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-white border border-gray-200 px-4 py-2 rounded-lg">
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Quick Questions */}
            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-2">Quick Questions:</p>
              <div className="flex flex-wrap gap-2">
                {[
                  'What is a stock?',
                  'How does SIP work?',
                  'What is diversification?',
                  'Trading vs Investing?',
                  'Beginner tips?'
                ].map((question) => (
                  <button
                    key={question}
                    onClick={() => setCurrentQuestion(question)}
                    className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm hover:bg-blue-100 transition-colors"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Area */}
            <div className="flex gap-2">
              <input
                type="text"
                value={currentQuestion}
                onChange={(e) => setCurrentQuestion(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your finance question here..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              />
              <button
                onClick={handleSendMessage}
                disabled={!currentQuestion.trim() || isTyping}
                className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                <i className="fas fa-paper-plane"></i>
              </button>
            </div>
          </div>
        )}

        {/* Discord Community Section */}
        <div className="card mb-6">
          <div className="flex items-center mb-4">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mr-4">
              <i className="fab fa-discord text-indigo-600 text-2xl"></i>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Join Our Community</h2>
              <p className="text-gray-600">Connect with real learners and discuss finance topics</p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-6 mb-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold text-indigo-900 mb-2">Finance Learning Community</h3>
                <p className="text-indigo-700 text-sm mb-3">
                  Join our Discord server to discuss trading strategies, share learning progress, 
                  get help from experienced members, and stay updated with market insights.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-3 py-1 bg-white rounded-full text-xs font-medium text-indigo-700">
                    <i className="fas fa-users mr-1"></i> 500+ Members
                  </span>
                  <span className="px-3 py-1 bg-white rounded-full text-xs font-medium text-green-700">
                    <i className="fas fa-circle text-green-500 mr-1"></i> Active Now
                  </span>
                  <span className="px-3 py-1 bg-white rounded-full text-xs font-medium text-purple-700">
                    <i className="fas fa-graduation-cap mr-1"></i> Beginner Friendly
                  </span>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-3 mb-4">
              <div className="flex items-center text-sm text-indigo-700">
                <i className="fas fa-comments mr-2"></i>
                <span>Real-time discussions</span>
              </div>
              <div className="flex items-center text-sm text-indigo-700">
                <i className="fas fa-question-circle mr-2"></i>
                <span>Get instant help</span>
              </div>
              <div className="flex items-center text-sm text-indigo-700">
                <i className="fas fa-chart-line mr-2"></i>
                <span>Share trading ideas</span>
              </div>
              <div className="flex items-center text-sm text-indigo-700">
                <i className="fas fa-trophy mr-2"></i>
                <span>Celebrate progress together</span>
              </div>
            </div>

            <a
              href="https://discord.com/channels/1466004460026335317/1466004460651417676"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full md:w-auto px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors"
            >
              <i className="fab fa-discord mr-2"></i>
              Join Discord Community
            </a>
          </div>

          {/* Community Guidelines */}
          <div className="bg-yellow-50 rounded-lg p-4">
            <h4 className="font-medium text-yellow-800 mb-2">
              <i className="fas fa-info-circle mr-2"></i>
              Community Guidelines
            </h4>
            <ul className="text-sm text-yellow-700 space-y-1">
              <li>• No financial advice - only educational discussions</li>
              <li>• Be respectful and supportive of all learners</li>
              <li>• Share your learning journey and help others</li>
              <li>• Focus on education, not real trading recommendations</li>
            </ul>
          </div>
        </div>
        <div className="card mb-6">
          <div className="flex items-center mb-4">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mr-4">
              <i className="fas fa-user-graduate text-blue-600 text-2xl"></i>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">Your Progress Report</h2>
              <p className="text-gray-600">{currentFeedback.date}'s Analysis</p>
            </div>
          </div>

          {/* Metrics */}
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Discipline Score</span>
                <span className={`font-bold ${getScoreColor(currentFeedback.disciplineScore)}`}>
                  {currentFeedback.disciplineScore}/100
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentFeedback.disciplineScore >= 80 ? 'bg-green-500' :
                    currentFeedback.disciplineScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${currentFeedback.disciplineScore}%` }}
                ></div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Risk Awareness</span>
                <span className={`font-bold ${getRiskColor(currentFeedback.riskAwareness)}`}>
                  {currentFeedback.riskAwareness}
                </span>
              </div>
            </div>
          </div>

          {/* Feedback Section */}
          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
              <i className="fas fa-comments text-blue-600 mr-2"></i>
              Feedback & Observations
            </h3>
            <ul className="space-y-2">
              {currentFeedback.feedback.map((item, index) => (
                <li key={index} className="flex items-start">
                  <i className="fas fa-check-circle text-green-500 mr-3 mt-0.5"></i>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Improvements Section */}
          <div className="mb-6">
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
              <i className="fas fa-lightbulb text-yellow-500 mr-2"></i>
              What to Improve Next
            </h3>
            <div className="space-y-2">
              {currentFeedback.improvements.map((item, index) => (
                <div key={index} className="flex items-center p-3 bg-blue-50 rounded-lg">
                  <span className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium mr-3">
                    {index + 1}
                  </span>
                  <span className="text-blue-800">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Encouragement */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 border border-blue-200">
            <div className="flex items-center">
              <i className="fas fa-quote-left text-blue-600 mr-3"></i>
              <p className="text-blue-900 italic font-medium">
                {currentFeedback.encouragement}
              </p>
            </div>
          </div>
        </div>

        {/* Learning Tips */}
        <div className="card">
          <h3 className="font-semibold text-gray-900 mb-4 flex items-center">
            <i className="fas fa-graduation-cap text-blue-600 mr-2"></i>
            Quick Learning Tips
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-start">
              <i className="fas fa-book-open text-green-500 mr-3 mt-1"></i>
              <div>
                <h4 className="font-medium text-gray-900">Daily Reading</h4>
                <p className="text-sm text-gray-600">Spend 15 minutes daily reading market news and analysis</p>
              </div>
            </div>
            <div className="flex items-start">
              <i className="fas fa-chart-line text-blue-500 mr-3 mt-1"></i>
              <div>
                <h4 className="font-medium text-gray-900">Practice Analysis</h4>
                <p className="text-sm text-gray-600">Review your trades and learn from both wins and losses</p>
              </div>
            </div>
            <div className="flex items-start">
              <i className="fas fa-shield-alt text-purple-500 mr-3 mt-1"></i>
              <div>
                <h4 className="font-medium text-gray-900">Risk First</h4>
                <p className="text-sm text-gray-600">Always calculate risk before entering any trade</p>
              </div>
            </div>
            <div className="flex items-start">
              <i className="fas fa-users text-orange-500 mr-3 mt-1"></i>
              <div>
                <h4 className="font-medium text-gray-900">Join Community</h4>
                <p className="text-sm text-gray-600">Learn from others' experiences and share your journey</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MentorPage;
