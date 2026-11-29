'use client';

import { Component, Suspense, useEffect, useState, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class Scene3DErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function supportsWebGL(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

interface Scene3DHostProps {
  /** Fallback 2D scene rendered when WebGL is unavailable, reduced-motion is set, or 3D errors. */
  fallback2D: ReactNode;
  /** Loading skeleton/placeholder while the dynamic 3D chunk is downloading. */
  loading?: ReactNode;
  /** Allow explicitly disabling 3D (e.g. user graphics toggle). */
  enabled?: boolean;
  children: ReactNode;
}

/**
 * 3D-Ready host wrapper for future Three.js / R3F scenes (e.g. Result Podium & dancing mascots).
 * Guarantees automatic 2D fallback on weak/no-WebGL devices or `prefers-reduced-motion`.
 */
export function Scene3DHost({
  fallback2D,
  loading = fallback2D,
  enabled = true,
  children,
}: Scene3DHostProps) {
  const [canRender3D, setCanRender3D] = useState(false);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') {
      setCanRender3D(false);
      return;
    }
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setCanRender3D(!reducedMotion && supportsWebGL());
  }, [enabled]);

  if (!canRender3D) {
    return <>{fallback2D}</>;
  }

  return (
    <Scene3DErrorBoundary fallback={fallback2D}>
      <Suspense fallback={loading}>{children}</Suspense>
    </Scene3DErrorBoundary>
  );
}
