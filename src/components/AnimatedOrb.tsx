import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import type { PointerPosition } from '../hooks/useMouseParallax';

interface AnimatedOrbProps {
  pointer?: PointerPosition;
  reducedMotion: boolean;
  size?: 'lg' | 'md' | 'sm';
  variant?: 'default' | 'celebrate' | 'calm';
  showRings?: boolean;
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<AnimatedOrbProps['size']>, string> = {
  lg: 'h-44 w-44 sm:h-52 sm:w-52 md:h-56 md:w-56 lg:h-64 lg:w-64',
  md: 'h-32 w-32 sm:h-36 sm:w-36',
  sm: 'h-24 w-24 sm:h-28 sm:w-28',
};

/**
 * 3D-style glowing cosmic abstract orb with layered subsurface plasma lighting,
 * specular atmosphere, and two independent tilted orbiting rings carrying glowing light nodes.
 * Uses GSAP for silky entrance choreography and desktop mouse tilt parallax.
 */
export function AnimatedOrb({
  pointer,
  reducedMotion,
  size = 'lg',
  variant = 'default',
  showRings = true,
  className = '',
}: AnimatedOrbProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scale: 0.78, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.3, ease: 'power3.out' }
      );
      gsap.to(el, {
        y: -10,
        duration: 4.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  const tiltX = reducedMotion || !pointer ? 0 : pointer.y * -8;
  const tiltY = reducedMotion || !pointer ? 0 : pointer.x * 10;

  const coreGradient =
    variant === 'celebrate'
      ? 'radial-gradient(circle at 32% 28%, #FFFFFF 0%, #DDD6FE 16%, #8B5CF6 44%, #38BDF8 74%, #10152B 100%)'
      : variant === 'calm'
        ? 'radial-gradient(circle at 34% 30%, #E0E7FF 0%, #A5B4FC 22%, #6366F1 52%, #1E254D 84%, #0B0F23 100%)'
        : 'radial-gradient(circle at 30% 28%, #F8FAFC 0%, #C4B5FD 15%, #8B5CF6 42%, #4338CA 68%, #0E132B 95%)';

  const haloColor =
    variant === 'celebrate'
      ? 'radial-gradient(circle, rgba(139, 92, 246, 0.48) 0%, rgba(56, 189, 248, 0.28) 42%, transparent 72%)'
      : variant === 'calm'
        ? 'radial-gradient(circle, rgba(99, 102, 241, 0.34) 0%, rgba(56, 189, 248, 0.14) 46%, transparent 72%)'
        : 'radial-gradient(circle, rgba(139, 92, 246, 0.42) 0%, rgba(56, 189, 248, 0.2) 44%, transparent 72%)';

  return (
    <div
      ref={containerRef}
      className={`relative flex items-center justify-center select-none ${SIZE_CLASSES[size]} ${className}`}
      style={{
        perspective: '1000px',
      }}
      aria-hidden="true"
    >
      <div
        className="relative flex h-full w-full items-center justify-center transition-transform duration-300 ease-out"
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
        }}
      >
        {/* Outer atmospheric nebula halo */}
        <div
          className="absolute -inset-12 rounded-full blur-[42px] animate-orb-breathe"
          style={{ background: haloColor }}
        />

        {/* Secondary tight corona ring */}
        <div
          className="absolute -inset-3 rounded-full opacity-60 blur-[18px]"
          style={{
            background:
              'radial-gradient(circle, rgba(196, 181, 253, 0.32) 0%, rgba(56, 189, 248, 0.18) 54%, transparent 76%)',
          }}
        />

        {/* Orbiting Ring 1 — primary violet/sky tilted ellipse */}
        {showRings && (
          <div
            className="pointer-events-none absolute -inset-7 sm:-inset-9 flex items-center justify-center"
            style={{
              transform: 'rotateX(68deg) rotateY(-18deg)',
              transformStyle: 'preserve-3d',
            }}
          >
            <div
              className="relative h-full w-full rounded-full animate-orbit-a"
              style={{
                border: '1.5px solid rgba(196, 181, 253, 0.48)',
                boxShadow:
                  '0 0 22px rgba(139, 92, 246, 0.35), inset 0 0 18px rgba(56, 189, 248, 0.18)',
              }}
            >
              {/* Glowing satellite bead */}
              <span
                className="absolute -top-[5px] left-1/2 h-[9px] w-[9px] -translate-x-1/2 rounded-full bg-[#38BDF8]"
                style={{
                  boxShadow:
                    '0 0 14px 3px rgba(56, 189, 248, 0.9), 0 0 26px 6px rgba(139, 92, 246, 0.5)',
                }}
              />
              {/* Counter-balancing faint spark */}
              <span
                className="absolute -bottom-[3px] left-[28%] h-[5px] w-[5px] rounded-full bg-[#C4B5FD]"
                style={{ boxShadow: '0 0 10px 2px rgba(196, 181, 253, 0.8)' }}
              />
            </div>
          </div>
        )}

        {/* Orbiting Ring 2 — secondary cross-axis indigo/lavender orbit */}
        {showRings && (
          <div
            className="pointer-events-none absolute -inset-12 sm:-inset-14 flex items-center justify-center"
            style={{
              transform: 'rotateX(74deg) rotateY(24deg)',
              transformStyle: 'preserve-3d',
            }}
          >
            <div
              className="relative h-full w-full rounded-full animate-orbit-b"
              style={{
                border: '1px solid rgba(56, 189, 248, 0.38)',
                boxShadow: '0 0 16px rgba(56, 189, 248, 0.2)',
              }}
            >
              <span
                className="absolute top-1/2 -right-[4px] h-[8px] w-[8px] -translate-y-1/2 rounded-full bg-[#F8FAFC]"
                style={{
                  boxShadow:
                    '0 0 12px 2px rgba(248, 250, 252, 0.92), 0 0 24px 6px rgba(196, 181, 253, 0.6)',
                }}
              />
              <span
                className="absolute top-[18%] -left-[3px] h-[5px] w-[5px] rounded-full bg-[#8B5CF6]"
                style={{ boxShadow: '0 0 10px 2px rgba(139, 92, 246, 0.85)' }}
              />
            </div>
          </div>
        )}

        {/* Central 3D Luminous Sphere */}
        <div
          className="relative h-[68%] w-[68%] overflow-hidden rounded-full animate-orb-breathe"
          style={{
            background: coreGradient,
            boxShadow:
              '0 0 65px rgba(139, 92, 246, 0.5), 0 0 120px rgba(56, 189, 248, 0.25), inset -18px -22px 44px rgba(8, 11, 24, 0.78), inset 10px 10px 28px rgba(248, 250, 252, 0.38)',
          }}
        >
          {/* Swirling internal cosmic plasma */}
          <div
            className="absolute -inset-[25%] opacity-70 mix-blend-screen animate-orb-plasma"
            style={{
              background:
                'conic-gradient(from 0deg, transparent 0%, rgba(56, 189, 248, 0.45) 22%, transparent 45%, rgba(196, 181, 253, 0.5) 68%, transparent 100%)',
              filter: 'blur(12px)',
            }}
          />

          {/* Secondary subtle crescent sheen */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                'radial-gradient(circle at 28% 24%, rgba(255, 255, 255, 0.65) 0%, rgba(196, 181, 253, 0.22) 20%, transparent 48%)',
            }}
          />

          {/* Rim light at bottom-right horizon */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                'radial-gradient(circle at 82% 84%, rgba(56, 189, 248, 0.42) 0%, transparent 42%)',
            }}
          />

          {/* Crisp glass border hairline */}
          <div className="absolute inset-0 rounded-full border border-white/25" />
        </div>
      </div>
    </div>
  );
}
