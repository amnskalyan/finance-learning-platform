# API Documentation

## Overview
The Finance Learning Platform API provides RESTful endpoints for user management, trading operations, learning modules, and market data. All API responses are in JSON format.

## Base URL
- **Development**: `http://localhost:5001/api`
- **Production**: `https://your-domain.com/api`

## Authentication
All API endpoints (except public ones) require JWT authentication:
```http
Authorization: Bearer <jwt_token>
```

## Response Format
### Success Response
```json
{
  "success": true,
  "data": {
    // Response data
  },
  "message": "Operation successful"
}
```

### Error Response
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Error description"
  }
}
```

## Rate Limiting
- **Limit**: 100 requests per 15 minutes per IP
- **Headers**: `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`

## Endpoints

### Authentication

#### Register User
```http
POST /auth/register
```

**Request Body:**
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user_id",
      "username": "john_doe",
      "email": "john@example.com",
      "balance": 100000
    },
    "token": "jwt_token_here"
  }
}
```

#### Login User
```http
POST /auth/login
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "securePassword123"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user_id",
      "username": "john_doe",
      "email": "john@example.com",
      "balance": 100000
    },
    "token": "jwt_token_here"
  }
}
```

#### Get User Profile
```http
GET /auth/profile
```

**Headers:**
```http
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user_id",
      "username": "john_doe",
      "email": "john@example.com",
      "balance": 100000,
      "holdings": [
        {
          "symbol": "RELIANCE",
          "quantity": 10,
          "avgPrice": 2850.75,
          "timestamp": "2024-01-01T00:00:00.000Z"
        }
      ],
      "tradingStats": {
        "totalTrades": 5,
        "winningTrades": 3,
        "totalProfit": 1500,
        "totalLoss": 500
      }
    }
  }
}
```

#### Logout User
```http
POST /auth/logout
```

**Headers:**
```http
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "success": true,
  "message": "Logged out successfully"
}
```

### Trading

#### Execute Trade
```http
POST /trading/execute
```

**Headers:**
```http
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "symbol": "RELIANCE",
  "quantity": 10,
  "price": 2850.75,
  "type": "buy",
  "orderType": "market",
  "limitPrice": null,
  "stopLoss": null,
  "takeProfit": null
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "trade": {
      "id": "trade_id",
      "symbol": "RELIANCE",
      "quantity": 10,
      "price": 2850.75,
      "type": "buy",
      "orderType": "market",
      "status": "executed",
      "timestamp": "2024-01-01T00:00:00.000Z"
    },
    "balance": 71492.5,
    "holdings": [
      {
        "symbol": "RELIANCE",
        "quantity": 10,
        "avgPrice": 2850.75,
        "timestamp": "2024-01-01T00:00:00.000Z"
      }
    ]
  }
}
```

#### Get Portfolio
```http
GET /trading/portfolio
```

**Headers:**
```http
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "holdings": [
      {
        "symbol": "RELIANCE",
        "quantity": 10,
        "avgPrice": 2850.75,
        "timestamp": "2024-01-01T00:00:00.000Z"
      },
      {
        "symbol": "TCS",
        "quantity": 5,
        "avgPrice": 3750.50,
        "timestamp": "2024-01-01T00:00:00.000Z"
      }
    ],
    "totalValue": 47525.5,
    "totalInvestment": 47525.5,
    "totalGainLoss": 0
  }
}
```

#### Get Trading Stats
```http
GET /trading/stats
```

**Headers:**
```http
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "totalTrades": 5,
    "winningTrades": 3,
    "totalProfit": 1500,
    "totalLoss": 500,
    "winRate": 60,
    "totalPL": 1000,
    "bestTrade": 500,
    "worstTrade": -200
  }
}
```

#### Get Transaction History
```http
GET /trading/history
```

**Headers:**
```http
Authorization: Bearer <jwt_token>
```

**Query Parameters:**
- `limit`: Number of transactions to return (default: 50)
- `offset`: Number of transactions to skip (default: 0)
- `type`: Filter by trade type (buy, sell, all)

**Response:**
```json
{
  "success": true,
  "data": {
    "transactions": [
      {
        "id": "trade_id",
        "symbol": "RELIANCE",
        "quantity": 10,
        "price": 2850.75,
        "type": "buy",
        "orderType": "market",
        "status": "executed",
        "timestamp": "2024-01-01T00:00:00.000Z"
      }
    ],
    "total": 5,
    "limit": 50,
    "offset": 0
  }
}
```

### Market Data

#### Search Stocks
```http
GET /market/search
```

**Headers:**
```http
Authorization: Bearer <jwt_token>
```

**Query Parameters:**
- `q`: Search query (stock symbol or company name)

**Response:**
```json
{
  "success": true,
  "data": {
    "results": [
      {
        "symbol": "RELIANCE",
        "name": "Reliance Industries",
        "price": 2850.75,
        "change": 1.2,
        "exchange": "NSE"
      },
      {
        "symbol": "TCS",
        "name": "Tata Consultancy Services",
        "price": 3750.50,
        "change": -0.8,
        "exchange": "NSE"
      }
    ]
  }
}
```

