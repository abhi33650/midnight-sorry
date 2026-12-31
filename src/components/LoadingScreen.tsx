import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import cosmicLoader from '../assets/cosmicLoader.json';
import { LottieAccent } from './LottieAccent';

interface LoadingScreenProps {
  onComplete: () => void;
  reducedMotion: boolean;
}

/**
 * Custom animated celestial loading screen introducing the Midnight Galaxy palette
 * before gracefully revealing Screen 1.
 */
export function LoadingScreen({ onComplete, reducedMotion }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reducedMotion) {
      const quickTimer = window.setTimeout(onComplete, 420);
      return () => window.clearTimeout(quickTimer);
    }

    const totalMs = 1550;
    const start = performance.now();
    let rafId = 0;
    let doneTimer: number | null = null;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / totalMs);
      // Smooth ease-out curve
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        doneTimer = window.setTimeout(onComplete, 220);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (doneTimer !== null) window.clearTimeout(doneTimer);
    };
  }, [onComplete, reducedMotion]);

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label="Loading Midnight Sorry"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#080B18] px-6"
    >
      {/* Subtle center violet aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-72 w-72 rounded-full blur-[90px]"
        style={{
          background:
            'radial-gradient(circle, rgba(139, 92, 246, 0.34) 0%, rgba(56, 189, 248, 0.16) 48%, transparent 72%)',
        }}
      />

      <div className="relative flex flex-col items-center">
        <LottieAccent
          animationData={cosmicLoader}
          reducedMotion={reducedMotion}
          className="h-32 w-32 sm:h-36 sm:w-36"
        />

        <p className="font-label mt-3 text-[11px] uppercase tracking-[0.38em] text-[#C4B5FD]/85">
          Midnight Sorry
        </p>

        <div className="mt-6 h-[2px] w-44 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#38BDF8] shadow-[0_0_12px_rgba(56,189,248,0.6)] transition-all duration-150"
            style={{ width: `${reducedMotion ? 100 : progress}%` }}
          />
        </div>

        <span className="font-label mt-3 text-[10px] tracking-[0.28em] text-[#F8FAFC]/45">
          {reducedMotion ? 'READY' : `ALIGNING STARS · ${progress}%`}
        </span>
      </div>
    </motion.div>
  );
}
