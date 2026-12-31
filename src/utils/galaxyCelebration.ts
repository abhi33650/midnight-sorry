import confetti from 'canvas-confetti';

const GALAXY_COLORS = ['#8B5CF6', '#6366F1', '#38BDF8', '#C4B5FD', '#E2E8F0', '#F8FAFC'];

/**
 * Triggers a layered, full-screen midnight galaxy confetti celebration using
 * purple, indigo, sky blue, lavender, and silver geometric particles (stars, diamonds, circles).
 * Strictly avoids any heart shapes.
 */
export function launchGalaxyCelebration(reducedMotion: boolean): () => void {
  if (reducedMotion || typeof window === 'undefined') {
    return () => {};
  }

  const timers: number[] = [];

  // Build custom geometric 4-point star & diamond shapes when supported by canvas-confetti
  const shapes: confetti.Shape[] = ['circle', 'square'];
  try {
    if (typeof confetti.shapeFromPath === 'function') {
      const fourPointStar = confetti.shapeFromPath({
        path: 'M12 0 L15.2 8.8 L24 12 L15.2 15.2 L12 24 L8.8 15.2 L0 12 L8.8 8.8 Z',
      });
      const diamond = confetti.shapeFromPath({
        path: 'M10 0 L18 12 L10 24 L2 12 Z',
      });
      shapes.push(fourPointStar, diamond);
    }
  } catch {
    // Gracefully stick to standard circle/square shapes
  }

  const fire = (opts: confetti.Options) => {
    confetti({
      colors: GALAXY_COLORS,
      shapes,
      disableForReducedMotion: true,
      zIndex: 45,
      ...opts,
    });
  };

  // Opening center nova burst
  fire({
    particleCount: 85,
    spread: 100,
    startVelocity: 42,
    origin: { x: 0.5, y: 0.52 },
    scalar: 1.05,
    gravity: 0.65,
    drift: 0,
    ticks: 260,
  });

  // Twin side aurora streams
  timers.push(
    window.setTimeout(() => {
      fire({
        particleCount: 48,
        angle: 62,
        spread: 68,
        startVelocity: 50,
        origin: { x: 0.04, y: 0.68 },
        scalar: 0.95,
        gravity: 0.72,
        ticks: 280,
      });
      fire({
        particleCount: 48,
        angle: 118,
        spread: 68,
        startVelocity: 50,
        origin: { x: 0.96, y: 0.68 },
        scalar: 0.95,
        gravity: 0.72,
        ticks: 280,
      });
    }, 280)
  );

  // Soft shimmering high-sky cascade
  timers.push(
    window.setTimeout(() => {
      fire({
        particleCount: 65,
        spread: 140,
        startVelocity: 26,
        origin: { x: 0.5, y: 0.24 },
        scalar: 0.85,
        gravity: 0.5,
        ticks: 300,
      });
    }, 760)
  );

  // Final delicate silver & lavender drift
  timers.push(
    window.setTimeout(() => {
      fire({
        particleCount: 40,
        spread: 120,
        startVelocity: 22,
        origin: { x: 0.3, y: 0.36 },
        colors: ['#C4B5FD', '#E2E8F0', '#38BDF8'],
        scalar: 0.78,
        gravity: 0.45,
        ticks: 260,
      });
      fire({
        particleCount: 40,
        spread: 120,
        startVelocity: 22,
        origin: { x: 0.7, y: 0.36 },
        colors: ['#8B5CF6', '#F8FAFC', '#C4B5FD'],
        scalar: 0.78,
        gravity: 0.45,
        ticks: 260,
      });
    }, 1250)
  );

  return () => {
    timers.forEach((timer) => window.clearTimeout(timer));
    confetti.reset();
  };
}
