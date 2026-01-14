# API & Data Structure Reference

## Widget Data Structures

### Weather Widget Data
```javascript
{
  temp: number,           // Temperature in Fahrenheit
  condition: string,      // Weather condition (e.g., "Partly Cloudy")
  humidity: number,       // Humidity percentage (0-100)
  windSpeed: number,      // Wind speed in mph
  location: string        // Location name
}
```

**Example**:
```javascript
{
  temp: 72,
  condition: 'Partly Cloudy',
  humidity: 65,
  windSpeed: 12,
  location: 'San Francisco, CA'
}
```

**Real API Integration**:
```javascript
// OpenWeatherMap API
const response = await fetch(
  `https://api.openweathermap.org/data/2.5/weather?q=San Francisco&appid=${API_KEY}&units=imperial`
);
const data = await response.json();
```

### News Widget Data
```javascript
[
  {
    id: number,           // Unique identifier
    title: string,        // Article headline
    source: string,       // News source name
    timestamp: string     // Relative time (e.g., "2 hours ago")
  }
]
```

**Example**:
```javascript
[
  {
    id: 1,
    title: 'React 19 Released with New Features',
    source: 'Tech News Daily',
    timestamp: '2 hours ago'
  },
  {
    id: 2,
    title: 'Accessibility Standards Update for 2025',
    source: 'Web Standards Forum',
    timestamp: '5 hours ago'
  }
]
```

**Real API Integration**:
```javascript
// NewsAPI
const response = await fetch(
  `https://newsapi.org/v2/top-headlines?country=us&apiKey=${API_KEY}`
);
const data = await response.json();
// Returns: { articles: [...], totalResults: number }
```

### Stocks Widget Data
```javascript
[
  {
    id: number,           // Unique identifier
    symbol: string,       // Stock ticker symbol (e.g., "AAPL")
    name: string,         // Company name
    price: number,        // Current price in USD
    change: number,       // Price change amount
    changePercent: number // Percentage change (can be negative)
  }
]
```

**Example**:
```javascript
[
  {
    id: 1,
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 189.95,
    change: 2.45,
    changePercent: 1.31
  },
  {
    id: 2,
    symbol: 'GOOGL',
    name: 'Alphabet Inc.',
    price: 172.84,
    change: -1.23,
    changePercent: -0.71
  }
]
```

**Real API Integration**:
```javascript
// Alpha Vantage API
const response = await fetch(
  `https://www.alphavantage.co/query?function=QUOTE&symbol=AAPL&apikey=${API_KEY}`
);
const data = await response.json();
// Returns: { "Global Quote": { "05. price": "...", "09. change": "...", ... } }
```

## Component Interfaces

### Dashboard Component Props
```typescript
interface DashboardProps {
  // No required props - component is self-contained
}
```

### Widget Component Props
```typescript
interface WidgetProps {
  isDragging: boolean  // Whether widget is currently being dragged
}
```

### Custom Hook Interfaces

#### useLocalStorage
```typescript
function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((val: T) => T)) => void]
```

**Usage**:
```javascript
const [value, setValue] = useLocalStorage('key', defaultValue);
setValue(newValue);  // Direct assignment
setValue(prev => ({ ...prev, field: newField }));  // Functional update
```

#### useLazyLoad
```typescript
function useLazyLoad(
  ref: React.RefObject<HTMLElement>,
  options?: IntersectionObserverInit
): boolean
```

**Options**:
```typescript
interface IntersectionObserverInit {
  threshold?: number | number[];  // 0 to 1 (default: 0.1)
  root?: Element | null;          // Container element
  rootMargin?: string;            // "10px" or "10px 20px" etc.
}
```

**Usage**:
```javascript
const ref = useRef(null);
const isVisible = useLazyLoad(ref, { threshold: 0.2 });

useEffect(() => {
  if (isVisible) {
    // Load data when visible
  }
}, [isVisible]);
```

## State Management

### Dashboard Widget Order State
```javascript
// Persisted to localStorage as 'dashboard-widget-order'
['weather', 'news', 'stocks']
```

**Updates**:
```javascript
// Drag-and-drop reorder
setWidgetOrder(newOrder);

// Keyboard reorder
const newOrder = Array.from(widgetOrder);
[newOrder[indexA], newOrder[indexB]] = [newOrder[indexB], newOrder[indexA]];
setWidgetOrder(newOrder);
```

### Widget Visibility State (Intersection Observer)
```javascript
// Per widget
const isVisible = useLazyLoad(ref);

// Only loads data when isVisible becomes true
useEffect(() => {
  if (!isVisible || data) return;
  fetchData();
}, [isVisible]);
```

## API Response Transformation

### Transform News API Response
```javascript
// Raw NewsAPI response
{
  articles: [
    {
      title: "...",
      source: { name: "..." },
      publishedAt: "2024-01-14T10:30:00Z"
    }
  ]
}

// Transform to widget format
const transformNewsData = (articles) =>
  articles.slice(0, 3).map((article, index) => ({
    id: index + 1,
    title: article.title,
    source: article.source.name,
    timestamp: formatTimeAgo(article.publishedAt)
  }));
