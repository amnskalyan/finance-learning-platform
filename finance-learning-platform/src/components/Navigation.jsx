import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import hybridDataService from '../services/hybridDataService';

const Navigation = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { path: '/dashboard', icon: 'fas fa-home', label: 'Home' },
    { path: '/modules', icon: 'fas fa-book', label: 'Learn' },
    { path: '/fundamentals', icon: 'fas fa-graduation-cap', label: 'Fundamentals' },
    { path: '/trading', icon: 'fas fa-chart-line', label: 'Practice' },
    { path: '/mutual-funds', icon: 'fas fa-coins', label: 'Mutual Funds' },
    { path: '/charts', icon: 'fas fa-chart-area', label: 'Charts' },
    { path: '/screener', icon: 'fas fa-search', label: 'Screener' },
    { path: '/portfolio', icon: 'fas fa-briefcase', label: 'Portfolio' },
    { path: '/news', icon: 'fas fa-newspaper', label: 'News' },
    { path: '/mentor', icon: 'fas fa-user-graduate', label: 'Mentor' },
    { path: '/progress', icon: 'fas fa-trophy', label: 'Progress' }
  ];

  const handleLogout = () => {
    hybridDataService.logout();
    navigate('/login');
  };

  return (
    <>
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
        <div className="flex justify-start items-center py-2 overflow-x-auto scrollbar-hide">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center p-2 rounded-lg transition-colors flex-shrink-0 min-w-[60px] ${
                location.pathname === item.path
                  ? 'text-blue-600'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <i className={`${item.icon} text-xl mb-1`}></i>
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          ))}
        </div>
      </nav>
    </>
  );
};

export default Navigation;
