import React, { useState } from 'react';

const NewsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const newsCategories = ['all', 'Market', 'Economy', 'Stocks', 'Mutual Funds', 'IPO', 'Commodities'];

  const newsData = [
    {
      id: 1,
      title: 'Sensex Hits New High Amid Positive Global Cues',
      summary: 'Indian equity markets rallied today with Sensex crossing 65,000 mark for the first time, driven by strong foreign institutional inflows.',
      category: 'Market',
      time: '2 hours ago',
      source: 'Economic Times',
      sentiment: 'positive',
      impact: 'high'
    },
    {
      id: 2,
      title: 'RBI Maintains Repo Rate at 6.5% for Fifth Consecutive Time',
      summary: 'Reserve Bank of India kept the key policy rate unchanged in its latest monetary policy review, citing inflation concerns.',
      category: 'Economy',
      time: '4 hours ago',
      source: 'Mint',
      sentiment: 'neutral',
      impact: 'high'
    },
    {
      id: 3,
      title: 'TCS Reports Strong Q3 Results, Beats Street Estimates',
      summary: 'Tata Consultancy Services posted better-than-expected quarterly results with 12% YoY revenue growth, driven by strong demand in digital services.',
      category: 'Stocks',
      time: '6 hours ago',
      source: 'Business Standard',
      sentiment: 'positive',
      impact: 'high'
    },
    {
      id: 4,
      title: 'New SIP Registrations Hit Record High in December',
      summary: 'Systematic Investment Plan registrations reached an all-time high of 3.2 million in December, showing growing retail investor participation.',
      category: 'Mutual Funds',
      time: '8 hours ago',
      source: 'Moneycontrol',
      sentiment: 'positive',
      impact: 'medium'
    },
    {
      id: 5,
      title: 'Upcoming IPO: XYZ Technologies to Launch Next Week',
      summary: 'The tech startup plans to raise ₹2,500 crore through its initial public offering, with price band fixed at ₹1,250-1,300 per share.',
      category: 'IPO',
      time: '10 hours ago',
      source: 'Livemint',
      sentiment: 'neutral',
      impact: 'medium'
    },
    {
      id: 6,
      title: 'Gold Prices Slip on Strong Dollar, Fed Rate Hike Worries',
      summary: 'Gold prices declined today as the US dollar strengthened and concerns grew over potential Federal Reserve rate hikes.',
      category: 'Commodities',
      time: '12 hours ago',
      source: 'Reuters',
      sentiment: 'negative',
      impact: 'medium'
    },
    {
      id: 7,
      title: 'Reliance Industries Announces ₹25,000 Crore Capex Plan',
      summary: 'The conglomerate will invest heavily in renewable energy and petrochemical expansion over the next three years.',
      category: 'Stocks',
      time: '1 day ago',
      source: 'Financial Express',
      sentiment: 'positive',
      impact: 'high'
    },
    {
      id: 8,
      title: 'Banking Sector NPA Ratio Falls to 6-Year Low',
      summary: 'Gross non-performing assets of Indian banks have improved significantly, showing better asset quality across the sector.',
      category: 'Economy',
      time: '1 day ago',
      source: 'Hindu Business Line',
      sentiment: 'positive',
      impact: 'medium'
    }
  ];

  const getFilteredNews = () => {
    if (selectedCategory === 'all') return newsData;
    return newsData.filter(news => news.category === selectedCategory);
  };

  const getSentimentColor = (sentiment) => {
    switch (sentiment) {
      case 'positive': return 'text-green-600 bg-green-100';
      case 'negative': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-blue-600 bg-blue-100';
    }
  };

  const filteredNews = getFilteredNews();

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Financial News</h1>
          <p className="text-gray-600">Stay updated with latest market news and analysis</p>
        </div>

        {/* Category Filter */}
        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            {newsCategories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {category === 'all' ? 'All News' : category}
              </button>
            ))}
          </div>
        </div>

        {/* News Feed */}
        <div className="space-y-4">
          {filteredNews.map(news => (
            <div key={news.id} className="card hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 hover:text-blue-600 cursor-pointer">
                    {news.title}
                  </h3>
                  <p className="text-gray-600 mb-3">{news.summary}</p>
                  
                  <div className="flex flex-wrap items-center gap-3 text-sm">
                    <span className="text-gray-500">
                      <i className="far fa-clock mr-1"></i>
                      {news.time}
                    </span>
                    <span className="text-gray-500">
                      <i className="far fa-newspaper mr-1"></i>
                      {news.source}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSentimentColor(news.sentiment)}`}>
                      {news.sentiment.charAt(0).toUpperCase() + news.sentiment.slice(1)}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getImpactColor(news.impact)}`}>
                      {news.impact.charAt(0).toUpperCase() + news.impact.slice(1)} Impact
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3 mt-4">
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <i className="fas fa-bookmark mr-2"></i>
                  Save
                </button>
                <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                  <i className="fas fa-share mr-2"></i>
                  Share
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Educational Section */}
        <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Understanding Market News</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-gray-900 mb-2">News Sentiment Analysis</h4>
              <div className="space-y-2 text-sm text-gray-700">
                <div className="flex items-center">
                  <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
                  <span><strong>Positive:</strong> Good news that may boost market sentiment</span>
                </div>
                <div className="flex items-center">
                  <span className="w-3 h-3 bg-red-500 rounded-full mr-2"></span>
                  <span><strong>Negative:</strong> Bad news that may impact markets negatively</span>
                </div>
                <div className="flex items-center">
                  <span className="w-3 h-3 bg-gray-500 rounded-full mr-2"></span>
                  <span><strong>Neutral:</strong> Factual news without strong bias</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Impact Levels</h4>
              <div className="space-y-2 text-sm text-gray-700">
                <div className="flex items-center">
                  <span className="w-3 h-3 bg-red-500 rounded-full mr-2"></span>
                  <span><strong>High Impact:</strong> May significantly affect market movements</span>
                </div>
                <div className="flex items-center">
                  <span className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></span>
                  <span><strong>Medium Impact:</strong> May affect specific sectors or stocks</span>
                </div>
                <div className="flex items-center">
                  <span className="w-3 h-3 bg-blue-500 rounded-full mr-2"></span>
                  <span><strong>Low Impact:</strong> General information, minimal market effect</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-4 p-3 bg-yellow-50 rounded-lg">
            <p className="text-sm text-yellow-800">
              <i className="fas fa-info-circle mr-2"></i>
              <strong>Learning Tip:</strong> Always analyze news critically. Consider how it might affect your learning goals and practice trading strategies. Remember, this is for educational purposes only!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsPage;
