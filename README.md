# Accessible Dashboard with Draggable Widgets

A modern, fully accessible React dashboard featuring three widgets (Weather, News, Stocks) with drag-and-drop reordering, persistent layout storage, and comprehensive keyboard navigation support.

## Features

### 🎯 Core Functionality
- **3 Interactive Widgets**: Weather, News, and Stocks
- **Drag-and-Drop Reordering**: Seamlessly reorder widgets using mouse or keyboard
- **Persistent Layout**: Widget positions are saved to localStorage and restored on page reload
- **Lazy Loading**: Widgets load data only when they become visible (Intersection Observer API)
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

### ♿ Accessibility Features
- **WCAG 2.1 Level AA Compliant**
- **Keyboard Navigation**:
  - `Tab`: Navigate between widgets
  - `Enter/Space`: Select widget for reordering
  - `Arrow Keys`: Move selected widget up/down
  - `Escape`: Cancel reordering
- **Screen Reader Support**: Full ARIA labels and live regions for announcements
- **Focus Management**: Clear visual focus indicators (3px outline)
- **Semantic HTML**: Proper heading hierarchy, landmarks, and ARIA roles
- **Color Contrast**: WCAG AA compliant text contrast ratios
- **Dark Mode Support**: Automatic dark mode detection and styling

### 🚀 Performance
- **Lazy Loading**: Widgets use Intersection Observer to load data only when visible
- **Optimized Rendering**: React best practices for efficient re-renders
- **CSS Grid Layout**: Hardware-accelerated layout system
- **Smooth Animations**: CSS transitions for drag-and-drop feedback

## Installation & Setup

### Prerequisites
- Node.js 14+ or higher
- npm or yarn package manager

### Quick Start

1. **Install dependencies**:
```bash
npm install
```

2. **Start the development server**:
```bash
npm start
```

The application will open at `http://localhost:3000`

3. **Build for production**:
```bash
npm run build
```

## Usage

### Mouse Interactions
- **Drag widgets**: Click and drag any widget to reorder the dashboard
- **Visual feedback**: Widgets show opacity and shadow changes during drag
- **Drop zones**: Widgets snap into grid positions automatically

### Keyboard Interactions

1. **Navigate**: Use `Tab` to focus on different widgets
2. **Select**: Press `Enter` or `Space` to enter reordering mode
3. **Move**: Use `Arrow Up/Down` or `Arrow Left/Right` to move the widget
4. **Cancel**: Press `Escape` to exit reordering without changes

### Layout Persistence

Widget positions are automatically saved to `localStorage` under the key `dashboard-widget-order`. The layout persists across page refreshes, browser restarts, and tab closures.

## Project Structure

```
src/
├── components/
│   ├── Dashboard.js          # Main dashboard with drag-and-drop
│   ├── WeatherWidget.js      # Weather widget component
│   ├── NewsWidget.js         # News widget component
│   └── StocksWidget.js       # Stocks widget component
├── hooks/
│   ├── useLocalStorage.js    # Custom localStorage hook
│   └── useLazyLoad.js        # Custom lazy loading hook
├── styles/
│   ├── index.css             # Global styles
│   ├── Dashboard.css         # Dashboard styles
│   └── Widget.css            # Widget styles
├── index.js                  # React entry point
└── public/
    └── index.html            # HTML template
```

## Component Overview

### Dashboard Component
Main container that manages:
- Widget ordering with localStorage persistence
- Drag-and-drop functionality
- Keyboard navigation
- Screen reader announcements
- Grid layout

### Widget Components

Each widget (Weather, News, Stocks) includes:
- **Lazy Loading**: Data loads only when visible
- **Loading States**: Shows feedback during data fetch
- **Accessibility**: Full ARIA labels and semantic HTML
- **Error Handling**: Graceful fallback for missing data

#### WeatherWidget
Displays temperature, location, humidity, and wind speed

#### NewsWidget
Shows top 3 news articles with source and timestamp

#### StocksWidget
Presents stock symbols, prices, and color-coded changes

## Custom Hooks

### useLocalStorage(key, initialValue)
Provides localStorage integration with React state.

```javascript
const [widgets, setWidgets] = useLocalStorage('widgets', defaultWidgets);
```

Features:
- SSR safe
- Automatic JSON serialization
- Error handling

### useLazyLoad(ref, options)
Implements Intersection Observer for lazy loading.

```javascript
const isVisible = useLazyLoad(ref, { threshold: 0.1 });
```

## Accessibility Compliance

### WCAG 2.1 Level AA
- Keyboard navigable
- Screen reader compatible
- Color contrast ratios
- Focus indicators
- Semantic HTML

### ARIA Implementation
- `role="main"` for dashboard
- `role="region"` for widgets
- `aria-label` for descriptive text
- `aria-live="polite"` for announcements

### Keyboard Support
- Full Tab navigation
- Arrow key reordering
- Enter/Space activation
- Escape cancellation

### Focus Management
- Clear focus indicators (3px outline)
- Logical tab order
- Focus restoration after actions

## Styling Features

- **CSS Grid**: Responsive multi-column layout
- **CSS Gradients**: Beautiful visual design
- **CSS Transitions**: Smooth animations
- **Dark Mode**: Auto-detected `prefers-color-scheme`
- **Responsive**: Mobile, tablet, and desktop support

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Mobile)

## Performance

- Lazy loading reduces initial load time
- Intersection Observer API for efficient visibility detection
- CSS Grid for hardware-accelerated layout
- Optimized React rendering

## Development

### Run tests:
```bash
npm test
```

### Build for production:
```bash
npm run build
```

## Troubleshooting

### Widgets not loading data
- Check browser console for errors
- Verify Intersection Observer support
- Inspect widget visibility

### Layout not persisting
- Check localStorage is enabled
- Clear browser cache
- Verify JSON in console: `localStorage.getItem('dashboard-widget-order')`

### Keyboard navigation not working
- Ensure focus is on dashboard
- Verify JavaScript is enabled
- Check for focus-stealing elements

## Future Enhancements

- [ ] Real API integration (OpenWeatherMap, NewsAPI)
- [ ] Widget customization options
- [ ] Add/remove widgets dynamically
- [ ] Dashboard sharing
- [ ] Real-time updates
- [ ] PDF export

## License

MIT - Feel free to use and modify

## Support

For issues or questions:
- Check the troubleshooting section
- Review accessibility guidelines at [WCAG 2.1](https://www.w3.org/WAI/WCAG21/quickref/)
- Check browser DevTools console for errors
