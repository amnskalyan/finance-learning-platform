import React, { useState, useEffect } from 'react';

const mockModules = [
  {
    id: 'beginner',
    title: 'Beginner',
    icon: '📚',
    description: 'Learn the basics of trading and markets.',
    lectures: [
      {
        id: 'b1',
        title: 'Lecture 1: Stock Market Basics',
        videoUrl: 'https://youtu.be/oAv_drK8VAo?si=46k9L9zxiGH8bHvR',
        quizQuestions: [
          { q: 'What is a stock?', options: ['A share of ownership', 'A type of bond', 'A savings account'], correct: 0 },
          { q: 'What does IPO stand for?', options: ['Initial Public Offering', 'International Private Order', 'Investment Portfolio Option'], correct: 0 }
        ]
      },
      {
        id: 'b2',
        title: 'Lecture 2: Trading Basics for Beginners',
        videoUrl: 'https://youtu.be/xHU5MHuUSKI?si=oUL2yEnoFNfWuPPb',
        quizQuestions: [
          { q: 'What does a candlestick show?', options: ['Open/High/Low/Close', 'Only closing price', 'Volume only'], correct: 0 },
          { q: 'What is a trend line?', options: ['A line connecting price points', 'A type of order', 'A market index'], correct: 0 }
        ]
      },
      {
        id: 'b3',
        title: 'Lecture 3: Candlestick Patterns Masterclass',
        videoUrl: 'https://www.youtube.com/watch?v=8b7W92oTnKs',
        quizQuestions: [
          { q: 'What does a bullish candlestick indicate?', options: ['Price went up', 'Price went down', 'Price stayed same'], correct: 0 },
          { q: 'What is a doji candlestick?', options: ['Open and close are same', 'High volatility', 'Strong trend'], correct: 0 }
        ]
      },
      {
        id: 'b4',
        title: 'Lecture 4: Support & Resistance Guide',
        videoUrl: 'https://www.youtube.com/watch?v=5A-ooiEsDQw',
        quizQuestions: [
          { q: 'What is support level?', options: ['Price floor where buying interest increases', 'Price ceiling', 'Trading volume'], correct: 0 },
          { q: 'What is resistance level?', options: ['Price ceiling where selling pressure increases', 'Price floor', 'Market trend'], correct: 0 }
        ]
      },
      {
        id: 'b5',
        title: 'Lecture 5: Risk Management Fundamentals',
        videoUrl: 'https://youtu.be/0amgP4XU2_k?si=92eQ6VDgUZV47GUU',
        quizQuestions: [
          { q: 'What is stop-loss?', options: ['An order to limit loss', 'A type of profit', 'A market analysis tool'], correct: 0 },
          { q: 'How much of your capital should you risk per trade?', options: ['1-2%', '10-20%', '50%'], correct: 0 }
        ]
      }
    ]
  },
  {
    id: 'nse',
    title: 'NSE Trading',
    icon: '🏢',
    description: 'National Stock Exchange trading essentials.',
    lectures: [
      {
        id: 'n1',
        title: 'Lecture 1: NSE for Beginners',
        videoUrl: 'https://youtu.be/MYuo4I0A6rE?si=aWTlbkzaqz8QiRP8',
        quizQuestions: [
          { q: 'What does NSE stand for?', options: ['National Stock Exchange', 'New Stock Exchange', 'National Securities Exchange'], correct: 0 },
          { q: 'Where is NSE located?', options: ['Mumbai', 'Delhi', 'Bangalore'], correct: 0 }
        ]
      },
      {
        id: 'n2',
        title: 'Lecture 2: NSE Trading Guide',
        videoUrl: 'https://youtu.be/ytiP7JL4ZDE?si=rg4xHSDLxUAT_Scq',
        quizQuestions: [
          { q: 'What is NIFTY?', options: ['NSE index', 'BSE index', 'International index'], correct: 0 },
          { q: 'What are trading hours on NSE?', options: ['9:15 AM to 3:30 PM', '10 AM to 4 PM', '9 AM to 5 PM'], correct: 0 }
        ]
      },
      {
        id: 'n3',
        title: 'Lecture 3: How to Open Demat Account',
        videoUrl: 'https://www.youtube.com/watch?v=K6W2Y8v5L9c',
        quizQuestions: [
          { q: 'What is a demat account?', options: ['Dematerialized account for holding securities', 'Bank account', 'Trading account'], correct: 0 },
          { q: 'Which depositories operate in India?', options: ['NSDL and CDSL', 'NSE and BSE', 'RBI and SEBI'], correct: 0 }
        ]
      },
      {
        id: 'n4',
        title: 'Lecture 4: How to Place Orders on NSE',
        videoUrl: 'https://www.youtube.com/watch?v=J4W3M1H6L8M',
        quizQuestions: [
          { q: 'What is market order?', options: ['Order at current market price', 'Order at specific price', 'Order with conditions'], correct: 0 },
          { q: 'What is limit order?', options: ['Order at specified price', 'Market price order', 'Stop loss order'], correct: 0 }
        ]
      }
    ]
  },
  {
    id: 'investing',
    title: 'Investing Fundamentals',
    icon: '💰',
    description: 'Learn about mutual funds, SIPs, and investing strategies.',
    lectures: [
      {
        id: 'inv1',
        title: 'Lecture 1: Investing Basics',
        videoUrl: 'https://youtu.be/p5ORIeMULIg?si=L5Bhvk2QH4QgrhT_',
        quizQuestions: [
          { q: 'What is investing?', options: ['Putting money to work', 'Saving money', 'Spending money'], correct: 0 },
          { q: 'What is compound interest?', options: ['Interest on interest', 'Fixed interest', 'Simple interest'], correct: 0 }
        ]
      },
      {
        id: 'inv2',
        title: 'Lecture 2: Power of Compounding',
        videoUrl: 'https://www.youtube.com/watch?v=4IaOJvV_lEY',
        quizQuestions: [
          { q: 'What makes compounding powerful?', options: ['Time and reinvestment', 'High interest rates', 'Large initial amount'], correct: 0 },
          { q: 'What is Rule of 72?', options: ['Formula to double investment', 'Tax rule', 'Trading rule'], correct: 0 }
        ]
      },
      {
        id: 'inv3',
        title: 'Lecture 3: Asset Allocation',
        videoUrl: 'https://www.youtube.com/watch?v=8g8nJ8Q4Q9k',
        quizQuestions: [
          { q: 'What is asset allocation?', options: ['Distributing investments across asset classes', 'Buying one stock', 'Timing the market'], correct: 0 },
          { q: 'What are main asset classes?', options: ['Stocks, bonds, cash', 'Only stocks', 'Only bonds'], correct: 0 }
        ]
      },
      {
        id: 'inv4',
        title: 'Lecture 4: Mutual Funds Explained',
        videoUrl: 'https://youtu.be/Yt4SLOLpYBA?si=3iclDb5jKmouTwap',
        quizQuestions: [
          { q: 'What is a mutual fund?', options: ['Pool of investments', 'Single stock', 'Bank account'], correct: 0 },
          { q: 'Who manages mutual funds?', options: ['Fund manager', 'Investor', 'Government'], correct: 0 }
        ]
      },
      {
        id: 'inv5',
        title: 'Lecture 5: SIP - Systematic Investment Plan',
        videoUrl: 'https://youtu.be/1DRq8N7SpYc?si=GAetri_82SZ25iPT',
        quizQuestions: [
          { q: 'What does SIP stand for?', options: ['Systematic Investment Plan', 'Simple Investment Plan', 'Stock Investment Plan'], correct: 0 },
          { q: 'What is the main benefit of SIP?', options: ['Rupee cost averaging', 'High returns', 'No risk'], correct: 0 }
        ]
      },
      {
        id: 'inv6',
        title: 'Lecture 6: SIP Calculator Tutorial',
        videoUrl: 'https://youtu.be/WbLDhi4DeGI?si=G2fRzH3kCLkWVzw5',
        quizQuestions: [
          { q: 'What does SIP calculator help with?', options: ['Future value estimation', 'Past performance', 'Risk analysis'], correct: 0 },
          { q: 'Which factor affects SIP returns most?', options: ['Time and amount', 'Market timing', 'Fund selection only'], correct: 0 }
        ]
      }
    ]
  },
  {
    id: 'mutual-etfs',
    title: 'Mutual Funds & ETFs',
    icon: '📊',
    description: 'Deep dive into mutual funds, ETFs, and investment vehicles.',
    lectures: [
      {
        id: 'me1',
        title: 'Lecture 1: Indexes vs Mutual Funds vs ETFs Explained',
        videoUrl: 'https://www.youtube.com/watch?v=FrjPj98csxw',
        quizQuestions: [
          { q: 'What is an index fund?', options: ['Fund tracking market index', 'Actively managed fund', 'Single stock investment'], correct: 0 },
          { q: 'Which is typically passively managed?', options: ['Index fund', 'Mutual fund', 'Hedge fund'], correct: 0 }
        ]
      },
      {
        id: 'me2',
        title: 'Lecture 2: Mutual Funds vs ETFs (Beginner-Friendly)',
        videoUrl: 'https://www.youtube.com/watch?v=ylj4QhSM2FQ',
        quizQuestions: [
          { q: 'What does ETF stand for?', options: ['Exchange Traded Fund', 'Equity Traded Fund', 'Electronic Transfer Fund'], correct: 0 },
          { q: 'Where are ETFs traded?', options: ['Stock exchange', 'Mutual fund house', 'Bank'], correct: 0 }
        ]
      },
      {
        id: 'me3',
        title: 'Lecture 3: Index Funds, Mutual Funds & ETFs Explained',
        videoUrl: 'https://www.youtube.com/watch?v=DUL6cLZfmEM',
        quizQuestions: [
          { q: 'Which has lowest expense ratio typically?', options: ['Index fund', 'Active mutual fund', 'ETF'], correct: 0 },
          { q: 'What is expense ratio?', options: ['Annual operating cost', 'Management fee only', 'Trading commission'], correct: 0 }
        ]
      },
      {
        id: 'me4',
        title: 'Lecture 4: ETFs vs Mutual Funds Beginner Breakdown',
        videoUrl: 'https://www.youtube.com/watch?v=SdvsIrytdyo',
        quizQuestions: [
          { q: 'When can you trade ETFs?', options: ['During market hours', 'Once daily', 'Only at end of month'], correct: 0 },
          { q: 'When are mutual funds priced?', options: ['End of day NAV', 'Real-time', 'Opening price'], correct: 0 }
        ]
      },
      {
        id: 'me5',
        title: 'Lecture 5: ETF Vs Mutual Fund (Expense Ratio)',
        videoUrl: 'https://www.youtube.com/watch?v=iYDs1oSdJ6k',
        quizQuestions: [
          { q: 'What is typical ETF expense ratio?', options: ['0.1-0.5%', '1-2%', '2-3%'], correct: 0 },
          { q: 'What is typical mutual fund expense ratio?', options: ['0.5-2%', '0.01-0.1%', '3-5%'], correct: 0 }
        ]
      },
      {
        id: 'me6',
        title: 'Lecture 6: Index Fund vs Mutual Fund vs ETF – Which is Best?',
        videoUrl: 'https://www.youtube.com/watch?v=hl3F2_36Mh4',
        quizQuestions: [
          { q: 'Which offers most diversification?', options: ['Index fund', 'Single stock', 'Sector ETF'], correct: 0 },
          { q: 'Which is best for frequent trading?', options: ['ETF', 'Mutual fund', 'Index fund'], correct: 0 }
        ]
      }
    ]
  },
  {
    id: 'intermediate',
    title: 'Intermediate',
    icon: '📈',
    description: 'Technical analysis and trading strategies.',
    lectures: [
      {
        id: 'i1',
        title: 'Lecture 1: How the Economic Machine Works',
        videoUrl: 'https://www.youtube.com/watch?v=PHe0bXAIuk0',
        quizQuestions: [
          { q: 'What drives economic cycles according to Ray Dalio?', options: ['Credit cycles', 'Government policies', 'Technology'], correct: 0 },
          { q: 'What are the three main economic forces?', options: ['Productivity growth, short-term debt cycle, long-term debt cycle', 'Supply, demand, price', 'Inflation, deflation, stability'], correct: 0 }
        ]
      },
      {
        id: 'i2',
        title: 'Lecture 2: Moving Averages Secrets',
        videoUrl: 'https://www.youtube.com/watch?v=cSWC2WwbhHE',
        quizQuestions: [
          { q: 'What is a moving average?', options: ['Average price over time period', 'Current price', 'Future price prediction'], correct: 0 },
          { q: 'What is the difference between SMA and EMA?', options: ['Simple vs Exponential weighting', 'Short vs Long term', 'Fast vs Slow'], correct: 0 }
        ]
      },
      {
        id: 'i3',
        title: 'Lecture 3: Technical Indicators',
        videoUrl: 'https://youtu.be/T-nmNeW8AM4?si=xZY4lWWmF9A9kLmi',
        quizQuestions: [
          { q: 'What does RSI measure?', options: ['Momentum', 'Volume', 'Price'], correct: 0 },
          { q: 'What is a moving average?', options: ['Average price over time', 'Current price', 'Future price'], correct: 0 }
        ]
      },
      {
        id: 'i4',
        title: 'Lecture 4: Trading Psychology',
        videoUrl: 'https://youtu.be/TmmbgvDMLdQ?si=2OajJRdr0DVWLUV8',
        quizQuestions: [
          { q: 'What is fear in trading?', options: ['Emotional response to losses', 'Market analysis', 'Trading strategy'], correct: 0 },
          { q: 'What is greed in trading?', options: ['Desire for excessive profits', 'Risk management', 'Technical analysis'], correct: 0 }
        ]
      }
    ]
  },
  {
    id: 'advanced',
    title: 'Advanced',
    icon: '🎯',
    description: 'Advanced strategies and platforms.',
    lectures: [
      {
        id: 'a1',
        title: 'Lecture 1: Zerodha Varsity Complete Guide',
        videoUrl: 'https://youtu.be/cIlMyk24uP4?si=bKMEwl3RSIiy72hq',
        quizQuestions: [
          { q: 'What is Zerodha?', options: ['Discount broker', 'Bank', 'Mutual fund'], correct: 0 },
          { q: 'What is Varsity?', options: ['Zerodha educational platform', 'Trading software', 'Market analysis tool'], correct: 0 }
        ]
      },
      {
        id: 'a2',
        title: 'Lecture 2: Options Trading Basics',
        videoUrl: 'https://www.youtube.com/watch?v=K8X_lhB8k7M',
        quizQuestions: [
          { q: 'What is a call option?', options: ['Right to buy', 'Right to sell', 'Obligation to buy'], correct: 0 },
          { q: 'What is premium in options?', options: ['Option price', 'Strike price', 'Market price'], correct: 0 }
        ]
      },
      {
        id: 'a3',
        title: 'Lecture 3: Futures Trading Explained',
        videoUrl: 'https://www.youtube.com/watch?v=J9cU_nBj9iE',
        quizQuestions: [
          { q: 'What is a futures contract?', options: ['Agreement to buy/sell future', 'Current transaction', 'Historical data'], correct: 0 },
          { q: 'What is margin in futures?', options: ['Security deposit', 'Full payment', 'Profit amount'], correct: 0 }
        ]
      },
      {
        id: 'a4',
        title: 'Lecture 4: Advanced Trading Strategies',
        videoUrl: 'https://youtu.be/tHxwyWnNu0c?si=A4hxZ4t3XHbcVjJf',
        quizQuestions: [
          { q: 'What is position sizing?', options: ['Determining trade size', 'Market timing', 'Stock selection'], correct: 0 },
          { q: 'What is risk-reward ratio?', options: ['Potential profit vs loss ratio', 'Success rate', 'Market volatility'], correct: 0 }
        ]
      },
      {
        id: 'a5',
        title: 'Lecture 5: Algorithmic Trading Introduction',
        videoUrl: 'https://www.youtube.com/watch?v=QKz1n3r4Q9Y',
        quizQuestions: [
          { q: 'What is algorithmic trading?', options: ['Automated trading', 'Manual trading', 'Random trading'], correct: 0 },
          { q: 'What is backtesting?', options: ['Testing strategy on historical data', 'Live trading', 'Market prediction'], correct: 0 }
        ]
      },
      {
        id: 'a6',
        title: 'Lecture 6: Portfolio Management',
        videoUrl: 'https://www.youtube.com/watch?v=9LXq3j3i4kP',
        quizQuestions: [
          { q: 'What is portfolio rebalancing?', options: ['Adjusting asset allocation', 'Buying new stocks', 'Selling everything'], correct: 0 },
          { q: 'What is diversification?', options: ['Spreading investments', 'Single stock focus', 'Market timing'], correct: 0 }
        ]
      }
    ]
  }
];

