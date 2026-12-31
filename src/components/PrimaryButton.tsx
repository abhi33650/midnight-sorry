import { type ReactNode } from 'react';
import { motion } from 'framer-motion';

interface PrimaryButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost';
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  ariaLabel?: string;
  className?: string;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
}

/**
 * Interactive button with animated gradient hairline border (primary), calm frosted
 * glass border (secondary), subtle sheen sweep, keyboard focus ring, and tactile press feel.
 */
export function PrimaryButton({
  children,
  onClick,
  variant = 'primary',
  type = 'button',
  disabled = false,
  ariaLabel,
  className = '',
  icon,
  iconPosition = 'right',
}: PrimaryButtonProps) {
  const base =
    'group relative inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full px-7 sm:px-8 py-3.5 text-sm sm:text-[15px] font-medium tracking-wide transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50 select-none';

  const variants: Record<NonNullable<PrimaryButtonProps['variant']>, string> = {
    primary:
      'neon-border-btn btn-sheen bg-gradient-to-r from-[#5B4CE6]/85 via-[#7C3AED]/85 to-[#4F46E5]/85 text-[#F8FAFC] shadow-[0_12px_38px_rgba(139,92,246,0.34)] hover:shadow-[0_16px_48px_rgba(56,189,248,0.32)] hover:brightness-110 backdrop-blur-md',
    secondary:
      'btn-sheen border border-[#C4B5FD]/30 bg-[#10152B]/65 text-[#F8FAFC]/90 backdrop-blur-xl shadow-[0_10px_30px_rgba(4,6,18,0.45)] hover:border-[#C4B5FD]/60 hover:bg-[#181F3D]/80 hover:text-white',
    ghost:
      'border border-white/15 bg-white/[0.04] text-[#C4B5FD] hover:border-[#C4B5FD]/40 hover:bg-white/[0.08] hover:text-white backdrop-blur-md',
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      whileHover={disabled ? undefined : { scale: 1.025, y: -1 }}
      whileTap={disabled ? undefined : { scale: 0.975 }}
      transition={{ type: 'spring', stiffness: 360, damping: 24 }}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {variant !== 'ghost' && (
        <span className="btn-sheen-clip" aria-hidden="true">
          <span className="btn-sheen-layer" />
        </span>
      )}
      {icon && iconPosition === 'left' && (
        <span className="inline-flex shrink-0 items-center transition-transform duration-300 group-hover:-translate-x-0.5">
          {icon}
        </span>
      )}
      <span className="relative z-[1] whitespace-nowrap">{children}</span>
      {icon && iconPosition === 'right' && (
        <span className="relative z-[1] inline-flex shrink-0 items-center transition-transform duration-300 group-hover:translate-x-1">
          {icon}
        </span>
      )}
    </motion.button>
  );
}
