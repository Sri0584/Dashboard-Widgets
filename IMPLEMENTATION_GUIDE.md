# Dashboard Implementation Guide

## Overview
This document provides a detailed guide to the Accessible Dashboard with Draggable Widgets implementation.

## Architecture

### Component Hierarchy
```
App (index.js)
└── Dashboard
    ├── DragDropContext (react-beautiful-dnd)
    │   └── Droppable (dashboard-grid)
    │       ├── Draggable (widget-0)
    │       │   └── WidgetContainer
    │       │       └── WeatherWidget
    │       ├── Draggable (widget-1)
    │       │   └── WidgetContainer
    │       │       └── NewsWidget
    │       └── Draggable (widget-2)
    │           └── WidgetContainer
    │               └── StocksWidget
```

## State Management

### Dashboard Component State
```javascript
{
  widgetOrder: ['weather', 'news', 'stocks'],  // Persisted to localStorage
  focusedIndex: null,                          // Keyboard selection index
  draggedIndex: null                           // Active drag index
}
```

### Widget Component State
Each widget maintains:
- `isVisible`: From useLazyLoad hook (Intersection Observer)
- `isLoading`: Boolean for data fetch state
- `data`: Mock data (weather, news, or stocks)

## Key Features Implementation

### 1. Drag-and-Drop (react-beautiful-dnd)

**Configuration**:
- Droppable ID: `dashboard-grid`
- Draggable type: `WIDGET`
- Direction: Responsive grid layout

**Event Handling**:
```javascript
const handleDragEnd = (result) => {
  // Update widgetOrder state
  // Persist to localStorage
  // Announce to screen readers
}
```

### 2. Lazy Loading (Intersection Observer)

**Implementation**:
```javascript
const useLazyLoad = (ref, options = {}) => {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, ...options }
    );
    
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, options]);
  
  return isVisible;
};
```

**Benefits**:
- Reduces initial page load time
- Only loads visible widgets
- Efficient memory usage

### 3. Persistent Layout (localStorage)

**Key**: `dashboard-widget-order`
**Value**: JSON array of widget IDs

**Implementation**:
```javascript
const [widgetOrder, setWidgetOrder] = useLocalStorage(
  'dashboard-widget-order',
  ['weather', 'news', 'stocks']
);
```

**Persistence Flow**:
1. Component mounts → Load from localStorage
2. Drag ends → Update state → Save to localStorage
3. Keyboard reorder → Update state → Save to localStorage
4. Page reload → Load from localStorage

### 4. Keyboard Accessibility

**Key Bindings**:
- `Tab`: Navigate between widgets (browser default)
- `Enter`/`Space`: Activate reordering mode
- `Arrow Up`/`Left`: Move widget up
- `Arrow Down`/`Right`: Move widget down
- `Escape`: Cancel reordering

**Implementation**:
```javascript
const handleKeyDown = (e, index) => {
  if (e.key === 'Enter' || e.key === ' ') {
    setFocusedIndex(index);
    // Enter reordering mode
  }
  if (focusedIndex === index) {
    if (e.key === 'ArrowUp') {
      // Move widget up
      swapWidgets(index, index - 1);
    }
    // ... other arrow key handling
  }
}
```

**Focus Management**:
- Each widget is focusable (`tabIndex={0}`)
- Clear focus visible indicator (3px outline)
- Focus restoration after actions

### 5. Screen Reader Support

**ARIA Attributes**:
```jsx
<div
  role="main"
  aria-label="Widget dashboard grid"
>
  {/* Widgets */}
</div>

<div
  id="sr-announcer"
  role="status"
  aria-live="polite"
  aria-atomic="true"
  className="sr-only"
/>
```

**Announcements**:
- Widget selection: "Weather widget selected. Use arrow keys to move."
- Widget movement: "Weather widget moved up"
- Current position: "Weather widget. Position 1 of 3."

## Styling System

### CSS Architecture
- **Reset**: Global styles in `index.css`
- **Layout**: Grid layout in `Dashboard.css`
- **Components**: Widget styles in `Widget.css`

### Color Scheme
**Light Mode**:
- Background: `#f5f7fa`
- Card: `#ffffff`
- Text: `#333333`

**Dark Mode**:
- Background: `#1a202c`
- Card: `#2d3748`
- Text: `#e2e8f0`

### Responsive Breakpoints
- Desktop: 1400px (3-column grid)
- Tablet: 768px (2-column grid)
- Mobile: <480px (1-column grid)

