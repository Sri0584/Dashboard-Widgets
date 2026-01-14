# Quick Start Guide

## Getting Started in 5 Minutes

### Step 1: Install Dependencies
```bash
npm install
```

This installs:
- `react` & `react-dom` - UI library
- `react-scripts` - Build tooling
- `react-beautiful-dnd` - Drag-and-drop
- `lucide-react` - Icons (optional)

### Step 2: Start Development Server
```bash
npm start
```

The app opens automatically at `http://localhost:3000`

### Step 3: Try It Out

**Mouse Interactions**:
1. Click and drag any widget to reorder
2. Release to drop in new position
3. Layout auto-saves to browser storage

**Keyboard Interactions**:
1. Press `Tab` to focus a widget
2. Press `Enter` to activate reordering mode
3. Use `Arrow Up/Down` to move the widget
4. Press `Escape` to cancel or `Enter` to confirm

**Lazy Loading**:
- Scroll down to see widgets load data
- Each widget loads only when visible
- Mock data appears after ~1 second

## Project Structure

```
Dashboard-Widgets/
├── src/
│   ├── components/          # React components
│   │   ├── Dashboard.js     # Main container
│   │   ├── WeatherWidget.js
│   │   ├── NewsWidget.js
│   │   └── StocksWidget.js
│   ├── hooks/               # Custom React hooks
│   │   ├── useLazyLoad.js
│   │   └── useLocalStorage.js
│   ├── styles/              # CSS files
│   │   ├── index.css
│   │   ├── Dashboard.css
│   │   └── Widget.css
│   ├── index.js             # Entry point
│   └── public/              # Static files
│       └── index.html
├── package.json
├── README.md
└── IMPLEMENTATION_GUIDE.md
```

## Available Scripts

### Development
```bash
npm start
# Runs development server with hot reload
```

### Production Build
```bash
npm run build
# Creates optimized build in /build directory
```

### Testing
```bash
npm test
# Runs test suite in watch mode
```

## Key Features

✅ **3 Widgets**: Weather, News, Stocks
✅ **Drag & Drop**: Reorder widgets with mouse
✅ **Keyboard Control**: Full keyboard navigation
✅ **Persistent Layout**: Saves to localStorage
✅ **Lazy Loading**: Data loads on scroll
✅ **Accessibility**: WCAG 2.1 Level AA
✅ **Responsive**: Works on all devices
✅ **Dark Mode**: Auto-detects OS preference

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Tab` | Navigate widgets |
| `Enter` / `Space` | Activate reorder mode |
| `↑` / `←` | Move widget up |
| `↓` / `→` | Move widget down |
| `Esc` | Cancel reordering |

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers

## Troubleshooting

### Widgets not loading?
1. Check browser console (F12)
2. Ensure JavaScript is enabled
3. Clear cache: `Ctrl+Shift+Delete`

### Layout not saving?
1. Check if localStorage is enabled
2. Clear and reload: `Ctrl+Shift+Delete` then `F5`
3. Try incognito/private mode

### Keyboard not working?
1. Click dashboard to focus
2. Verify `Tab` key works
3. Check browser extensions aren't blocking

## Next Steps

1. **Customize Colors**: Edit `src/styles/Widget.css`
2. **Add New Widget**: Create file in `src/components/`
3. **Real Data**: Replace mock data with API calls
4. **Deploy**: Run `npm run build` and host on Vercel/Netlify

## Resources

- 📖 [React Docs](https://react.dev)
- ♿ [Accessibility Guide](https://www.w3.org/WAI/WCAG21/quickref/)
- 🎨 [Design System](https://developer.mozilla.org/en-US/docs/Web/CSS)
- 📱 [Responsive Design](https://web.dev/responsive-web-design-basics/)

## Support

For issues or questions:
1. Check [README.md](README.md) for detailed documentation
2. Review [IMPLEMENTATION_GUIDE.md](IMPLEMENTATION_GUIDE.md) for architecture
3. Check browser console for error messages
4. Test in different browsers

---

**Happy coding! 🚀**
