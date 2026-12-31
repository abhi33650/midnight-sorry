import type { ScreenId } from '../types';

interface ScreenProgressProps {
  currentScreen: ScreenId;
}

const STEPS: { id: ScreenId; label: string }[] = [
  { id: 'welcome', label: 'Welcome' },
  { id: 'apology', label: 'Apology' },
  { id: 'forgiveness', label: 'Question' },
  { id: 'final', label: 'Reflection' },
];

/**
 * Minimal celestial chapter indicator anchored cleanly at the bottom edge so users
 * always feel oriented inside the four-screen story without visual clutter.
 */
export function ScreenProgress({ currentScreen }: ScreenProgressProps) {
  const activeIndex = STEPS.findIndex((step) => step.id === currentScreen);

  return (
    <nav
      aria-label="Story progress"
      className="pointer-events-none fixed bottom-4 sm:bottom-6 left-1/2 z-30 -translate-x-1/2"
    >
      <ol className="flex items-center gap-2.5 rounded-full border border-white/10 bg-[#080B18]/45 px-4 py-2 backdrop-blur-md">
        {STEPS.map((step, idx) => {
          const isActive = idx === activeIndex;
          const isCompleted = idx < activeIndex;
          return (
            <li
              key={step.id}
              aria-current={isActive ? 'step' : undefined}
              className="flex items-center gap-2.5"
            >
              <span
                title={step.label}
                aria-label={`${step.label}${isActive ? ' (current)' : isCompleted ? ' (completed)' : ''}`}
                className={`block rounded-full transition-all duration-500 ${
                  isActive
                    ? 'h-1.5 w-6 bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8] shadow-[0_0_12px_rgba(139,92,246,0.85)]'
                    : isCompleted
                      ? 'h-1.5 w-1.5 bg-[#C4B5FD]/80'
                      : 'h-1.5 w-1.5 bg-white/20'
                }`}
              />
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
