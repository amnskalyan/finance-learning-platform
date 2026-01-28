import React from 'react';

const ProgressPage = () => {
  // Mock data - in a real app, this would come from state management
  const userProgress = {
    modulesCompleted: 2,
    totalModules: 4,
    tradingDays: 15,
    totalTrades: 45,
    winRate: 62,
    currentStreak: 5,
    badges: [
      { id: 1, name: 'First Steps', description: 'Completed your first module', icon: 'fa-baby', earned: true },
      { id: 2, name: 'Consistent Learner', description: '7-day learning streak', icon: 'fa-fire', earned: true },
      { id: 3, name: 'Safe Trader', description: '10 trades with proper risk management', icon: 'fa-shield-alt', earned: true },
      { id: 4, name: 'Module Master', description: 'Complete all learning modules', icon: 'fa-graduation-cap', earned: false },
      { id: 5, name: 'Discipline Pro', description: '30-day trading streak', icon: 'fa-trophy', earned: false },
      { id: 6, name: 'Risk Expert', description: 'Maintain 80%+ discipline score', icon: 'fa-chart-line', earned: false }
    ],
    marketReadiness: {
      score: 65,
      level: 'Intermediate',
      nextMilestone: 'Complete Module 3 to advance to Advanced'
    }
  };

  const moduleProgress = [
    { id: 1, name: 'Finance Basics', completed: true, progress: 100 },
    { id: 2, name: 'Mutual Funds', completed: true, progress: 100 },
    { id: 3, name: 'Stock Market Basics', completed: false, progress: 45 },
    { id: 4, name: 'Trading Basics', completed: false, progress: 0 }
  ];

  const getReadinessColor = (score) => {
    if (score >= 80) return 'bg-green-500';
    if (score >= 60) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const getReadinessLevel = (score) => {
    if (score >= 80) return { text: 'Advanced', color: 'text-green-600' };
    if (score >= 60) return { text: 'Intermediate', color: 'text-yellow-600' };
    return { text: 'Beginner', color: 'text-red-600' };
  };

  const readinessInfo = getReadinessLevel(userProgress.marketReadiness.score);

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Progress</h1>
          <p className="text-gray-600">Track your learning journey and trading practice</p>
        </div>

        {/* Market Readiness Score */}
        <div className="card mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-gray-900">Market Readiness Score</h2>
            <span className={`font-bold ${readinessInfo.color}`}>
              {readinessInfo.text}
            </span>
          </div>
          
          <div className="mb-4">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Overall Progress</span>
              <span>{userProgress.marketReadiness.score}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className={`h-3 rounded-full transition-all duration-500 ${getReadinessColor(userProgress.marketReadiness.score)}`}
                style={{ width: `${userProgress.marketReadiness.score}%` }}
              ></div>
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg p-4">
            <p className="text-blue-800 font-medium">
              <i className="fas fa-info-circle mr-2"></i>
              {userProgress.marketReadiness.nextMilestone}
            </p>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-4 mb-6">
          <div className="card text-center">
            <div className="text-3xl font-bold text-blue-600 mb-1">
              {userProgress.modulesCompleted}/{userProgress.totalModules}
            </div>
            <div className="text-sm text-gray-600">Modules Completed</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl font-bold text-green-600 mb-1">
              {userProgress.tradingDays}
            </div>
            <div className="text-sm text-gray-600">Trading Days</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl font-bold text-purple-600 mb-1">
              {userProgress.winRate}%
            </div>
            <div className="text-sm text-gray-600">Win Rate</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl font-bold text-orange-600 mb-1">
              {userProgress.currentStreak}
            </div>
            <div className="text-sm text-gray-600">Current Streak</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Module Progress */}
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Learning Progress</h2>
            <div className="space-y-4">
              {moduleProgress.map((module) => (
                <div key={module.id}>
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center">
                      {module.completed ? (
                        <i className="fas fa-check-circle text-green-500 mr-2"></i>
                      ) : (
                        <i className="far fa-circle text-gray-400 mr-2"></i>
                      )}
                      <span className={`font-medium ${module.completed ? 'text-gray-900' : 'text-gray-600'}`}>
                        Module {module.id}: {module.name}
                      </span>
                    </div>
                    <span className="text-sm text-gray-600">{module.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-300 ${
                        module.completed ? 'bg-green-500' : 'bg-blue-500'
                      }`}
                      style={{ width: `${module.progress}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Trading Statistics */}
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Trading Statistics</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Total Trades</span>
                <span className="font-semibold text-gray-900">{userProgress.totalTrades}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Win Rate</span>
                <span className={`font-semibold ${userProgress.winRate >= 50 ? 'text-green-600' : 'text-red-600'}`}>
                  {userProgress.winRate}%
                </span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Trading Days</span>
                <span className="font-semibold text-gray-900">{userProgress.tradingDays}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Current Streak</span>
                <span className="font-semibold text-orange-600">{userProgress.currentStreak} days</span>
              </div>
            </div>
          </div>
        </div>

        {/* Badges Section */}
        <div className="card mt-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Achievements</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {userProgress.badges.map((badge) => (
              <div
                key={badge.id}
                className={`p-4 rounded-lg border-2 transition-all ${
                  badge.earned
                    ? 'border-yellow-400 bg-yellow-50'
                    : 'border-gray-200 bg-gray-50 opacity-60'
                }`}
              >
                <div className="flex items-center mb-2">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-3 ${
                    badge.earned ? 'bg-yellow-400' : 'bg-gray-300'
                  }`}>
                    <i className={`fas ${badge.icon} text-white text-lg`}></i>
                  </div>
                  <div>
                    <h3 className={`font-semibold ${badge.earned ? 'text-gray-900' : 'text-gray-500'}`}>
                      {badge.name}
                    </h3>
                    <p className={`text-sm ${badge.earned ? 'text-gray-600' : 'text-gray-400'}`}>
                      {badge.description}
                    </p>
                  </div>
                </div>
                {badge.earned && (
                  <div className="flex items-center text-yellow-600 text-sm font-medium">
                    <i className="fas fa-check-circle mr-1"></i>
                    Earned
                  </div>
                )}
                {!badge.earned && (
                  <div className="flex items-center text-gray-500 text-sm">
                    <i className="fas fa-lock mr-1"></i>
                    Locked
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Next Steps */}
        <div className="card mt-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Recommended Next Steps</h2>
          <div className="space-y-3">
            <div className="flex items-start p-3 bg-blue-50 rounded-lg">
              <span className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-medium mr-3">
                1
              </span>
              <div>
                <h4 className="font-medium text-blue-900">Complete Module 3</h4>
                <p className="text-blue-700 text-sm">Finish Stock Market Basics to unlock advanced trading features</p>
              </div>
            </div>
            <div className="flex items-start p-3 bg-green-50 rounded-lg">
              <span className="w-6 h-6 bg-green-600 text-white rounded-full flex items-center justify-center text-sm font-medium mr-3">
                2
              </span>
              <div>
                <h4 className="font-medium text-green-900">Practice Daily</h4>
                <p className="text-green-700 text-sm">Maintain your 5-day streak to earn the Consistency badge</p>
              </div>
            </div>
            <div className="flex items-start p-3 bg-purple-50 rounded-lg">
              <span className="w-6 h-6 bg-purple-600 text-white rounded-full flex items-center justify-center text-sm font-medium mr-3">
                3
              </span>
              <div>
                <h4 className="font-medium text-purple-900">Improve Win Rate</h4>
                <p className="text-purple-700 text-sm">Focus on risk management to reach 70% win rate</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressPage;