```

### Transform Stocks API Response
```javascript
// Raw Alpha Vantage response
{
  "Global Quote": {
    "01. symbol": "AAPL",
    "02. open": "189.5",
    "05. price": "189.95",
    "09. change": "2.45",
    "10. change percent": "1.31%"
  }
}

// Transform to widget format
const transformStockData = (quoteData) => ({
  id: 1,
  symbol: quoteData['01. symbol'],
  name: getCompanyName(quoteData['01. symbol']),
  price: parseFloat(quoteData['05. price']),
  change: parseFloat(quoteData['09. change']),
  changePercent: parseFloat(quoteData['10. change percent'])
});
```

### Transform Weather API Response
```javascript
// Raw OpenWeatherMap response
{
  main: {
    temp: 22.5,
    humidity: 65
  },
  weather: [
    { main: "Clouds", description: "partly cloudy" }
  ],
  wind: { speed: 5.4 },
  name: "San Francisco"
}

// Transform to widget format
const transformWeatherData = (data) => ({
  temp: Math.round(data.main.temp),
  condition: data.weather[0].main,
  humidity: data.main.humidity,
  windSpeed: Math.round(data.wind.speed * 2.237),  // m/s to mph
  location: data.name
});
```

## Error Handling

### Widget Error States
```javascript
// Display placeholder for missing data
{
  isLoading ? (
    <div className="widget-loading">Loading...</div>
  ) : data ? (
    <div className="widget-content">{/* render data */}</div>
  ) : (
    <div className="widget-placeholder">No data available</div>
  )
}
```

### API Error Handling
```javascript
useEffect(() => {
  if (!isVisible) return;

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(apiUrl);
      
      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }
      
      const data = await response.json();
      setData(data);
    } catch (error) {
      console.error('Data fetch error:', error);
      setData(null);  // Will display placeholder
    } finally {
      setIsLoading(false);
    }
  };

  fetchData();
}, [isVisible]);
```

## Mock Data Generation

### Generate Mock Weather
```javascript
const getMockWeather = () => ({
  temp: Math.floor(Math.random() * 30 + 50),  // 50-80°F
  condition: ['Sunny', 'Cloudy', 'Rainy', 'Partly Cloudy'][
    Math.floor(Math.random() * 4)
  ],
  humidity: Math.floor(Math.random() * 40 + 30),  // 30-70%
  windSpeed: Math.floor(Math.random() * 20 + 5),  // 5-25 mph
  location: 'San Francisco, CA'
});
```

### Generate Mock News
```javascript
const getMockNews = () => [
  {
    id: 1,
    title: 'React 19 Released',
    source: 'Tech News',
    timestamp: '2 hours ago'
  },
  // ... more articles
];
```

### Generate Mock Stocks
```javascript
const getMockStocks = () => [
  {
    id: 1,
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 189.95 + Math.random() * 10,
    change: Math.random() * 5 - 2.5,
    changePercent: (Math.random() * 2 - 1).toFixed(2)
  },
  // ... more stocks
];
```

## Environment Variables

### Required for Real APIs
```
REACT_APP_WEATHER_API=your_openweather_api_key
REACT_APP_NEWS_API=your_newsapi_api_key
REACT_APP_STOCKS_API=your_alphavantage_api_key
```

### Optional for Development
```
REACT_APP_ENV=development|production
REACT_APP_DEBUG=true|false
REACT_APP_API_TIMEOUT=5000  // ms
```

## Performance Metrics

### Bundle Size
- React: ~40KB (gzipped)
- React Beautiful DND: ~20KB (gzipped)
- App Code: ~30KB (gzipped)
- **Total: ~200KB (gzipped)**

### Load Times
- Initial Paint: ~500ms
- Interactive: ~1200ms
- Widget Load: ~1000ms (simulated)

### Network Requests
- Initial Page Load: 1 HTML + CSS
- Lazy Widget Load: Only when visible
- Per-Widget Data: ~1-2 API calls

## Testing Data

### Unit Test Fixtures
```javascript
export const mockWeatherData = {
  temp: 72,
  condition: 'Sunny',
  humidity: 65,
  windSpeed: 10,
  location: 'Test City'
};

export const mockNewsData = [
  {
    id: 1,
    title: 'Test Article',
    source: 'Test Source',
    timestamp: '1 hour ago'
  }
];
```

### Integration Test Data
```javascript
const mockLocalStorage = {
  'dashboard-widget-order': JSON.stringify(['weather', 'news', 'stocks'])
};
```

## Deployment Checklist

### Environment Setup
- [ ] API keys configured
- [ ] CORS headers configured
- [ ] Rate limiting set up
- [ ] Error monitoring enabled

### Performance
- [ ] Bundle size < 500KB gzipped
- [ ] API response time < 2 seconds
- [ ] No memory leaks
- [ ] Proper caching configured

### Monitoring
- [ ] Error tracking (Sentry, etc.)
- [ ] Performance monitoring
- [ ] User analytics
- [ ] API usage monitoring

## References

- [OpenWeatherMap API](https://openweathermap.org/api)
- [NewsAPI Documentation](https://newsapi.org/)
- [Alpha Vantage API](https://www.alphavantage.co/)
- [REST API Best Practices](https://restfulapi.net/)
