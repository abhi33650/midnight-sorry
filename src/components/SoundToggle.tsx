import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';

interface SoundToggleProps {
  isEnabled: boolean;
  isSupported: boolean;
  onToggle: () => void;
}

/**
 * Floating accessible audio control allowing visitors to opt in to the generative
 * midnight ambient soundtrack and subtle interaction chimes.
 */
export function SoundToggle({ isEnabled, isSupported, onToggle }: SoundToggleProps) {
  if (!isSupported) return null;

  return (
    <motion.button
      type="button"
      onClick={onToggle}
      aria-label={isEnabled ? 'Mute ambient sound' : 'Enable ambient sound'}
      aria-pressed={isEnabled}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.35 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.94 }}
      className="fixed right-4 top-4 sm:right-7 sm:top-6 z-40 inline-flex items-center gap-2 rounded-full border border-[#C4B5FD]/25 bg-[#10152B]/65 px-3.5 py-2 text-xs font-medium tracking-wider text-[#F8FAFC]/90 backdrop-blur-xl shadow-[0_8px_28px_rgba(4,6,18,0.45)] transition-colors duration-300 hover:border-[#C4B5FD]/55 hover:bg-[#181F3D]/80"
    >
      {isEnabled ? (
        <>
          <Volume2 className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
          <span className="font-label hidden sm:inline uppercase text-[11px] text-[#C4B5FD]">
            Sound On
          </span>
          <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
            <span className="eq-bar h-full w-[2px] rounded-full bg-[#38BDF8]" style={{ animationDelay: '0s' }} />
            <span className="eq-bar h-full w-[2px] rounded-full bg-[#C4B5FD]" style={{ animationDelay: '0.22s' }} />
            <span className="eq-bar h-full w-[2px] rounded-full bg-[#8B5CF6]" style={{ animationDelay: '0.45s' }} />
          </span>
        </>
      ) : (
        <>
          <VolumeX className="h-3.5 w-3.5 text-[#C4B5FD]/75" aria-hidden="true" />
          <span className="font-label hidden sm:inline uppercase text-[11px] text-[#F8FAFC]/70">
            Sound Off
          </span>
        </>
      )}
    </motion.button>
  );
}