#### Get Stock Quote
```http
GET /market/quote
```

**Headers:**
```http
Authorization: Bearer <jwt_token>
```

**Query Parameters:**
- `symbol`: Stock symbol (e.g., RELIANCE)

**Response:**
```json
{
  "success": true,
  "data": {
    "symbol": "RELIANCE",
    "name": "Reliance Industries",
    "current": 2850.75,
    "change": 1.2,
    "changePercent": 0.04,
    "high": 2900,
    "low": 2800,
    "open": 2850,
    "prevClose": 2815,
    "volume": 1500000,
    "timestamp": 1640995200000
  }
}
```

#### Get Market Indices
```http
GET /market/indices
```

**Response:**
```json
{
  "success": true,
  "data": {
    "indices": [
      {
        "name": "NIFTY 50",
        "value": 17500.25,
        "change": 0.5,
        "changePercent": 0.03
      },
      {
        "name": "SENSEX",
        "value": 58500.75,
        "change": -0.2,
        "changePercent": -0.01
      }
    ]
  }
}
```

### Learning Modules

#### Get All Modules
```http
GET /learning/modules
```

**Headers:**
```http
Authorization: Bearer <jwt_token>
```

**Query Parameters:**
- `difficulty`: Filter by difficulty (beginner, intermediate, advanced)
- `tag`: Filter by tag

**Response:**
```json
{
  "success": true,
  "data": {
    "modules": [
      {
        "id": "module_id",
        "title": "Introduction to Stock Markets",
        "description": "Learn the basics of stock market operations",
        "difficulty": "beginner",
        "duration": 120,
        "tags": ["basics", "stocks", "introduction"],
        "prerequisites": [],
        "estimatedTime": "2 hours"
      }
    ]
  }
}
```

#### Get Module Details
```http
GET /learning/modules/:moduleId
```

**Headers:**
```http
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "module": {
      "id": "module_id",
      "title": "Introduction to Stock Markets",
      "description": "Learn the basics of stock market operations",
      "difficulty": "beginner",
      "duration": 120,
      "content": [
        {
          "type": "video",
          "title": "What is Stock Market?",
          "url": "video_url",
          "duration": 300
        },
        {
          "type": "text",
          "title": "Market Participants",
          "content": "Detailed text content...",
          "duration": 180
        }
      ],
      "quiz": [
        {
          "question": "What is a stock?",
          "options": [
            "A share of ownership in a company",
            "A type of bond",
            "A savings account",
            "An insurance policy"
          ],
          "correctAnswer": 0,
          "explanation": "A stock represents ownership in a company"
        }
      ]
    }
  }
}
```

#### Update Progress
```http
POST /learning/progress
```

**Headers:**
```http
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "moduleId": "module_id",
  "completed": true,
  "score": 85,
  "timeSpent": 120
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "progress": {
      "moduleId": "module_id",
      "completed": true,
      "score": 85,
      "timeSpent": 120,
      "completedAt": "2024-01-01T00:00:00.000Z"
    },
    "overallProgress": {
      "completedModules": 5,
      "totalModules": 20,
      "overallScore": 82,
      "currentStreak": 3
    }
  }
}
```

#### Get Quiz Questions
```http
GET /learning/quiz/:moduleId
```

**Headers:**
```http
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "quiz": [
      {
        "id": "question_id",
        "question": "What is a stock?",
        "options": [
          "A share of ownership in a company",
          "A type of bond",
          "A savings account",
          "An insurance policy"
        ],
        "correctAnswer": 0,
        "explanation": "A stock represents ownership in a company"
      }
    ]
  }
}
```

#### Submit Quiz Answers
```http
POST /learning/quiz/:moduleId/submit
```

**Headers:**
```http
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "answers": [
    {
      "questionId": "question_id",
      "answer": 0
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "score": 85,
    "correct": 4,
    "total": 5,
    "passed": true,
    "feedback": "Great job! You passed the quiz."
  }
}
```

### User Profile

#### Update Profile
```http
PUT /auth/profile
```

**Headers:**
```http
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "profile": {
    "firstName": "John",
    "lastName": "Doe",
    "avatar": "avatar_url",
    "bio": "Financial enthusiast"
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "user_id",
      "username": "john_doe",
      "email": "john@example.com",
      "profile": {
        "firstName": "John",
        "lastName": "Doe",
        "avatar": "avatar_url",
        "bio": "Financial enthusiast"
      }
    }
  }
}
```

#### Change Password
```http
PUT /auth/password
```

**Headers:**
```http
Authorization: Bearer <jwt_token>
```

**Request Body:**
```json
{
  "currentPassword": "oldPassword123",
  "newPassword": "newPassword456"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Password updated successfully"
}
```

