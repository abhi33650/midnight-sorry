import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import celestialPulse from '../assets/celestialPulse.json';
import { AnimatedOrb } from '../components/AnimatedOrb';
import { GlassCard } from '../components/GlassCard';
import { LottieAccent } from '../components/LottieAccent';
import { PrimaryButton } from '../components/PrimaryButton';
import type { PointerPosition } from '../hooks/useMouseParallax';
import type { ForgivenessOutcome } from '../types';

interface FinalMessageProps {
  outcome: ForgivenessOutcome;
  onRestart: () => void;
  pointer: PointerPosition;
  reducedMotion: boolean;
}

/**
 * Screen 4 — Final Message
 * Renders the tailored closing reflection for either response with soft glowing orbs,
 * refined typography, and an "Experience Again" control to restart the journey.
 */
export function FinalMessage({
  outcome,
  onRestart,
  pointer,
  reducedMotion,
}: FinalMessageProps) {
  const isForgiven = outcome !== 'time';

  const heading = isForgiven ? 'Thank You.' : "That's Okay.";
  const eyebrow = isForgiven ? 'A Quiet New Beginning' : 'No Rush, Ever';
  const paragraphs = isForgiven
    ? [
        "I'm truly grateful that you gave me the opportunity to express myself.",
        'I know words are only the beginning. What matters is how we learn from our mistakes.',
      ]
    : [
        'I understand that some things need time.',
        "I respect your feelings, and I won't rush you.",
      ];

  return (
    <motion.section
      key={`screen-final-${isForgiven ? 'forgiven' : 'time'}`}
      aria-labelledby="final-heading"
      initial={{ opacity: 0, y: 26, filter: 'blur(10px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 0.96, filter: 'blur(10px)' }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center px-5 py-24 sm:px-8"
    >
      {/* Background atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[58vh] w-[58vh] max-w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[110px]"
        style={{
          background: isForgiven
            ? 'radial-gradient(circle, rgba(139, 92, 246, 0.32) 0%, rgba(56, 189, 248, 0.2) 52%, transparent 76%)'
            : 'radial-gradient(circle, rgba(99, 102, 241, 0.22) 0%, rgba(196, 181, 253, 0.12) 52%, transparent 76%)',
        }}
      />

      <div className="mx-auto w-full max-w-2xl">
        <GlassCard glow={isForgiven ? 'sky' : 'calm'}>
          <div className="flex flex-col items-center px-6 py-12 text-center sm:px-12 sm:py-16">
            <div className="relative mb-6 flex items-center justify-center">
              <AnimatedOrb
                pointer={pointer}
                reducedMotion={reducedMotion}
                size="md"
                variant={isForgiven ? 'celebrate' : 'calm'}
                showRings
              />
            </div>

            <LottieAccent
              animationData={celestialPulse}
              reducedMotion={reducedMotion}
              className="mb-1 h-12 w-12 opacity-90"
            />

            <span className="font-label text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-[#C4B5FD]/80">
              {eyebrow}
            </span>

            <motion.h2
              id="final-heading"
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="font-editorial mt-3 text-5xl sm:text-6xl md:text-[66px] font-light leading-[1.06] tracking-[-0.015em] text-cosmic-gradient text-lavender-glow"
            >
              {heading}
            </motion.h2>

            <motion.div
              aria-hidden="true"
              initial={reducedMotion ? false : { scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.35 }}
              className="my-7 h-px w-28 bg-gradient-to-r from-transparent via-[#C4B5FD]/55 to-transparent"
            />

            <div className="max-w-lg space-y-5">
              {paragraphs.map((text, index) => (
                <motion.p
                  key={index}
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: reducedMotion ? 0 : 0.42 + index * 0.25,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="text-[16px] sm:text-[18px] font-light leading-[1.78] text-[#F8FAFC]/82"
                >
                  {text}
                </motion.p>
              ))}
            </div>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.75,
                delay: reducedMotion ? 0 : 0.95,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-11"
            >
              <PrimaryButton
                onClick={onRestart}
                variant={isForgiven ? 'primary' : 'secondary'}
                ariaLabel="Experience Midnight Sorry again from the beginning"
                icon={<RotateCcw className="h-4 w-4 text-[#C4B5FD]" aria-hidden="true" />}
                iconPosition="left"
              >
                Experience Again
              </PrimaryButton>
            </motion.div>
          </div>
        </GlassCard>
      </div>
    </motion.section>
  );
}
