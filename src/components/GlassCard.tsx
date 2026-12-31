import { type ReactNode, useState } from 'react';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  glow?: 'violet' | 'sky' | 'calm';
}

/**
 * Premium glassmorphism surface featuring frosted backdrop blur, subtle gradient
 * neon hairline border, inner specular highlight, and gentle desktop hover edge sheen.
 */
export function GlassCard({ children, className = '', glow = 'violet' }: GlassCardProps) {
  const [spotlight, setSpotlight] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 0,
    active: false,
  });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / (rect.width || 1)) * 100;
    const y = ((event.clientY - rect.top) / (rect.height || 1)) * 100;
    setSpotlight({ x, y, active: true });
  };

  const handlePointerLeave = () => {
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  const borderGradient =
    glow === 'sky'
      ? 'linear-gradient(145deg, rgba(56, 189, 248, 0.45) 0%, rgba(196, 181, 253, 0.22) 50%, rgba(139, 92, 246, 0.3) 100%)'
      : glow === 'calm'
        ? 'linear-gradient(145deg, rgba(165, 180, 252, 0.32) 0%, rgba(99, 102, 241, 0.14) 50%, rgba(56, 189, 248, 0.2) 100%)'
        : 'linear-gradient(145deg, rgba(196, 181, 253, 0.38) 0%, rgba(139, 92, 246, 0.18) 45%, rgba(56, 189, 248, 0.28) 100%)';

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative rounded-[28px] p-[1px] shadow-glass ${className}`}
      style={{ background: borderGradient }}
    >
      <div className="glass-surface relative overflow-hidden rounded-[27px]">
        {/* Interactive subtle radial edge sheen following cursor */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: spotlight.active ? 1 : 0,
            background: `radial-gradient(420px circle at ${spotlight.x}% ${spotlight.y}%, rgba(196, 181, 253, 0.12), transparent 60%)`,
          }}
        />
        {/* Soft top inner specular highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
        />
        <div className="relative z-[1]">{children}</div>
      </div>
    </div>
  );
}