### Analytics

#### Get User Analytics
```http
GET /analytics/user
```

**Headers:**
```http
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "learning": {
      "completedModules": 5,
      "totalModules": 20,
      "averageScore": 82,
      "timeSpent": 600,
      "currentStreak": 3
    },
    "trading": {
      "totalTrades": 10,
      "winRate": 60,
      "totalPL": 1000,
      "bestTrade": 500,
      "worstTrade": -200
    },
    "engagement": {
      "loginCount": 25,
      "lastLogin": "2024-01-01T00:00:00.000Z",
      "timeSpent": 1200
    }
  }
}
```

#### Get Platform Analytics
```http
GET /analytics/platform
```

**Headers:**
```http
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "users": {
      "total": 1000,
      "active": 750,
      "new": 50
    },
    "trading": {
      "totalTrades": 5000,
      "totalVolume": 10000000,
      "popularStocks": ["RELIANCE", "TCS", "HDFCBANK"]
    },
    "learning": {
      "modulesCompleted": 5000,
      "averageScore": 78,
      "popularModules": ["Introduction to Stocks", "Technical Analysis"]
    }
  }
}
```

## Error Codes

| Code | Description | HTTP Status |
|------|-------------|-------------|
| AUTH_001 | Invalid credentials | 401 |
| AUTH_002 | Token expired | 401 |
| AUTH_003 | Invalid token | 401 |
| AUTH_004 | Access denied | 403 |
| USER_001 | User not found | 404 |
| USER_002 | User already exists | 409 |
| TRADE_001 | Insufficient balance | 400 |
| TRADE_002 | Invalid order parameters | 400 |
| TRADE_003 | Market closed | 400 |
| MARKET_001 | Stock not found | 404 |
| MARKET_002 | Invalid symbol | 400 |
| LEARNING_001 | Module not found | 404 |
| LEARNING_002 | Quiz not available | 404 |
| RATE_001 | Rate limit exceeded | 429 |
| SERVER_001 | Internal server error | 500 |
| VALIDATION_001 | Invalid input data | 400 |

## WebSocket API

### Real-time Price Updates
Connect to WebSocket endpoint for real-time stock price updates:

```javascript
const ws = new WebSocket('ws://localhost:5001/ws');

// Subscribe to price updates
ws.send(JSON.stringify({
  type: 'subscribe',
  symbols: ['RELIANCE', 'TCS', 'HDFCBANK']
}));

// Receive price updates
ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  console.log('Price update:', data);
};
```

**Price Update Format:**
```json
{
  "type": "price_update",
  "symbol": "RELIANCE",
  "price": 2850.75,
  "change": 1.2,
  "changePercent": 0.04,
  "timestamp": 1640995200000
}
```

## SDK Examples

### JavaScript (Node.js)
```javascript
const FinanceAPI = require('finance-api-sdk');

const client = new FinanceAPI({
  baseURL: 'http://localhost:5001/api',
  apiKey: 'your-api-key'
});

// Login
const login = await client.auth.login({
  email: 'user@example.com',
  password: 'password'
});

// Execute trade
const trade = await client.trading.execute({
  symbol: 'RELIANCE',
  quantity: 10,
  price: 2850.75,
  type: 'buy'
});

// Get portfolio
const portfolio = await client.trading.getPortfolio();
```

### Python
```python
from finance_api import FinanceAPI

client = FinanceAPI(
    base_url='http://localhost:5001/api',
    api_key='your-api-key'
)

# Login
login = client.auth.login(
    email='user@example.com',
    password='password'
)

# Execute trade
trade = client.trading.execute(
    symbol='RELIANCE',
    quantity=10,
    price=2850.75,
    type='buy'
)

# Get portfolio
portfolio = client.trading.get_portfolio()
```

## Testing

### Postman Collection
Import the Postman collection from `docs/postman-collection.json` to test all endpoints.

### Example cURL Commands
```bash
# Login
curl -X POST http://localhost:5001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password"}'

# Get portfolio
curl -X GET http://localhost:5001/api/trading/portfolio \
  -H "Authorization: Bearer <token>"

# Execute trade
curl -X POST http://localhost:5001/api/trading/execute \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"symbol":"RELIANCE","quantity":10,"price":2850.75,"type":"buy"}'
```

## Changelog

### Version 1.0.0 (January 2024)
- Initial API release
- Authentication endpoints
- Trading operations
- Market data endpoints
- Learning modules
- User profile management

### Version 1.1.0 (Planned)
- WebSocket API for real-time updates
- Advanced analytics endpoints
- Social features API
- Mobile app API

## Support

For API support and questions:
- **Documentation**: https://docs.financelearning.com/api
- **Email**: api-support@financelearning.com
- **Issues**: https://github.com/your-repo/issues
- **Discord**: https://discord.gg/financelearning

---

**API Version**: 1.0.0  
**Last Updated**: January 2024  
**Next Update**: March 2024
