import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import celestialPulse from '../assets/celestialPulse.json';
import { GlassCard } from '../components/GlassCard';
import { LottieAccent } from '../components/LottieAccent';
import { PrimaryButton } from '../components/PrimaryButton';

interface ApologyProps {
  onContinue: () => void;
  reducedMotion: boolean;
}

const APOLOGY_PARAGRAPHS = [
  "I know things haven't been perfect, and maybe I hurt you without realizing it.",
  'I never wanted to make you feel that way. Sometimes I make mistakes, and I know that saying sorry cannot immediately change everything.',
  "But I genuinely want you to know that I regret it. I don't expect everything to become okay instantly.",
  'I just wanted to acknowledge my mistake and let you know that your feelings matter.',
  'Some words come late, but they can still be sincere.',
];

/**
 * Screen 2 — The Apology
 * Presents the sincere apology inside a refined frosted glassmorphism card with
 * subtle Lottie celestial pulse, soft divider glow, and staggered paragraph reveals.
 */
export function Apology({ onContinue, reducedMotion }: ApologyProps) {
  return (
    <motion.section
      key="screen-apology"
      aria-labelledby="apology-heading"
      initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      exit={{ opacity: 0, y: -24, filter: 'blur(8px)' }}
      transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
      className="cosmic-scroll relative z-10 flex min-h-screen w-full items-center justify-center px-5 py-24 sm:px-8"
    >
      {/* Soft floating ambient orbs framing the card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[10%] top-[18%] h-40 w-40 rounded-full bg-[#8B5CF6]/20 blur-[70px] animate-float-gentle"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[16%] right-[12%] h-48 w-48 rounded-full bg-[#38BDF8]/15 blur-[80px] animate-float-gentle"
        style={{ animationDelay: '2.2s' }}
      />

      <div className="mx-auto w-full max-w-2xl">
        <GlassCard glow="violet">
          <div className="px-6 py-10 sm:px-12 sm:py-14 md:px-14">
            {/* Subtle Lottie constellation header accent */}
            <div className="mb-6 flex flex-col items-center text-center">
              <LottieAccent
                animationData={celestialPulse}
                reducedMotion={reducedMotion}
                className="h-16 w-16 sm:h-20 sm:w-20"
              />
              <span className="font-label mt-2 text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-[#C4B5FD]/75">
                From A Quiet Place
              </span>
              <motion.h2
                id="apology-heading"
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="font-editorial mt-3 text-4xl sm:text-5xl md:text-[56px] font-light leading-[1.1] tracking-[-0.015em] text-cosmic-gradient text-lavender-glow"
              >
                I&apos;m genuinely Sorry.
              </motion.h2>

              {/* Soft luminous hairline divider */}
              <motion.div
                aria-hidden="true"
                initial={reducedMotion ? false : { scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="mt-7 h-px w-32 bg-gradient-to-r from-transparent via-[#C4B5FD]/55 to-transparent"
              />
            </div>

            {/* Staggered viewport-aware paragraphs */}
            <div className="space-y-5 sm:space-y-6 text-center sm:text-left">
              {APOLOGY_PARAGRAPHS.map((paragraph, index) => {
                const isLast = index === APOLOGY_PARAGRAPHS.length - 1;
                return (
                  <motion.p
                    key={index}
                    initial={reducedMotion ? false : { opacity: 0, y: 18, filter: 'blur(4px)' }}
                    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.8,
                      delay: reducedMotion ? 0 : 0.28 + index * 0.22,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={
                      isLast
                        ? 'font-editorial pt-2 text-2xl sm:text-[27px] italic font-normal leading-snug text-[#C4B5FD] text-center'
                        : 'text-[15px] sm:text-[17px] font-light leading-[1.82] text-[#F8FAFC]/84'
                    }
                  >
                    {paragraph}
                  </motion.p>
                );
              })}
            </div>

            {/* Continue action */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: reducedMotion ? 0 : 1.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-10 sm:mt-12 flex justify-center"
            >
              <PrimaryButton
                onClick={onContinue}
                variant="primary"
                ariaLabel="Continue to the forgiveness question"
                icon={<ArrowRight className="h-4 w-4 text-[#C4B5FD]" aria-hidden="true" />}
              >
                Continue
              </PrimaryButton>
            </motion.div>
          </div>
        </GlassCard>
      </div>
    </motion.section>
  );
}
