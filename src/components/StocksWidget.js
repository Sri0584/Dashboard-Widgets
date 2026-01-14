import React from 'react';
import { useLazyLoad } from '../hooks/useLazyLoad';
import '../styles/Widget.css';

/**
 * Stocks Widget Component
 * Displays mock stock data with lazy loading
 */
const StocksWidget = ({ isDragging }) => {
  const ref = React.useRef(null);
  const isVisible = useLazyLoad(ref);
  const [stocksData, setStocksData] = React.useState(null);
  const [isLoading, setIsLoading] = React.useState(false);

  React.useEffect(() => {
    if (!isVisible || stocksData) return;

    setIsLoading(true);
    // Simulate API call
    const timer = setTimeout(() => {
      setStocksData([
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
        },
        {
          id: 3,
          symbol: 'MSFT',
          name: 'Microsoft Corp.',
          price: 416.32,
          change: 5.67,
          changePercent: 1.38
        }
      ]);
      setIsLoading(false);
    }, 1400);

    return () => clearTimeout(timer);
  }, [isVisible, stocksData]);

  const getChangeColor = (change) => change >= 0 ? 'positive' : 'negative';

  return (
    <div
      ref={ref}
      className={`widget stocks-widget ${isDragging ? 'dragging' : ''}`}
      role="region"
      aria-label="Stocks Widget"
    >
      <div className="widget-header">
        <h2>Stocks</h2>
        <span aria-hidden="true">📈</span>
      </div>
      
      {isLoading ? (
        <div className="widget-loading" role="status" aria-live="polite">
          Loading stock data...
        </div>
      ) : stocksData ? (
        <div className="widget-content">
          <table className="stocks-table" role="table">
            <thead>
              <tr>
                <th scope="col">Symbol</th>
                <th scope="col">Price</th>
                <th scope="col">Change</th>
              </tr>
            </thead>
            <tbody>
              {stocksData.map((stock) => (
                <tr key={stock.id}>
                  <td className="stock-symbol" title={stock.name}>
                    <strong>{stock.symbol}</strong>
                  </td>
                  <td className="stock-price" aria-label={`${stock.name} price: $${stock.price.toFixed(2)}`}>
                    ${stock.price.toFixed(2)}
                  </td>
                  <td className={`stock-change ${getChangeColor(stock.change)}`}
                      aria-label={`Change: ${stock.change >= 0 ? '+' : ''}${stock.change.toFixed(2)} (${stock.changePercent.toFixed(2)}%)`}>
                    <span className="change-value">
                      {stock.change >= 0 ? '📈' : '📉'} {stock.change >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="widget-placeholder">No stock data available</div>
      )}
    </div>
  );
};

export default StocksWidget;
