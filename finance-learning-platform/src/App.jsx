import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Navigation from './components/Navigation';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import ModulesPage from './pages/ModulesPage';
import FundamentalsPage from './pages/FundamentalsPage';
import TradingPage from './pages/TradingPage';
import ChartsPage from './pages/ChartsPage';
import ScreenerPage from './pages/ScreenerPage';
import PortfolioPage from './pages/PortfolioPage';
import NewsPage from './pages/NewsPage';
import MentorPage from './pages/MentorPage';
import ProgressPage from './pages/ProgressPage';
import MutualFundsPage from './pages/MutualFundsPage';
import hybridDataService from './services/hybridDataService';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if user is logged in
    const checkAuth = () => {
      const loggedIn = hybridDataService.isLoggedIn();
      setIsAuthenticated(loggedIn);
    };

    checkAuth();

    // Check auth status periodically (in case token expires)
    const interval = setInterval(() => {
      checkAuth();
    }, 1000); // Check more frequently

    // Listen for storage changes (for cross-tab sync)
    const handleStorageChange = () => {
      checkAuth();
    };
    window.addEventListener('storage', handleStorageChange);

    return () => {
      clearInterval(interval);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {isAuthenticated ? (
          <>
            <Header />
            <main className="pt-24 pb-20">
              <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/login" element={<Navigate to="/dashboard" replace />} />
                <Route path="/register" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<DashboardPage />} />
                <Route path="/modules" element={<ModulesPage />} />
                <Route path="/fundamentals" element={<FundamentalsPage />} />
                <Route path="/trading" element={<TradingPage />} />
                <Route path="/mutual-funds" element={<MutualFundsPage />} />
                <Route path="/charts" element={<ChartsPage />} />
                <Route path="/screener" element={<ScreenerPage />} />
                <Route path="/portfolio" element={<PortfolioPage />} />
                <Route path="/news" element={<NewsPage />} />
                <Route path="/mentor" element={<MentorPage />} />
                <Route path="/progress" element={<ProgressPage />} />
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
              </Routes>
            </main>
            <Navigation />
          </>
        ) : (
          <main className="min-h-screen flex items-center justify-center">
            <Routes>
              <Route path="/" element={<LoginPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
          </main>
        )}
      </div>
    </Router>
  );
}

export default App;
