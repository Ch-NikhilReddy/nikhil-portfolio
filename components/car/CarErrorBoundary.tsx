'use client';

import { Component } from 'react';
import type { ReactNode } from 'react';

type CarErrorBoundaryProps = {
  fallback: ReactNode;
  children: ReactNode;
};

type CarErrorBoundaryState = {
  hasError: boolean;
};

export class CarErrorBoundary extends Component<CarErrorBoundaryProps, CarErrorBoundaryState> {
  state: CarErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): CarErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.error('The 3D garage could not render:', error);
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}
