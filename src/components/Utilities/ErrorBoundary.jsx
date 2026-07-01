// src/components/Utilities/ErrorBoundary.jsx
import React, { Component } from 'react';

const styles = {
  errorContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    background: '#050505',
    color: '#f5f5f5',
    padding: '2rem',
    textAlign: 'center',
  },
  errorTitle: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '3rem',
    color: '#c9a84c',
    marginBottom: '1rem',
  },
  errorMessage: {
    fontSize: '1.1rem',
    color: '#a8a8a8',
    marginBottom: '2rem',
    maxWidth: '500px',
    lineHeight: 1.5,
  },
  retryButton: {
    padding: '1rem 2.5rem',
    background: 'linear-gradient(135deg, #c9a84c, #a68a3a)',
    color: '#0a0a0a',
    border: 'none',
    borderRadius: '12px',
    fontSize: '1rem',
    fontWeight: 600,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
  },
};

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught:', error, errorInfo);
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={styles.errorContainer} role="alert" aria-live="assertive">
          <h1 style={styles.errorTitle}>Something went wrong</h1>
          <p style={styles.errorMessage}>
            We encountered an unexpected issue. Please try refreshing the page.
          </p>
          <button
            style={styles.retryButton}
            onClick={this.handleRetry}
            aria-label="Retry loading the application"
          >
            Retry
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}