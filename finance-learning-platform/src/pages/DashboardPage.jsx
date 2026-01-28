import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import hybridDataService from '../services/hybridDataService';

const DashboardPage = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showWelcome, setShowWelcome] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = hybridDataService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      
      // Show welcome message for new users (created within last 5 minutes)
      const createdAt = new Date(currentUser.createdAt);
      const now = new Date();
      const timeDiff = (now - createdAt) / (1000 * 60); // minutes
      
      if (timeDiff < 5 && currentUser.balance === 100000) {
        setShowWelcome(true);
        // Auto-hide after 10 seconds
        setTimeout(() => setShowWelcome(false), 10000);
      }
    } else {
      navigate('/login');
    }
    setLoading(false);
  }, [navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) {
    return null; // Will redirect
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Welcome Notification for New Users */}
        {showWelcome && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4 animate-pulse">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <span className="text-green-600 text-2xl">🎉</span>
              </div>
              <div className="ml-3">
                <h3 className="text-green-800 font-semibold">Welcome to Finance Learning Platform!</h3>
                <p className="text-green-700 text-sm mt-1">
                  You've received <span className="font-bold">₹100,000</span> virtual trading balance to start your journey!
                </p>
                <p className="text-green-600 text-xs mt-1">
                  Practice trading risk-free and build your financial skills.
                </p>
              </div>
              <button
                onClick={() => setShowWelcome(false)}
                className="ml-auto text-green-600 hover:text-green-800"
              >
                ✕
              </button>
            </div>
          </div>
        )}

        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Welcome back, {user.username}! 👋
          </h1>
          <p className="text-xl text-gray-600">
            Ready to continue your finance learning journey?
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <span className="text-blue-600 font-bold text-xl">₹</span>
              </div>
              <span className="text-sm text-gray-500">Balance</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">
              ₹{(user.balance ?? 0).toLocaleString('en-IN')}
            </div>
            <p className="text-sm text-gray-600 mt-1">Virtual trading balance</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <span className="text-green-600 font-bold text-xl">📚</span>
              </div>
              <span className="text-sm text-gray-500">Progress</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {user.learningProgress?.completedModules?.length || 0}
            </div>
            <p className="text-sm text-gray-600 mt-1">Modules completed</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <span className="text-purple-600 font-bold text-xl">📈</span>
              </div>
              <span className="text-sm text-gray-500">Trades</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {user.tradingStats?.totalTrades || 0}
            </div>
            <p className="text-sm text-gray-600 mt-1">Total trades made</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <span className="text-yellow-600 font-bold text-xl">🔥</span>
              </div>
              <span className="text-sm text-gray-500">Streak</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {user.learningProgress?.currentStreak || 0}
            </div>
            <p className="text-sm text-gray-600 mt-1">Day streak</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <button 
            onClick={() => navigate('/modules')}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow text-left"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-blue-600 font-bold text-xl">📚</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Continue Learning</h3>
            <p className="text-sm text-gray-600">Pick up where you left off</p>
          </button>

          <button 
            onClick={() => navigate('/trading')}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow text-left"
          >
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-green-600 font-bold text-xl">📊</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Practice Trading</h3>
            <p className="text-sm text-gray-600">Test your strategies</p>
          </button>

          <button 
            onClick={() => navigate('/screener')}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow text-left"
          >
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-purple-600 font-bold text-xl">🔍</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Stock Screener</h3>
            <p className="text-sm text-gray-600">Find opportunities</p>
          </button>

          <button 
            onClick={() => navigate('/portfolio')}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow text-left"
          >
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-yellow-600 font-bold text-xl">💼</span>
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Portfolio</h3>
            <p className="text-sm text-gray-600">Track your holdings</p>
          </button>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                <div>
                  <p className="font-medium text-gray-900">Account created</p>
                  <p className="text-sm text-gray-600">Welcome to FinanceLearn!</p>
                </div>
              </div>
              <span className="text-sm text-gray-500">Just now</span>
            </div>
            
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                <div>
                  <p className="font-medium text-gray-900">Learning journey started</p>
                  <p className="text-sm text-gray-600">Begin with Finance Basics</p>
                </div>
              </div>
              <span className="text-sm text-gray-500">Ready to start</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
