# Finance Learning Platform

A comprehensive financial education and trading simulator platform built with React and Node.js. This platform provides users with the knowledge and practical experience needed to understand financial markets, trading strategies, and investment management.

## 🚀 Features

### 📚 Learning Modules
- **Fundamentals of Finance**: Comprehensive courses covering basic financial concepts
- **Technical Analysis**: Chart patterns, indicators, and trading strategies  
- **Risk Management**: Portfolio diversification and risk assessment techniques
- **Market Psychology**: Understanding market sentiment and behavioral finance
- **Interactive Quizzes**: Test your knowledge after each module
- **Progress Tracking**: Monitor your learning journey with detailed analytics

### 💻 Trading Simulator
- **Real-time Stock Data**: Live prices using Alpha Vantage API
- **Practice Trading**: Buy/sell stocks with virtual money (₹100,000 starting balance)
- **Advanced Order Types**: Market, limit, stop-loss, and bracket orders
- **Position Sizing Calculator**: Risk-based position sizing
- **Trade Journal**: Track and analyze your trading decisions
- **Transaction History**: Complete record of all executed trades

### 📊 Portfolio Analysis
- **Real-time P&L Tracking**: Monitor profit/loss on your holdings
- **Performance Metrics**: Total investment, current value, returns
- **Holdings Breakdown**: Detailed view of your portfolio positions
- **Investment Insights**: AI-powered recommendations and risk analysis
- **Interactive Charts**: Visual representation of portfolio performance

### 🎯 Educational Features
- **Gamified Learning**: Earn badges and achievements
- **Streak Tracking**: Maintain consistent learning habits
- **Interactive Exercises**: Hands-on practice with real-world scenarios
- **Community Features**: Share insights and learn from others

## 🛠️ Technology Stack

### Frontend
- **React 18**: Modern UI framework with hooks
- **React Router**: Client-side routing
- **Tailwind CSS**: Utility-first CSS framework
- **Chart.js**: Interactive charts and visualizations
- **Lucide React**: Modern icon library

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database for user data
- **JWT**: Authentication and authorization
- **Alpha Vantage API**: Real-time stock market data

### Development Tools
- **Vite**: Fast development build tool
- **ESLint**: Code quality and style enforcement
- **Prettier**: Code formatting
- **Git**: Version control

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v16.0 or higher)
- **npm** (v8.0 or higher) or **yarn** (v1.22.0 or higher)
- **MongoDB** (v5.0 or higher) or MongoDB Atlas account
- **Git** for version control

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/finance-learning-platform.git
cd finance-learning-platform
```

### 2. Install Dependencies

#### Frontend
```bash
cd frontend
npm install
```

#### Backend
```bash
cd backend
npm install
```

### 3. Environment Setup

Create a `.env` file in the backend directory:
```env
# Database Configuration
MONGODB_URI=mongodb+srv://your-connection-string
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
PORT=5001
NODE_ENV=development

