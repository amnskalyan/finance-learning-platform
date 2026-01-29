import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import hybridDataService from '../services/hybridDataService';
import authService from '../services/authService';

const Header = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(hybridDataService.getCurrentUser());
  const connectionStatus = hybridDataService.getConnectionStatus();

  useEffect(() => {
    const handleAuthUpdated = (e) => {
      if (e?.detail?.user !== undefined) {
        setCurrentUser(e.detail.user);
        return;
      }
      setCurrentUser(hybridDataService.getCurrentUser());
    };

    window.addEventListener('auth:updated', handleAuthUpdated);
    window.addEventListener('storage', handleAuthUpdated);
    return () => {
      window.removeEventListener('auth:updated', handleAuthUpdated);
      window.removeEventListener('storage', handleAuthUpdated);
    };
  }, []);

  const handleLogout = () => {
    authService.clearAuth();
    hybridDataService.logout();
    setCurrentUser(null);
    navigate('/login');
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200 z-40">
      {/* Connection Status Bar */}
      {connectionStatus && (
        <div className={`px-4 py-1 text-center text-xs ${
          connectionStatus.backendAvailable 
            ? 'bg-green-50 text-green-800 border-b border-green-200' 
            : 'bg-yellow-50 text-yellow-800 border-b border-yellow-200'
        }`}>
          <div className="flex items-center justify-center">
            <i className={`fas ${
              connectionStatus.backendAvailable ? 'fa-server' : 'fa-wifi-slash'
            } mr-2`}></i>
            <span>
              {connectionStatus.mode} 
              {connectionStatus.userCount > 0 && ` • ${connectionStatus.userCount} users`}
            </span>
          </div>
        </div>
      )}

      {/* Main Header */}
      <div className="px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo and Brand */}
          <div className="flex items-center">
            <Link to={currentUser ? "/dashboard" : "/login"} className="flex items-center">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center mr-3">
                <i className="fas fa-chart-line text-white text-sm"></i>
              </div>
              <span className="text-lg font-bold text-gray-900">FinanceLearn</span>
            </Link>
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            {/* User Balance */}
            {currentUser && (
              <div className="hidden sm:flex items-center bg-green-50 px-3 py-1 rounded-full">
                <i className="fas fa-wallet text-green-600 mr-2"></i>
                <span className="text-sm font-medium text-green-800">
                  ₹{(currentUser.balance ?? 0).toLocaleString('en-IN')}
                </span>
              </div>
            )}

            {/* User Info */}
            {currentUser && (
              <div className="hidden sm:flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-semibold text-sm">
                    {currentUser.username?.charAt(0).toUpperCase() || 'U'}
                  </span>
                </div>
                <div className="hidden md:block">
                  <div className="text-sm font-medium text-gray-900">
                    {currentUser.username || 'User'}
                  </div>
                  <div className="text-xs text-gray-500">
                    {currentUser.email || 'user@finance.com'}
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Links */}
            <div className="hidden md:flex items-center space-x-4">
              <Link 
                to="/dashboard" 
                className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors"
              >
                Dashboard
              </Link>
              <Link 
                to="/modules" 
                className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors"
              >
                Learn
              </Link>
              <Link 
                to="/trading" 
                className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors"
              >
                Practice
              </Link>
              <Link 
                to="/portfolio" 
                className="text-gray-600 hover:text-gray-900 text-sm font-medium transition-colors"
              >
                Portfolio
              </Link>
            </div>

            {currentUser && (
              <Link
                to="/dashboard"
                className="flex items-center px-3 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors"
                title="Home"
              >
                <i className="fas fa-home mr-2"></i>
                <span className="hidden sm:inline text-sm font-medium">Home</span>
              </Link>
            )}

            {/* Logout Button */}
            {currentUser && (
              <button
                onClick={handleLogout}
                className="flex items-center px-3 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors group"
                title="Logout"
              >
                <i className="fas fa-sign-out-alt mr-2"></i>
                <span className="hidden sm:inline text-sm font-medium">Logout</span>
                <span className="sm:hidden text-sm font-medium">Out</span>
              </button>
            )}

            {/* Login/Register Buttons (when not logged in) */}
            {!currentUser && (
              <div className="flex items-center space-x-2">
                <Link 
                  to="/login" 
                  className="px-3 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors text-sm font-medium"
                >
                  Sign In
                </Link>
                <Link 
                  to="/register" 
                  className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
