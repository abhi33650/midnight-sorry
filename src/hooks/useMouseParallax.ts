import { useEffect, useRef, useState } from 'react';

export interface PointerPosition {
  /** Normalized X from -1 (left) to 1 (right) */
  x: number;
  /** Normalized Y from -1 (top) to 1 (bottom) */
  y: number;
  /** Viewport X in pixels */
  px: number;
  /** Viewport Y in pixels */
  py: number;
  active: boolean;
}

const INITIAL_POINTER: PointerPosition = {
  x: 0,
  y: 0,
  px: 0,
  py: 0,
  active: false,
};

/**
 * Tracks desktop pointer position smoothly via requestAnimationFrame for subtle
 * parallax and ambient background lighting. Automatically disabled on touch devices
 * and when prefers-reduced-motion is enabled.
 */
export function useMouseParallax(enabled: boolean): PointerPosition {
  const [position, setPosition] = useState<PointerPosition>(INITIAL_POINTER);
  const targetRef = useRef<PointerPosition>(INITIAL_POINTER);
  const currentRef = useRef<PointerPosition>(INITIAL_POINTER);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') {
      setPosition(INITIAL_POINTER);
      return;
    }

    const isFinePointer =
      typeof window.matchMedia === 'function' && window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) {
      return;
    }

    let running = false;

    const tick = () => {
      const target = targetRef.current;
      const cur = currentRef.current;
      const ease = 0.08;

      const nx = cur.x + (target.x - cur.x) * ease;
      const ny = cur.y + (target.y - cur.y) * ease;
      const npx = cur.px + (target.px - cur.px) * ease;
      const npy = cur.py + (target.py - cur.py) * ease;

      currentRef.current = { x: nx, y: ny, px: npx, py: npy, active: target.active };
      setPosition(currentRef.current);

      const settled =
        Math.abs(target.x - nx) < 0.001 &&
        Math.abs(target.y - ny) < 0.001 &&
        Math.abs(target.px - npx) < 0.4 &&
        Math.abs(target.py - npy) < 0.4;

      if (!settled) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        running = false;
        rafRef.current = null;
      }
    };

    const scheduleTick = () => {
      if (!running) {
        running = true;
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const width = window.innerWidth || 1;
      const height = window.innerHeight || 1;
      targetRef.current = {
        x: (event.clientX / width) * 2 - 1,
        y: (event.clientY / height) * 2 - 1,
        px: event.clientX,
        py: event.clientY,
        active: true,
      };
      scheduleTick();
    };

    const handleLeave = () => {
      targetRef.current = {
        ...targetRef.current,
        x: 0,
        y: 0,
        active: false,
      };
      scheduleTick();
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [enabled]);

  return position;
}
