import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Clock } from 'lucide-react';
import { AnimatedOrb } from '../components/AnimatedOrb';
import { GlassCard } from '../components/GlassCard';
import { PrimaryButton } from '../components/PrimaryButton';
import type { PointerPosition } from '../hooks/useMouseParallax';

interface ForgivenessProps {
  onForgive: () => void;
  onNeedTime: () => void;
  onProceedAfterTime: () => void;
  needsTimeShown: boolean;
  isCelebrating: boolean;
  pointer: PointerPosition;
  reducedMotion: boolean;
}

/**
 * Screen 3 — The Forgiveness Question
 * Presents an unpressured choice with genuine respect for either response:
 * - "Yes, I Forgive You" triggers full-screen galaxy celebration confetti & navigates to Final.
 * - "I Need Some Time" gently reveals a calm, respectful acknowledgment with zero celebration.
 */
export function Forgiveness({
  onForgive,
  onNeedTime,
  onProceedAfterTime,
  needsTimeShown,
  isCelebrating,
  pointer,
  reducedMotion,
}: ForgivenessProps) {
  return (
    <motion.section
      key="screen-forgiveness"
      aria-labelledby="forgiveness-heading"
      initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 0.98, filter: 'blur(10px)' }}
      transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex min-h-screen w-full items-center justify-center px-5 py-24 sm:px-8"
    >
      {/* Celebration light bloom pulse when forgiven */}
      <AnimatePresence>
        {isCelebrating && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: [0, 0.85, 0.35], scale: [0.5, 1.4, 1.85] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.7, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed left-1/2 top-1/2 h-[65vh] w-[65vh] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px]"
            style={{
              background:
                'radial-gradient(circle, rgba(196, 181, 253, 0.55) 0%, rgba(139, 92, 246, 0.32) 40%, rgba(56, 189, 248, 0.18) 68%, transparent 100%)',
            }}
          />
        )}
      </AnimatePresence>

      <div className="mx-auto w-full max-w-2xl">
        <GlassCard glow={isCelebrating ? 'sky' : needsTimeShown ? 'calm' : 'violet'}>
          <div className="flex flex-col items-center px-6 py-11 text-center sm:px-12 sm:py-14">
            <AnimatedOrb
              pointer={pointer}
              reducedMotion={reducedMotion}
              size="sm"
              variant={isCelebrating ? 'celebrate' : needsTimeShown ? 'calm' : 'default'}
              showRings
              className="mb-8"
            />

            <AnimatePresence mode="wait">
              {!needsTimeShown ? (
                <motion.div
                  key="question-state"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="flex w-full flex-col items-center"
                >
                  <span className="font-label text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-[#C4B5FD]/75">
                    No Pressure · Your Choice
                  </span>

                  <h2
                    id="forgiveness-heading"
                    className="font-editorial mt-3 text-4xl sm:text-5xl md:text-[58px] font-light leading-[1.08] tracking-[-0.015em] text-cosmic-gradient text-lavender-glow"
                  >
                    Can You Forgive Me?
                  </h2>

                  <p className="mt-5 max-w-lg text-[15px] sm:text-[17px] font-light leading-relaxed text-[#F8FAFC]/76">
                    I understand that forgiveness takes time. Whatever your answer is, I will respect
                    it.
                  </p>

                  {isCelebrating ? (
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6 }}
                      role="status"
                      aria-live="polite"
                      className="font-editorial mt-10 text-2xl sm:text-3xl italic text-[#C4B5FD] text-lavender-glow"
                    >
                      Thank you for letting the light back in...
                    </motion.p>
                  ) : (
                    <div className="mt-10 flex w-full flex-col items-stretch justify-center gap-4 sm:w-auto sm:flex-row sm:items-center">
                      <PrimaryButton
                        onClick={onForgive}
                        variant="primary"
                        ariaLabel="Yes, I forgive you"
                        icon={<Check className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />}
                        iconPosition="left"
                        className="w-full sm:w-auto"
                      >
                        Yes, I Forgive You
                      </PrimaryButton>

                      <PrimaryButton
                        onClick={onNeedTime}
                        variant="secondary"
                        ariaLabel="I need some time"
                        icon={<Clock className="h-4 w-4 text-[#C4B5FD]/80" aria-hidden="true" />}
                        iconPosition="left"
                        className="w-full sm:w-auto"
                      >
                        I Need Some Time
                      </PrimaryButton>
                    </div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="time-response-state"
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                  className="flex w-full flex-col items-center"
                >
                  <span className="font-label text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-[#A5B4FC]/80">
                    Always Respected
                  </span>

                  <h2 id="forgiveness-heading" className="sr-only">
                    I understand. Take all the time you need.
                  </h2>

                  <div className="mt-6 space-y-5 max-w-md text-center">
                    <motion.p
                      initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.75, delay: 0.12 }}
                      className="font-editorial text-3xl sm:text-4xl font-light leading-snug text-[#F8FAFC]"
                    >
                      I understand. Take all the time you need.
                    </motion.p>

                    <motion.p
                      initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.75, delay: 0.34 }}
                      className="text-[15px] sm:text-[17px] font-light leading-relaxed text-[#F8FAFC]/78"
                    >
                      Your feelings matter, and I respect your space.
                    </motion.p>

                    <motion.p
                      initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.75, delay: 0.56 }}
                      className="text-[15px] sm:text-[17px] font-light leading-relaxed text-[#C4B5FD]/88"
                    >
                      Thank you for taking the time to read this.
                    </motion.p>
                  </div>

                  <motion.div
                    initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.85 }}
                    className="mt-10"
                  >
                    <PrimaryButton
                      onClick={onProceedAfterTime}
                      variant="ghost"
                      ariaLabel="Continue to closing note"
                      icon={<ArrowRight className="h-4 w-4 text-[#C4B5FD]" aria-hidden="true" />}
                    >
                      Continue
                    </PrimaryButton>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </GlassCard>
      </div>
    </motion.section>
  );
}
