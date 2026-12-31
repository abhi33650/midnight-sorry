import { Component, type ErrorInfo, type ReactNode } from 'react';
import Lottie from 'lottie-react';

interface LottieAccentProps {
  animationData: object;
  className?: string;
  loop?: boolean;
  reducedMotion?: boolean;
  fallback?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class LottieErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Gracefully fall back to the vector star emblem
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function DefaultFallback() {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      className="h-full w-full opacity-90"
      aria-hidden="true"
    >
      <circle cx="40" cy="40" r="30" stroke="#8B5CF6" strokeOpacity="0.4" strokeWidth="1" />
      <ellipse
        cx="40"
        cy="40"
        rx="34"
        ry="12"
        transform="rotate(-24 40 40)"
        stroke="#38BDF8"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />
      <path
        d="M40 24 L43 37 L56 40 L43 43 L40 56 L37 43 L24 40 L37 37 Z"
        fill="#C4B5FD"
      />
    </svg>
  );
}

/**
 * Resilient wrapper for Lottie animations with error boundary and reduced-motion support.
 */
export function LottieAccent({
  animationData,
  className = 'h-20 w-20',
  loop = true,
  reducedMotion = false,
  fallback,
}: LottieAccentProps) {
  const safeFallback = fallback ?? <DefaultFallback />;

  if (reducedMotion) {
    return <div className={className} aria-hidden="true">{safeFallback}</div>;
  }

  return (
    <div className={className} aria-hidden="true">
      <LottieErrorBoundary fallback={safeFallback}>
        <Lottie
          animationData={animationData}
          loop={loop}
          autoplay
          className="h-full w-full"
          rendererSettings={{ preserveAspectRatio: 'xMidYMid slice' }}
        />
      </LottieErrorBoundary>
    </div>
  );
}