## Performance Optimizations

### 1. Code Splitting
- Each widget component loaded separately
- Lazy loading hook prevents data fetching

### 2. Rendering Optimization
- React.memo for pure components
- useCallback for event handlers
- useMemo for computed values

### 3. CSS Optimization
- CSS Grid for layout efficiency
- Hardware-accelerated transforms
- Minimal repaints and reflows

### 4. Bundle Size
- Core: ~50KB
- React Beautiful DND: ~40KB
- Dependencies: ~110KB
- **Total (gzipped): ~200KB**

## Testing Checklist

### Functionality
- [ ] Drag widgets to reorder
- [ ] Layout persists after refresh
- [ ] Widgets load on scroll (lazy loading)
- [ ] Mock data displays correctly

### Keyboard Navigation
- [ ] Tab navigates all widgets
- [ ] Enter/Space enters reordering mode
- [ ] Arrow keys move widgets correctly
- [ ] Escape cancels reordering
- [ ] Focus visible at all times

### Accessibility
- [ ] Screen reader announces widgets
- [ ] All text meets WCAG AA contrast
- [ ] No keyboard traps
- [ ] Proper heading hierarchy

### Responsive Design
- [ ] Desktop view (3 columns)
- [ ] Tablet view (2 columns)
- [ ] Mobile view (1 column)
- [ ] Touch interactions work

### Browser Compatibility
- [ ] Chrome/Edge 90+
- [ ] Firefox 88+
- [ ] Safari 14+
- [ ] Mobile browsers

## Common Tasks

### Add a New Widget

1. Create component file: `src/components/CustomWidget.js`
```javascript
const CustomWidget = ({ isDragging }) => {
  const ref = React.useRef(null);
  const isVisible = useLazyLoad(ref);
  // ... component logic
};
export default CustomWidget;
```

2. Add to WIDGET_CONFIG in Dashboard.js:
```javascript
const WIDGET_CONFIG = {
  // ... existing widgets
  custom: {
    id: 'custom',
    title: 'Custom Widget',
    component: CustomWidget,
    order: 3
  }
};
```

3. Update default layout:
```javascript
const [widgetOrder, setWidgetOrder] = useLocalStorage(
  'dashboard-widget-order',
  ['weather', 'news', 'stocks', 'custom']
);
```

### Customize Colors

Edit `src/styles/Widget.css`:
```css
.weather-widget .widget-header {
  background: linear-gradient(135deg, YOUR_COLOR_1, YOUR_COLOR_2);
}
```

### Change Widget Layout

Edit `src/styles/Dashboard.css`:
```css
.dashboard-grid {
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
}
```

## Debugging

### Browser DevTools

**Console**:
```javascript
// Check localStorage
localStorage.getItem('dashboard-widget-order')

// Clear layout
localStorage.clear()

// View widget data
JSON.parse(localStorage.getItem('dashboard-widget-order'))
```

**Elements**:
- Inspect ARIA attributes
- Check computed styles
- Verify grid layout

**Network**:
- Mock API responses in `useLazyLoad`
- Check lazy loading trigger points

**Performance**:
- Lighthouse audit
- Accessibility check
- Performance metrics

### Common Issues

**Problem**: Widgets not reordering
- Check browser console for errors
- Verify `react-beautiful-dnd` is installed
- Clear browser cache

**Problem**: Layout not saving
- Check localStorage is enabled
- Verify JSON serialization
- Check for quota exceeded errors

**Problem**: Keyboard navigation not working
- Ensure focus is on dashboard
- Check `tabIndex` values
- Verify event handler bindings

## Deployment

### Build Process
```bash
npm run build
```

Creates optimized build in `/build` directory with:
- Minified JavaScript
- Optimized CSS
- Vendor code splitting
- Source maps (development)

### Deployment Options
- **Vercel**: Zero-config deployment
- **Netlify**: Git-based continuous deployment
- **GitHub Pages**: Static hosting
- **AWS S3**: Object storage with CloudFront
- **Docker**: Containerized deployment

### Production Checklist
- [ ] Build size < 500KB gzipped
- [ ] Lighthouse score > 90
- [ ] No console errors
- [ ] Accessibility score = 100
- [ ] All tests passing
- [ ] Environment variables set

## References

- [React Documentation](https://react.dev)
- [React Beautiful DND](https://github.com/atlassian/react-beautiful-dnd)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)
- [localStorage API](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [CSS Grid](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout)
