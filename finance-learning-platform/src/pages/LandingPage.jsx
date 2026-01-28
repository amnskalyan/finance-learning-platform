import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import hybridDataService from '../services/hybridDataService';

const LandingPage = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const checkAuth = () => {
      const loggedIn = hybridDataService.isLoggedIn();
      setIsAuthenticated(loggedIn);
    };

    checkAuth();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Learn Finance the Right Way
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Practice trading with fake coins and structured learning modules.
          </p>
          
          {!isAuthenticated ? (
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link to="/register" className="btn-primary">
                Get Started Free
              </Link>
              <Link to="/login" className="btn-secondary">
                Sign In
              </Link>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link to="/modules" className="btn-primary">
                Continue Learning
              </Link>
              <Link to="/trading" className="btn-secondary">
                Practice Trading
              </Link>
            </div>
          )}
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="card text-center">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-xl">EDU</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Learn Concepts</h3>
            <p className="text-gray-600">
              Master the fundamentals of stocks, mutual funds, and trading through structured modules.
            </p>
          </div>

          <div className="card text-center">
            <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-xl">SAFE</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Practice Safely</h3>
            <p className="text-gray-600">
              Build confidence with our trading simulator using fake money - no real risk involved.
            </p>
          </div>

          <div className="card text-center">
            <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-xl">GROW</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Build Confidence</h3>
            <p className="text-gray-600">
              Develop discipline and risk management skills before investing real money.
            </p>
          </div>
        </div>

        {/* Safety Message */}
        <div className="bg-blue-50 rounded-lg p-6 text-center">
          <div className="flex items-center justify-center mb-3">
            <i className="fas fa-info-circle text-blue-600 text-xl mr-2"></i>
            <span className="font-semibold text-blue-900">Educational Purpose Only</span>
          </div>
          <p className="text-blue-800">
            This platform is designed for learning and practice. No real money is involved, and we don't provide financial advice.
          </p>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
