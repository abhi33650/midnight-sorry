import { useEffect, useRef } from 'react';
import type { PointerPosition } from '../hooks/useMouseParallax';

interface StarFieldProps {
  pointer: PointerPosition;
  reducedMotion: boolean;
  /** Boosts glow and gentle upward drift during the forgiveness celebration */
  celebrate?: boolean;
}

interface Star {
  x: number;
  y: number;
  radius: number;
  depth: number;
  alpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  vx: number;
  vy: number;
  color: string;
  shape: 'dot' | 'diamond' | 'cross';
}

const STAR_COLORS = ['#F8FAFC', '#E2E8F0', '#C4B5FD', '#A5B4FC', '#7DD3FC', '#DDD6FE'];

/**
 * High-performance HTML5 Canvas starfield with multi-depth parallax, subtle twinkling,
 * and floating geometric starlight dust (circles, diamonds, and four-point glints — zero hearts).
 * Automatically adapts particle count for mobile viewports and low-end screens.
 */
export function StarField({ pointer, reducedMotion, celebrate = false }: StarFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<PointerPosition>(pointer);
  const celebrateRef = useRef<boolean>(celebrate);

  useEffect(() => {
    pointerRef.current = pointer;
  }, [pointer]);

  useEffect(() => {
    celebrateRef.current = celebrate;
  }, [celebrate]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let stars: Star[] = [];
    let rafId = 0;

    const computeStarCount = () => {
      const area = width * height;
      const isMobile = width < 768;
      if (reducedMotion) return isMobile ? 48 : 88;
      if (isMobile) return Math.min(82, Math.max(52, Math.floor(area / 5600)));
      return Math.min(185, Math.max(105, Math.floor(area / 9200)));
    };

    const seedStars = () => {
      const count = computeStarCount();
      stars = Array.from({ length: count }, (_, idx) => {
        const depth = Math.random() * 0.85 + 0.15;
        const isHeroStar = idx % 14 === 0;
        const isDiamond = idx % 19 === 0;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          radius: isHeroStar ? Math.random() * 1.4 + 1.6 : Math.random() * 1.2 + 0.45 * depth,
          depth,
          alpha: Math.random() * 0.55 + 0.25,
          twinkleSpeed: Math.random() * 0.018 + 0.006,
          twinklePhase: Math.random() * Math.PI * 2,
          vx: (Math.random() - 0.5) * 0.14 * depth,
          vy: -(Math.random() * 0.16 + 0.03) * depth,
          color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
          shape: isHeroStar ? 'cross' : isDiamond ? 'diamond' : 'dot',
        };
      });
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedStars();
    };

    const drawDiamond = (x: number, y: number, r: number) => {
      ctx.beginPath();
      ctx.moveTo(x, y - r * 1.6);
      ctx.lineTo(x + r * 1.2, y);
      ctx.lineTo(x, y + r * 1.6);
      ctx.lineTo(x - r * 1.2, y);
      ctx.closePath();
      ctx.fill();
    };

    const drawFourPointStar = (x: number, y: number, r: number) => {
      const inner = r * 0.28;
      const outer = r * 2.4;
      ctx.beginPath();
      ctx.moveTo(x, y - outer);
      ctx.lineTo(x + inner, y - inner);
      ctx.lineTo(x + outer, y);
      ctx.lineTo(x + inner, y + inner);
      ctx.lineTo(x, y + outer);
      ctx.lineTo(x - inner, y + inner);
      ctx.lineTo(x - outer, y);
      ctx.lineTo(x - inner, y - inner);
      ctx.closePath();
      ctx.fill();
    };

    const renderFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      const ptr = pointerRef.current;
      const boost = celebrateRef.current ? 1.45 : 1;

      for (let i = 0; i < stars.length; i += 1) {
        const star = stars[i];

        if (!reducedMotion) {
          star.x += star.vx * boost;
          star.y += star.vy * (celebrateRef.current ? 2.8 : 1);

          if (star.y < -12) {
            star.y = height + 12;
            star.x = Math.random() * width;
          }
          if (star.x < -12) star.x = width + 12;
          if (star.x > width + 12) star.x = -12;
        }

        const parallaxX = reducedMotion ? 0 : ptr.x * -24 * star.depth;
        const parallaxY = reducedMotion ? 0 : ptr.y * -18 * star.depth;
        const drawX = star.x + parallaxX;
        const drawY = star.y + parallaxY;

        const twinkle = reducedMotion
          ? 0.85
          : 0.52 + 0.48 * Math.sin(time * 0.001 * (star.twinkleSpeed * 120) + star.twinklePhase);
        const alpha = Math.min(1, star.alpha * twinkle * (celebrateRef.current ? 1.3 : 1));

        ctx.globalAlpha = alpha;
        ctx.fillStyle = star.color;

        if (star.shape === 'cross') {
          ctx.shadowBlur = 10 * boost;
          ctx.shadowColor = star.color;
          drawFourPointStar(drawX, drawY, star.radius);
          ctx.shadowBlur = 0;
        } else if (star.shape === 'diamond') {
          drawDiamond(drawX, drawY, star.radius);
        } else {
          if (star.depth > 0.72) {
            ctx.shadowBlur = 6 * boost;
            ctx.shadowColor = star.color;
          }
          ctx.beginPath();
          ctx.arc(drawX, drawY, star.radius, 0, Math.PI * 2);
          ctx.fill();
          if (star.depth > 0.72) {
            ctx.shadowBlur = 0;
          }
        }
      }

      ctx.globalAlpha = 1;

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    resize();
    if (reducedMotion) {
      renderFrame(0);
    } else {
      rafId = window.requestAnimationFrame(renderFrame);
    }

    let resizeTimer: number | null = null;
    const onResize = () => {
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resize();
        if (reducedMotion) renderFrame(0);
      }, 160);
    };

    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[1]"
      aria-hidden="true"
    />
  );
}