const FundamentalsPage = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedModules, setExpandedModules] = useState({});
  const [completedLectures, setCompletedLectures] = useState({});
  const [videoCompleted, setVideoCompleted] = useState({});
  const [quizMode, setQuizMode] = useState(null);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizResult, setQuizResult] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('fundamentalsProgress');
    if (saved) setCompletedLectures(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('fundamentalsProgress', JSON.stringify(completedLectures));
  }, [completedLectures]);

  const toggleModule = (moduleId) => {
    setExpandedModules((prev) => ({ ...prev, [moduleId]: !prev[moduleId] }));
  };

  const markVideoCompleted = (lectureId) => {
    console.log('Marking video completed:', lectureId);
    setVideoCompleted((prev) => ({ ...prev, [lectureId]: true }));
    // Mark lecture as completed immediately when video is done
    markLectureCompleted(lectureId);
  };

  const markLectureCompleted = (lectureId) => {
    console.log('Marking lecture completed:', lectureId);
    setCompletedLectures((prev) => {
      const updated = { ...prev, [lectureId]: true };
      console.log('Updated completedLectures:', updated);
      return updated;
    });
  };

  const startQuiz = (lecture) => {
    setQuizMode(lecture);
    setQuizAnswers({});
    setQuizResult(null);
  };

  const submitQuiz = () => {
    const lecture = quizMode;
    const correct = lecture.quizQuestions.reduce((acc, q, i) => acc + (quizAnswers[i] === q.correct ? 1 : 0), 0);
    const passed = correct >= Math.ceil(lecture.quizQuestions.length * 0.7);
    setQuizResult({ correct, total: lecture.quizQuestions.length, passed });
    if (passed) markLectureCompleted(lecture.id);
  };

  const totalLectures = mockModules.flatMap((m) => m.lectures).length;
  const completedCount = Object.keys(completedLectures).filter((k) => completedLectures[k]).length;
  const progressPercent = totalLectures > 0 ? (completedCount / totalLectures) * 100 : 0;
  console.log('Progress:', { completedCount, totalLectures, progressPercent, completedLectures });

  return (
    <div style={{ minHeight: '100vh', background: '#FAFAFA', fontFamily: 'system-ui, -apple-system, sans-serif', color: '#333' }}>
      {/* Header */}
      <header style={{ background: 'white', padding: '1rem 2rem', borderBottom: '1px solid #E5E5E5', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', color: '#666' }}>
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
          <h1 style={{ fontSize: '1.25rem', fontWeight: '500', color: '#333', margin: 0 }}>Fundamentals</h1>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ cursor: 'pointer', color: '#666' }}>🔍</span>
          <span style={{ cursor: 'pointer', color: '#666' }}>🔔</span>
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#F0F0F0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: '14px' }}>👤</span>
          </div>
        </div>
      </header>

      <div style={{ padding: '2rem', maxWidth: '900px', margin: '0 auto' }}>
        {/* Progress Bar */}
        <div style={{ background: 'white', padding: '1.5rem', marginBottom: '2rem', border: '1px solid #E5E5E5', borderRadius: '8px' }}>
          <h2 style={{ fontSize: '1rem', fontWeight: '500', marginBottom: '1rem', color: '#333' }}>Your Progress</h2>
          <div style={{ background: '#E5E5E5', borderRadius: '4px', height: '8px', overflow: 'hidden' }}>
            <div style={{ background: '#333', height: '100%', width: `${progressPercent}%`, transition: 'width 0.3s ease' }} />
          </div>
          <p style={{ marginTop: '0.5rem', fontSize: '0.875rem', color: '#666' }}>{completedCount} of {totalLectures} lectures completed</p>
        </div>

        {/* Modules */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {mockModules.map((module) => (
            <div key={module.id} style={{ background: 'white', border: '1px solid #E5E5E5', borderRadius: '8px' }}>
              <div
                onClick={() => toggleModule(module.id)}
                style={{ padding: '1rem 1.5rem', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span style={{ fontSize: '1.25rem' }}>{module.icon}</span>
                  <div>
                    <h3 style={{ fontSize: '1rem', fontWeight: '500', margin: 0, color: '#333' }}>{module.title}</h3>
                    <p style={{ margin: '0.25rem 0 0 0', fontSize: '0.875rem', color: '#666' }}>{module.description}</p>
                  </div>
                </div>
                <span style={{ color: '#999', fontSize: '1rem' }}>{expandedModules[module.id] ? '−' : '+'}</span>
              </div>

              {expandedModules[module.id] && (
                <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid #E5E5E5', background: '#FAFAFA' }}>
                  {module.lectures.map((lecture) => (
                    <div key={lecture.id} style={{ padding: '1rem', borderBottom: '1px solid #E5E5E5', marginBottom: '0' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                        <h4 style={{ margin: 0, fontSize: '0.9rem', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#333' }}>
                          {completedLectures[lecture.id] && <span style={{ color: '#333' }}>✓</span>}
                          {lecture.title}
                        </h4>
                      </div>
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <a
                          href={lecture.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ padding: '0.5rem 1rem', background: '#333', color: 'white', borderRadius: '4px', textDecoration: 'none', fontSize: '0.75rem' }}
                        >
                          📹 Watch
                        </a>
                        {!videoCompleted[lecture.id] ? (
                          <button
                            onClick={() => markVideoCompleted(lecture.id)}
                            style={{ padding: '0.5rem 1rem', background: '#666', color: 'white', border: 'none', borderRadius: '4px', fontSize: '0.75rem', cursor: 'pointer' }}
                          >
                            Mark Complete
                          </button>
                        ) : (
                          <button
                            onClick={() => startQuiz(lecture)}
                            style={{ padding: '0.5rem 1rem', background: '#555', color: 'white', border: 'none', borderRadius: '4px', fontSize: '0.75rem', cursor: 'pointer' }}
                          >
                            📝 Quiz
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Quiz Modal */}
      {quizMode && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: 'white', borderRadius: '8px', padding: '2rem', maxWidth: '480px', width: '90%', maxHeight: '80vh', overflowY: 'auto', border: '1px solid #E5E5E5' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: '500', marginBottom: '1.5rem', color: '#333' }}>Quiz: {quizMode.title}</h3>
            {!quizResult ? (
              <>
                {quizMode.quizQuestions.map((q, i) => (
                  <div key={i} style={{ marginBottom: '1.5rem' }}>
                    <p style={{ fontWeight: '500', marginBottom: '0.75rem', color: '#333' }}>{i + 1}. {q.q}</p>
                    {q.options.map((opt, j) => (
                      <label key={j} style={{ display: 'block', marginBottom: '0.5rem', cursor: 'pointer', color: '#333' }}>
                        <input
                          type="radio"
                          name={`q${i}`}
                          checked={quizAnswers[i] === j}
                          onChange={() => setQuizAnswers((prev) => ({ ...prev, [i]: j }))}
                          style={{ marginRight: '0.5rem' }}
                        />
                        {opt}
                      </label>
                    ))}
                  </div>
                ))}
                <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
                  <button onClick={() => setQuizMode(null)} style={{ padding: '0.5rem 1rem', background: '#F0F0F0', color: '#333', border: '1px solid #E5E5E5', borderRadius: '4px', cursor: 'pointer' }}>
                    Cancel
                  </button>
                  <button onClick={submitQuiz} style={{ padding: '0.5rem 1rem', background: '#333', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                    Submit
                  </button>
                </div>
              </>
            ) : (
              <div style={{ textAlign: 'center' }}>
                <span style={{ fontSize: '2.5rem', marginBottom: '1rem', display: 'block' }}>
                  {quizResult.passed ? '✓' : '✗'}
                </span>
                <h4 style={{ fontSize: '1rem', fontWeight: '500', marginBottom: '0.5rem', color: '#333' }}>
                  {quizResult.passed ? 'Quiz Passed' : 'Quiz Failed'}
                </h4>
                <p style={{ color: '#666', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
                  You got {quizResult.correct} out of {quizResult.total} correct.
                </p>
                <button onClick={() => setQuizMode(null)} style={{ padding: '0.5rem 1rem', background: '#333', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default FundamentalsPage;
