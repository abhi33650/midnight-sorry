import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { GalaxyBackground } from './components/GalaxyBackground';
import { LoadingScreen } from './components/LoadingScreen';
import { ScreenProgress } from './components/ScreenProgress';
import { ShootingStars } from './components/ShootingStars';
import { SoundToggle } from './components/SoundToggle';
import { StarField } from './components/StarField';
import { useMouseParallax } from './hooks/useMouseParallax';
import { useReducedMotion } from './hooks/useReducedMotion';
import { useSound } from './hooks/useSound';
import { Apology } from './sections/Apology';
import { FinalMessage } from './sections/FinalMessage';
import { Forgiveness } from './sections/Forgiveness';
import { Welcome } from './sections/Welcome';
import type { ForgivenessOutcome, ScreenId } from './types';
import { launchGalaxyCelebration } from './utils/galaxyCelebration';

export default function App() {
  const reducedMotion = useReducedMotion();
  const pointer = useMouseParallax(!reducedMotion);
  const { isEnabled: soundEnabled, isSupported: soundSupported, toggleSound, playChime } = useSound();

  const [isLoading, setIsLoading] = useState(true);
  const [screen, setScreen] = useState<ScreenId>('welcome');
  const [outcome, setOutcome] = useState<ForgivenessOutcome>(null);
  const [needsTimeShown, setNeedsTimeShown] = useState(false);
  const [isCelebrating, setIsCelebrating] = useState(false);

  const transitionTimerRef = useRef<number | null>(null);
  const cleanupConfettiRef = useRef<(() => void) | null>(null);

  const clearPendingEffects = useCallback(() => {
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
    if (cleanupConfettiRef.current) {
      cleanupConfettiRef.current();
      cleanupConfettiRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearPendingEffects();
    };
  }, [clearPendingEffects]);

  // Smoothly return viewport to top on screen transitions
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  }, [screen, reducedMotion]);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  const handleOpenMessage = useCallback(() => {
    playChime('open');
    setScreen('apology');
  }, [playChime]);

  const handleContinueToQuestion = useCallback(() => {
    playChime('soft');
    setScreen('forgiveness');
  }, [playChime]);

  const handleForgive = useCallback(() => {
    if (isCelebrating) return;
    clearPendingEffects();
    setOutcome('forgiven');
    setIsCelebrating(true);
    playChime('celebrate');
    cleanupConfettiRef.current = launchGalaxyCelebration(reducedMotion);

    transitionTimerRef.current = window.setTimeout(
      () => {
        setScreen('final');
        setIsCelebrating(false);
      },
      reducedMotion ? 550 : 1850
    );
  }, [clearPendingEffects, isCelebrating, playChime, reducedMotion]);

  const handleNeedTime = useCallback(() => {
    clearPendingEffects();
    setIsCelebrating(false);
    setOutcome('time');
    setNeedsTimeShown(true);
    playChime('gentle');
  }, [clearPendingEffects, playChime]);

  const handleProceedAfterTime = useCallback(() => {
    playChime('gentle');
    setScreen('final');
  }, [playChime]);

  const handleRestart = useCallback(() => {
    clearPendingEffects();
    playChime('soft');
    setIsCelebrating(false);
    setNeedsTimeShown(false);
    setOutcome(null);
    setScreen('welcome');
  }, [clearPendingEffects, playChime]);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#080B18] text-[#F8FAFC]">
      {/* Skip link for keyboard accessibility */}
      <a
        href="#main-stage"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:border focus:border-[#38BDF8] focus:bg-[#10152B] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-[#F8FAFC]"
      >
        Skip to content
      </a>

      {/* Persistent multi-layer midnight galaxy environment */}
      <GalaxyBackground
        screen={screen}
        outcome={outcome}
        pointer={pointer}
        reducedMotion={reducedMotion}
      />
      <StarField
        pointer={pointer}
        reducedMotion={reducedMotion}
        celebrate={isCelebrating || (screen === 'final' && outcome === 'forgiven')}
      />
      <ShootingStars reducedMotion={reducedMotion} />

      {/* Custom animated loading screen */}
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen onComplete={handleLoadingComplete} reducedMotion={reducedMotion} />
        )}
      </AnimatePresence>

      {/* Optional ambient sound toggle */}
      {!isLoading && (
        <SoundToggle
          isEnabled={soundEnabled}
          isSupported={soundSupported}
          onToggle={toggleSound}
        />
      )}

      {/* Subtle brand signature top-left */}
      {!isLoading && (
        <header className="pointer-events-none fixed left-5 top-5 sm:left-8 sm:top-7 z-30">
          <span className="font-label text-[10px] sm:text-[11px] uppercase tracking-[0.34em] text-[#F8FAFC]/50">
            Midnight Sorry
          </span>
        </header>
      )}

      {/* Interactive four-screen storytelling stage */}
      <main id="main-stage" className="relative z-10 min-h-screen w-full">
        {!isLoading && (
          <AnimatePresence mode="wait">
            {screen === 'welcome' && (
              <Welcome
                key="welcome"
                onOpen={handleOpenMessage}
                pointer={pointer}
                reducedMotion={reducedMotion}
              />
            )}

            {screen === 'apology' && (
              <Apology
                key="apology"
                onContinue={handleContinueToQuestion}
                reducedMotion={reducedMotion}
              />
            )}

            {screen === 'forgiveness' && (
              <Forgiveness
                key="forgiveness"
                onForgive={handleForgive}
                onNeedTime={handleNeedTime}
                onProceedAfterTime={handleProceedAfterTime}
                needsTimeShown={needsTimeShown}
                isCelebrating={isCelebrating}
                pointer={pointer}
                reducedMotion={reducedMotion}
              />
            )}

            {screen === 'final' && (
              <FinalMessage
                key="final"
                outcome={outcome}
                onRestart={handleRestart}
                pointer={pointer}
                reducedMotion={reducedMotion}
              />
            )}
          </AnimatePresence>
        )}
      </main>

      {/* Minimal story progress indicator */}
      {!isLoading && <ScreenProgress currentScreen={screen} />}
    </div>
  );
}
