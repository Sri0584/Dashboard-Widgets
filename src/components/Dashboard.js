import React from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { useLocalStorage } from '../hooks/useLocalStorage';
import WeatherWidget from './WeatherWidget';
import NewsWidget from './NewsWidget';
import StocksWidget from './StocksWidget';
import '../styles/Dashboard.css';

/**
 * Widget Configuration
 * Defines available widgets with their metadata
 */
const WIDGET_CONFIG = {
  weather: {
    id: 'weather',
    title: 'Weather',
    component: WeatherWidget,
    order: 0
  },
  news: {
    id: 'news',
    title: 'News',
    component: NewsWidget,
    order: 1
  },
  stocks: {
    id: 'stocks',
    title: 'Stocks',
    component: StocksWidget,
    order: 2
  }
};

/**
 * Dashboard Component
 * Main dashboard container with drag-and-drop widget reordering
 * Persists layout to localStorage
 * Supports keyboard navigation for accessibility
 */
const Dashboard = () => {
  const [widgetOrder, setWidgetOrder] = useLocalStorage('dashboard-widget-order', [
    'weather',
    'news',
    'stocks'
  ]);
  const [focusedIndex, setFocusedIndex] = React.useState(null);
  const [draggedIndex, setDraggedIndex] = React.useState(null);
  const dashboardRef = React.useRef(null);
  const widgetRefs = React.useRef({});

  /**
   * Handle drag end event
   * Updates widget order and persists to localStorage
   */
  const handleDragEnd = (result) => {
    const { source, destination } = result;

    if (!destination) {
      return;
    }

    if (
      source.index === destination.index &&
      source.droppableId === destination.droppableId
    ) {
      return;
    }

    const newOrder = Array.from(widgetOrder);
    const [removed] = newOrder.splice(source.index, 1);
    newOrder.splice(destination.index, 0, removed);

    setWidgetOrder(newOrder);
    setDraggedIndex(null);

    // Announce change to screen readers
    const widgetName = WIDGET_CONFIG[removed].title;
    announceToScreenReader(`${widgetName} widget moved to position ${destination.index + 1}`);
  };

  /**
   * Keyboard navigation handler
   * Supports arrow keys to move widgets
   * Enter/Space to confirm, Escape to cancel
   */
  const handleKeyDown = (e, index) => {
    const key = e.key;
    const isMoving = focusedIndex === index;

    if (!isMoving && (key === 'Enter' || key === ' ')) {
      e.preventDefault();
      setFocusedIndex(index);
      announceToScreenReader(`${WIDGET_CONFIG[widgetOrder[index]].title} widget selected. Use arrow keys to move.`);
      return;
    }

    if (isMoving) {
      if (key === 'ArrowUp' || key === 'ArrowLeft') {
        e.preventDefault();
        if (index > 0) {
          const newOrder = Array.from(widgetOrder);
          [newOrder[index - 1], newOrder[index]] = [newOrder[index], newOrder[index - 1]];
          setWidgetOrder(newOrder);
          setFocusedIndex(index - 1);
          
          // Focus the widget in new position
          setTimeout(() => {
            const widgetId = newOrder[index - 1];
            if (widgetRefs.current[widgetId]) {
              widgetRefs.current[widgetId].focus();
            }
          }, 0);
          
          const widgetName = WIDGET_CONFIG[widgetOrder[index]].title;
          announceToScreenReader(`${widgetName} widget moved up`);
        }
      } else if (key === 'ArrowDown' || key === 'ArrowRight') {
        e.preventDefault();
        if (index < widgetOrder.length - 1) {
          const newOrder = Array.from(widgetOrder);
          [newOrder[index], newOrder[index + 1]] = [newOrder[index + 1], newOrder[index]];
          setWidgetOrder(newOrder);
          setFocusedIndex(index + 1);
          
          // Focus the widget in new position
          setTimeout(() => {
            const widgetId = newOrder[index + 1];
            if (widgetRefs.current[widgetId]) {
              widgetRefs.current[widgetId].focus();
            }
          }, 0);
          
          const widgetName = WIDGET_CONFIG[widgetOrder[index]].title;
          announceToScreenReader(`${widgetName} widget moved down`);
        }
      } else if (key === 'Escape') {
        e.preventDefault();
        setFocusedIndex(null);
        announceToScreenReader('Widget reordering cancelled');
      }
    }
  };

  /**
   * Announce message to screen readers using aria-live region
   */
  const announceToScreenReader = (message) => {
    const announcer = document.getElementById('sr-announcer');
    if (announcer) {
      announcer.textContent = message;
    }
  };

  return (
    <div className="dashboard-container">
      {/* Screen reader announcements */}
      <div 
        id="sr-announcer" 
        className="sr-only" 
        role="status" 
        aria-live="polite" 
        aria-atomic="true"
      />

      <header className="dashboard-header">
        <h1>Dashboard</h1>
        <p className="subtitle">
          Drag widgets to reorder, or use keyboard: Enter/Space to select, Arrow keys to move, Escape to cancel
        </p>
      </header>

      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="dashboard-grid" type="WIDGET">
          {(provided, snapshot) => (
            <div
              className={`dashboard-grid ${snapshot.isDraggingOver ? 'dragging-over' : ''}`}
              ref={(element) => {
                dashboardRef.current = element;
                provided.innerRef(element);
              }}
              {...provided.droppableProps}
              role="main"
              aria-label="Widget dashboard grid"
            >
              {widgetOrder.map((widgetId, index) => {
                const config = WIDGET_CONFIG[widgetId];
                const WidgetComponent = config.component;
                const isFocused = focusedIndex === index;

                return (
                  <Draggable key={widgetId} draggableId={widgetId} index={index}>
                    {(provided, snapshot) => {
                      setDraggedIndex(snapshot.isDragging ? index : null);
                      
                      return (
                        <div
                          ref={(element) => {
                            widgetRefs.current[widgetId] = element;
                            provided.innerRef(element);
                          }}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className={`widget-container ${
                            snapshot.isDragging ? 'is-dragging' : ''
                          } ${isFocused ? 'is-focused' : ''}`}
                          onClick={() => {
                            if (widgetRefs.current[widgetId]) {
                              widgetRefs.current[widgetId].focus();
                            }
                          }}
                          onKeyDown={(e) => handleKeyDown(e, index)}
                          tabIndex={0}
                          role="button"
                          aria-pressed={isFocused}
                          aria-label={`${config.title} widget. Position ${index + 1} of ${widgetOrder.length}. Press Enter to reorder.`}
                        >
                          <WidgetComponent isDragging={snapshot.isDragging} />
                        </div>
                      );
                    }}
                  </Draggable>
                );
              })}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

      <footer className="dashboard-footer">
        <p>
          Widget positions are automatically saved. 
          <span className="help-text"> All widgets support lazy loading for better performance.</span>
        </p>
      </footer>
    </div>
  );
};

export default Dashboard;
