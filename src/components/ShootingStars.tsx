import { useEffect, useState } from 'react';

interface Meteor {
  id: number;
  top: string;
  left: string;
  width: number;
  duration: number;
  angle: number;
  travelX: number;
  travelY: number;
  tint: string;
}

interface ShootingStarsProps {
  reducedMotion: boolean;
}

const METEOR_TINTS = [
  'linear-gradient(90deg, rgba(196,181,253,0) 0%, rgba(196,181,253,0.45) 55%, #F8FAFC 100%)',
  'linear-gradient(90deg, rgba(56,189,248,0) 0%, rgba(56,189,248,0.5) 55%, #F8FAFC 100%)',
  'linear-gradient(90deg, rgba(139,92,246,0) 0%, rgba(139,92,246,0.55) 55%, #E0E7FF 100%)',
];

/**
 * Periodically spawns subtle shooting stars across the midnight sky at randomized
 * intervals, trajectories, and lengths. Automatically skipped under prefers-reduced-motion.
 */
export function ShootingStars({ reducedMotion }: ShootingStarsProps) {
  const [meteors, setMeteors] = useState<Meteor[]>([]);

  useEffect(() => {
    if (reducedMotion) {
      setMeteors([]);
      return;
    }

    let counter = 0;
    let spawnTimeout: number | null = null;
    const cleanupTimers: number[] = [];
    let unmounted = false;

    const spawnMeteor = () => {
      if (unmounted) return;
      counter += 1;
      const id = counter;
      const angle = 24 + Math.random() * 16;
      const radians = (angle * Math.PI) / 180;
      const distance = 300 + Math.random() * 240;
      const duration = 1.15 + Math.random() * 0.75;

      const meteor: Meteor = {
        id,
        top: `${6 + Math.random() * 44}%`,
        left: `${Math.random() * 68}%`,
        width: 90 + Math.random() * 90,
        duration,
        angle,
        travelX: Math.cos(radians) * distance,
        travelY: Math.sin(radians) * distance,
        tint: METEOR_TINTS[Math.floor(Math.random() * METEOR_TINTS.length)],
      };

      setMeteors((prev) => [...prev.slice(-3), meteor]);

      const cleanup = window.setTimeout(() => {
        setMeteors((prev) => prev.filter((item) => item.id !== id));
      }, (duration + 0.35) * 1000);
      cleanupTimers.push(cleanup);

      const nextDelay = 2800 + Math.random() * 3600;
      spawnTimeout = window.setTimeout(spawnMeteor, nextDelay);
    };

    // Launch first meteor quickly for cinematic arrival on Welcome screen
    spawnTimeout = window.setTimeout(spawnMeteor, 1100);

    return () => {
      unmounted = true;
      if (spawnTimeout !== null) window.clearTimeout(spawnTimeout);
      cleanupTimers.forEach((timer) => window.clearTimeout(timer));
    };
  }, [reducedMotion]);

  if (reducedMotion || meteors.length === 0) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-[2] overflow-hidden" aria-hidden="true">
      {meteors.map((meteor) => (
        <span
          key={meteor.id}
          className="shooting-star absolute block h-[2px] rounded-full"
          style={
            {
              top: meteor.top,
              left: meteor.left,
              width: `${meteor.width}px`,
              background: meteor.tint,
              boxShadow: '0 0 10px rgba(196, 181, 253, 0.8), 0 0 18px rgba(56, 189, 248, 0.5)',
              animationDuration: `${meteor.duration}s`,
              '--angle': `${meteor.angle}deg`,
              '--travel-x': `${meteor.travelX}px`,
              '--travel-y': `${meteor.travelY}px`,
            } as React.CSSProperties
          }
        >
          <span
            className="absolute right-0 top-1/2 h-[4px] w-[4px] -translate-y-1/2 rounded-full bg-white"
            style={{
              boxShadow: '0 0 10px 2px rgba(248, 250, 252, 0.95), 0 0 20px 5px rgba(139, 92, 246, 0.7)',
            }}
          />
        </span>
      ))}
    </div>
  );
}
