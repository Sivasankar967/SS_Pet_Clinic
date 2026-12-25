import React from 'react';

interface State {
  hasError: boolean;
}

export class WebGLBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  State
> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch() {
    // Gracefully show styled SVG fallback
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}