# API Keys
ALPHA_VANTAGE_API_KEY=your_alpha_vantage_api_key
GEMINI_API_KEY=your_gemini_api_key
```

### 4. Start the Application

#### Start Backend Server
```bash
cd backend
npm run dev
```

#### Start Frontend Development Server
```bash
cd frontend
npm run dev
```

### 5. Access the Application
- **Frontend**: http://localhost:5174
- **Backend API**: http://localhost:5001
- **API Documentation**: http://localhost:5001/api-docs

## 📁 Project Structure

```
finance-learning-platform/
├── frontend/                 # React frontend application
│   ├── public/               # Static assets
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   ├── pages/            # Page components
│   │   ├── services/         # API services
│   │   ├── hooks/            # Custom React hooks
│   │   └── utils/            # Utility functions
│   ├── package.json
│   └── vite.config.js
├── backend/                  # Node.js backend API
│   ├── models/              # MongoDB models
│   ├── routes/              # API routes
│   ├── middleware/          # Express middleware
│   ├── controllers/         # Route controllers
│   ├── services/            # Business logic services
│   └── server.js            # Main server file
├── hackinggg/                # Documentation folder
│   ├── README.md             # This file
│   ├── requirements.md       # System requirements
│   ├── srs.md               # Software Requirements Specification
│   └── api-documentation.md # API documentation
└── docs/                     # Additional documentation
```

## 🔧 API Endpoints

### Authentication
- `POST /api/users/register` - User registration
- `POST /api/users/login` - User login
- `GET /api/users/profile` - Get user profile

### Market Data
- `GET /api/market/search?q=query` - Search stocks
- `GET /api/market/quote?symbol=symbol` - Get stock quote

### Trading
- `POST /api/trading/execute` - Execute trade
- `GET /api/trading/portfolio` - Get user portfolio
- `GET /api/trading/stats` - Get trading statistics

### Learning
- `GET /api/learning/modules` - Get learning modules
- `POST /api/learning/progress` - Update learning progress
- `GET /api/learning/quiz/:moduleId` - Get quiz questions

## 🎯 Usage

### For Students
1. **Create an account** to track your progress
2. **Complete learning modules** in order
3. **Take quizzes** to test your knowledge
4. **Practice trading** with virtual money
5. **Analyze your portfolio** performance

### For Educators
1. **Monitor student progress** through the dashboard
2. **Create custom quizzes** and assessments
3. **Track trading performance** and learning outcomes
4. **Generate reports** for student evaluation

### For Traders
1. **Practice strategies** without real money
2. **Test technical analysis** techniques
3. **Develop risk management** skills
4. **Keep a trading journal** for improvement

## 🔐 Security Features

- **JWT Authentication**: Secure user authentication
- **Password Hashing**: Bcrypt for password security
- **API Rate Limiting**: Prevent abuse of API endpoints
- **Input Validation**: Comprehensive input sanitization
- **CORS Configuration**: Secure cross-origin requests
- **Environment Variables**: Secure configuration management

## 🧪 Testing

### Frontend Tests
```bash
cd frontend
npm run test
```

### Backend Tests
```bash
cd backend
npm run test
```

### Integration Tests
```bash
npm run test:integration
```

## 📊 Performance

### Frontend Optimization
- **Code Splitting**: Lazy loading of components
- **Image Optimization**: Compressed and optimized images
- **Bundle Analysis**: Optimized bundle sizes
- **Caching Strategy**: Efficient data caching

### Backend Performance
- **Database Indexing**: Optimized database queries
- **API Caching**: Redis for frequently accessed data
- **Connection Pooling**: Efficient database connections
- **Load Balancing**: Ready for production scaling

## 🚀 Deployment

### Frontend Deployment (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy the dist/ folder to your hosting provider
```

### Backend Deployment (Heroku/AWS)
```bash
cd backend
npm run build
# Deploy to your preferred hosting platform
```

### Environment Variables
Ensure all required environment variables are set in production:
- `MONGODB_URI`
- `JWT_SECRET`
- `ALPHA_VANTAGE_API_KEY`
- `GEMINI_API_KEY`

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **Commit your changes** (`git commit -m 'Add amazing feature'`)
4. **Push to the branch** (`git push origin feature/amazing-feature`)
5. **Open a Pull Request**

### Development Guidelines
- Follow the existing code style
- Add tests for new features
- Update documentation
- Ensure all tests pass

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Alpha Vantage** for providing real-time stock market data
- **Chart.js** for interactive charting capabilities
- **Tailwind CSS** for the utility-first CSS framework
- **React** for the modern frontend framework
- **Node.js** for the backend runtime environment

## 📞 Support

For support and questions:
- **Email**: support@financelearning.com
- **Documentation**: [Project Wiki](https://github.com/your-username/finance-learning-platform/wiki)
- **Issues**: [GitHub Issues](https://github.com/your-username/finance-learning-platform/issues)

## 🗺️ Roadmap

### Phase 1 (Current)
- ✅ Basic trading simulator
- ✅ Learning modules
- ✅ Portfolio analysis
- ✅ User authentication

### Phase 2 (Upcoming)
- 🔄 Advanced charting tools
- 🔄 Social trading features
- 🔄 Mobile application
- 🔄 AI-powered recommendations

### Phase 3 (Future)
- 📋 Options and futures trading
- 📋 Cryptocurrency integration
- 📋 Advanced analytics dashboard
- 📋 Multi-language support

---

**Happy Learning and Trading! 🚀📈**
