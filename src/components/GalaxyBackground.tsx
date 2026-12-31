import { useState } from 'react';
import { NEBULA_ASSETS } from '../assets/nebulaAssets';
import type { PointerPosition } from '../hooks/useMouseParallax';
import type { ForgivenessOutcome, ScreenId } from '../types';

interface GalaxyBackgroundProps {
  screen: ScreenId;
  outcome: ForgivenessOutcome;
  pointer: PointerPosition;
  reducedMotion: boolean;
}

/**
 * Multi-layer Midnight Galaxy backdrop combining curated Unsplash nebula photography
 * (with automatic graceful fallback to layered CSS nebula gradients), animated aurora
 * light bands, vignette framing, and subtle desktop mouse-responsive ambient lighting.
 */
export function GalaxyBackground({
  screen,
  outcome,
  pointer,
  reducedMotion,
}: GalaxyBackgroundProps) {
  const [primaryLoaded, setPrimaryLoaded] = useState(false);
  const [primaryFailed, setPrimaryFailed] = useState(false);
  const [secondaryLoaded, setSecondaryLoaded] = useState(false);
  const [secondaryFailed, setSecondaryFailed] = useState(false);

  const isCelebratory = screen === 'final' && outcome === 'forgiven';
  const isCalm = outcome === 'time';

  const parallaxX = reducedMotion ? 0 : pointer.x * -18;
  const parallaxY = reducedMotion ? 0 : pointer.y * -14;

  const activeNebula = isCelebratory ? NEBULA_ASSETS.celebration : NEBULA_ASSETS.primary;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#080B18]"
      aria-hidden="true"
    >
      {/* Layer 0: Base deep midnight gradient */}
      <div
        className="absolute inset-0 transition-all duration-1000"
        style={{
          background: isCelebratory
            ? 'radial-gradient(circle at 50% 35%, #1d1546 0%, #10152B 42%, #080B18 100%)'
            : isCalm
              ? 'radial-gradient(circle at 50% 40%, #121735 0%, #0b1024 52%, #080B18 100%)'
              : 'radial-gradient(circle at 50% 42%, #16183b 0%, #10152B 48%, #080B18 100%)',
        }}
      />

      {/* Layer 1: Primary Unsplash deep-space imagery with graceful CSS fallback */}
      <div
        className="absolute -inset-6 transition-transform duration-700 ease-out"
        style={{
          transform: `translate3d(${parallaxX * 0.45}px, ${parallaxY * 0.45}px, 0) scale(1.06)`,
        }}
      >
        <div
          className="absolute inset-0"
          style={{ background: activeNebula.fallbackGradient }}
        />
        {!primaryFailed && (
          <img
            src={activeNebula.url}
            alt=""
            loading="lazy"
            decoding="async"
            onLoad={() => setPrimaryLoaded(true)}
            onError={() => setPrimaryFailed(true)}
            className="h-full w-full object-cover transition-opacity duration-1000 mix-blend-screen"
            style={{
              opacity: primaryLoaded ? (isCalm ? 0.14 : activeNebula.opacity) : 0,
              filter: 'saturate(115%) contrast(108%) brightness(0.85)',
            }}
          />
        )}
      </div>

      {/* Layer 2: Secondary purple/blue nebula depth layer (parallax wrapper + drift child) */}
      <div
        className="absolute -inset-8 transition-transform duration-700 ease-out"
        style={{
          transform: `translate3d(${parallaxX * 0.75}px, ${parallaxY * 0.75}px, 0)`,
        }}
      >
        <div className="relative h-full w-full animate-nebula-b">
          <div
            className="absolute inset-0"
            style={{ background: NEBULA_ASSETS.secondary.fallbackGradient }}
          />
          {!secondaryFailed && (
            <img
              src={NEBULA_ASSETS.secondary.url}
              alt=""
              loading="lazy"
              decoding="async"
              onLoad={() => setSecondaryLoaded(true)}
              onError={() => setSecondaryFailed(true)}
              className="h-full w-full object-cover transition-opacity duration-1000 mix-blend-screen"
              style={{
                opacity: secondaryLoaded ? (isCalm ? 0.08 : NEBULA_ASSETS.secondary.opacity) : 0,
                filter: 'hue-rotate(8deg) saturate(120%) blur(1px)',
              }}
            />
          )}
        </div>
      </div>

      {/* Layer 3: Animated procedural violet & indigo nebula clouds */}
      <div
        className="absolute -top-[18%] -left-[12%] h-[68vh] w-[68vw] max-w-[920px] rounded-full blur-[110px] animate-nebula-a"
        style={{
          background: isCalm
            ? 'radial-gradient(circle, rgba(99, 102, 241, 0.24) 0%, rgba(139, 92, 246, 0.08) 48%, transparent 74%)'
            : 'radial-gradient(circle, rgba(139, 92, 246, 0.34) 0%, rgba(99, 102, 241, 0.16) 46%, transparent 74%)',
        }}
      />
      <div
        className="absolute -bottom-[20%] -right-[10%] h-[64vh] w-[64vw] max-w-[860px] rounded-full blur-[115px] animate-nebula-b"
        style={{
          background: isCelebratory
            ? 'radial-gradient(circle, rgba(56, 189, 248, 0.3) 0%, rgba(196, 181, 253, 0.18) 48%, transparent 74%)'
            : 'radial-gradient(circle, rgba(56, 189, 248, 0.2) 0%, rgba(99, 102, 241, 0.12) 48%, transparent 74%)',
        }}
      />

      {/* Layer 4: Soft diagonal aurora ribbon */}
      <div
        className="absolute top-[12%] -left-[15%] h-[36vh] w-[130vw] blur-[95px] animate-aurora"
        style={{
          background: isCalm
            ? 'linear-gradient(90deg, transparent 5%, rgba(99, 102, 241, 0.14) 35%, rgba(56, 189, 248, 0.12) 65%, transparent 95%)'
            : 'linear-gradient(90deg, transparent 5%, rgba(139, 92, 246, 0.18) 32%, rgba(196, 181, 253, 0.16) 52%, rgba(56, 189, 248, 0.16) 72%, transparent 95%)',
        }}
      />

      {/* Layer 5: Mouse-responsive ambient lighting spotlight (desktop only) */}
      {!reducedMotion && pointer.active && (
        <div
          className="absolute h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px] transition-opacity duration-500"
          style={{
            left: `${pointer.px}px`,
            top: `${pointer.py}px`,
            background:
              'radial-gradient(circle, rgba(196, 181, 253, 0.14) 0%, rgba(56, 189, 248, 0.08) 42%, transparent 72%)',
          }}
        />
      )}

      {/* Layer 6: Subtle cinematic radial vignette & depth polish */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 36%, rgba(8, 11, 24, 0.56) 78%, rgba(4, 6, 14, 0.88) 100%)',
        }}
      />
    </div>
  );
}
