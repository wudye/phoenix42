import React from 'react';
import { useDispatch } from 'react-redux';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.dispatch = null;
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    if (this.dispatch) {
      this.dispatch({ type: 'notification/setException', payload: error });
    }
    console.error("Error caught by ErrorBoundary: ", error, errorInfo);
  }

  render() {
    return this.props.children;
  }
}

// Wrapper to inject dispatch from Redux
const ErrorBoundaryWithDispatch = (props) => {
  const dispatch = useDispatch();
  return <ErrorBoundary {...props} dispatch={dispatch} />;
};

export default ErrorBoundaryWithDispatch;