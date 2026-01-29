# Mutual Funds Dashboard

A React-based web application for displaying mutual funds data with API key authentication.

## Features

- **API Key Authentication**: Secure API key input with show/hide functionality
- **Real-time Data Display**: Shows mutual funds NAV, returns, and performance metrics
- **Search Functionality**: Filter funds by name or category
- **Responsive Design**: Mobile-friendly interface with modern styling
- **Interactive Cards**: Hover effects and smooth animations
- **Statistics Dashboard**: Overview cards showing key metrics

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd hackkk
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open in your browser at `http://localhost:3000`.

## Usage

1. **Enter API Key**: On the initial screen, enter your mutual funds API key
2. **View Dashboard**: Browse through available mutual funds with detailed information
3. **Search Funds**: Use the search bar to filter funds by name or category
4. **Configure API**: Click the "Configure API" button to update your API key

## API Integration

Currently, the application uses sample data. To integrate with a real mutual funds API:

1. Replace the `fetchFundsData` function in `src/App.js` with your actual API endpoint
2. Update the data structure to match your API response format
3. Add proper error handling for API failures

Example API integration:
```javascript
const fetchFundsData = async () => {
  setLoading(true);
  setError('');
  
  try {
    const response = await fetch('https://api.mutualfunds.com/v1/funds', {
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      }
    });
    
    if (!response.ok) {
      throw new Error('Failed to fetch data');
    }
    
    const data = await response.json();
    setFundsData(data.funds);
  } catch (err) {
    setError('Failed to fetch mutual funds data. Please check your API key and try again.');
  } finally {
    setLoading(false);
  }
};
```

## Styling

The application uses CSS custom properties for consistent theming:
- Primary color: Indigo (#6366f1)
- Success color: Green (#10b981)
- Warning color: Amber (#f59e0b)
- Error color: Red (#ef4444)

## Components

- **MutualFundsDashboard**: Main component handling API authentication and data display
- **FundCard**: Individual fund information card
- **Stats Cards**: Overview statistics display

## Technologies Used

- React 18
- Lucide React (icons)
- CSS3 with custom properties
- Modern JavaScript (ES6+)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.
