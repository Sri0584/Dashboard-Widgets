import React from 'react';
import { useLazyLoad } from '../hooks/useLazyLoad';
import '../styles/Widget.css';

/**
 * News Widget Component
 * Displays mock news articles with lazy loading
 */
const NewsWidget = ({ isDragging }) => {
  const ref = React.useRef(null);
  const isVisible = useLazyLoad(ref);
  const [newsData, setNewsData] = React.useState(null);
  const [isLoading, setIsLoading] = React.useState(false);

  React.useEffect(() => {
    if (!isVisible || newsData) return;

    setIsLoading(true);
    // Simulate API call
    const timer = setTimeout(() => {
      setNewsData([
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
        },
        {
          id: 3,
          title: 'Dashboard Architecture Best Practices',
          source: 'Dev Blog',
          timestamp: '1 day ago'
        }
      ]);
      setIsLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, [isVisible, newsData]);

  return (
    <div
      ref={ref}
      className={`widget news-widget ${isDragging ? 'dragging' : ''}`}
      role="region"
      aria-label="News Widget"
    >
      <div className="widget-header">
        <h2>News</h2>
        <span aria-hidden="true">📰</span>
      </div>
      
      {isLoading ? (
        <div className="widget-loading" role="status" aria-live="polite">
          Loading news articles...
        </div>
      ) : newsData ? (
        <div className="widget-content">
          <ul className="news-list" role="list">
            {newsData.map((article) => (
              <li key={article.id} className="news-item" role="listitem">
                <h3 className="news-title">{article.title}</h3>
                <p className="news-meta">
                  <span className="source">{article.source}</span>
                  <span className="timestamp" aria-label={`Posted ${article.timestamp}`}>
                    {article.timestamp}
                  </span>
                </p>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="widget-placeholder">No news articles available</div>
      )}
    </div>
  );
};

export default NewsWidget;
