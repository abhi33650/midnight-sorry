import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowRight, Sparkles } from 'lucide-react';
import { AnimatedOrb } from '../components/AnimatedOrb';
import { PrimaryButton } from '../components/PrimaryButton';
import type { PointerPosition } from '../hooks/useMouseParallax';

interface WelcomeProps {
  onOpen: () => void;
  pointer: PointerPosition;
  reducedMotion: boolean;
}

/**
 * Screen 1 — Cinematic Welcome
 * Features the large 3D-style glowing abstract orb with two orbiting rings,
 * poetic minimal typography, and a glowing button transition to the apology.
 */
export function Welcome({ onOpen, pointer, reducedMotion }: WelcomeProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(
        '.welcome-eyebrow',
        { opacity: 0, y: 16, letterSpacing: '0.4em' },
        { opacity: 1, y: 0, letterSpacing: '0.28em', duration: 0.9 }
      )
        .fromTo(
          '.welcome-heading-line',
          { opacity: 0, y: 28, filter: 'blur(8px)' },
          { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.95, stagger: 0.16 },
          '-=0.45'
        )
        .fromTo(
          '.welcome-desc',
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.85 },
          '-=0.5'
        )
        .fromTo(
          '.welcome-cta',
          { opacity: 0, y: 16, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.75 },
          '-=0.45'
        );
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <motion.section
      ref={sectionRef}
      key="screen-welcome"
      aria-labelledby="welcome-heading"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.97, filter: 'blur(10px)' }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex min-h-screen w-full flex-col items-center justify-center px-5 py-16 sm:px-8"
    >
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        {/* Eyebrow micro-label */}
        <div className="welcome-eyebrow mb-5 sm:mb-6 inline-flex items-center gap-2 rounded-full border border-[#C4B5FD]/20 bg-[#10152B]/45 px-4 py-1.5 backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
          <span className="font-label text-[11px] sm:text-xs font-medium uppercase tracking-[0.28em] text-[#C4B5FD]">
            A Little Something For You
          </span>
        </div>

        {/* Centerpiece 3D-style abstract orb with two orbiting rings */}
        <div className="relative my-3 sm:my-4 flex items-center justify-center">
          <AnimatedOrb
            pointer={pointer}
            reducedMotion={reducedMotion}
            size="lg"
            variant="default"
            showRings
          />
        </div>

        {/* Editorial display heading */}
        <h1
          id="welcome-heading"
          className="font-editorial mt-5 sm:mt-6 text-5xl sm:text-6xl md:text-[68px] lg:text-[78px] font-light leading-[1.03] tracking-[-0.02em] text-[#F8FAFC]"
        >
          <span className="welcome-heading-line block text-[#C4B5FD]/90 italic font-normal">
            Hey...
          </span>
          <span className="welcome-heading-line block text-cosmic-gradient text-lavender-glow mt-1">
            Can We Talk?
          </span>
        </h1>

        {/* Subtitle */}
        <p className="welcome-desc mt-4 sm:mt-5 max-w-xl text-base sm:text-lg font-light leading-relaxed text-[#F8FAFC]/75">
          Sometimes words are difficult to say, but some things deserve to be expressed.
        </p>

        {/* Primary CTA */}
        <div className="welcome-cta mt-8 sm:mt-9">
          <PrimaryButton
            onClick={onOpen}
            variant="primary"
            ariaLabel="Open this message and proceed to the apology"
            icon={<ArrowRight className="h-4 w-4 text-[#C4B5FD]" aria-hidden="true" />}
          >
            Open This Message
          </PrimaryButton>
        </div>
      </div>
    </motion.section>
  );
}
