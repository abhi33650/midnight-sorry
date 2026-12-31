import { useCallback, useEffect, useRef, useState } from 'react';

type ChimeType = 'open' | 'soft' | 'celebrate' | 'gentle';

interface AudioNodes {
  ctx: AudioContext;
  masterGain: GainNode;
  droneGain: GainNode;
  oscillators: OscillatorNode[];
  lfo: OscillatorNode;
  chordTimer: number | null;
}

// Warm celestial midnight chord voicings (Hz) — Dm9 / Fmaj7 / Cmaj9 / Am9 palette
const AMBIENT_CHORDS: number[][] = [
  [146.83, 220.0, 261.63, 329.63], // Dm7
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [130.81, 196.0, 246.94, 293.66], // Cmaj9
  [110.0, 164.81, 220.0, 246.94], // Am9
];

/**
 * Self-contained, royalty-free generative ambient audio engine built with the Web Audio API.
 * Produces a soft evolving midnight pad and delicate harmonic button chimes.
 * Never autoplays before explicit user interaction and fails gracefully if audio is unavailable.
 */
export function useSound() {
  const [isEnabled, setIsEnabled] = useState(false);
  const [isSupported] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return Boolean(
      window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    );
  });

  const audioRef = useRef<AudioNodes | null>(null);
  const chordIndexRef = useRef(0);

  const destroyAudio = useCallback(() => {
    const nodes = audioRef.current;
    if (!nodes) return;

    if (nodes.chordTimer !== null) {
      window.clearInterval(nodes.chordTimer);
    }

    try {
      const now = nodes.ctx.currentTime;
      nodes.masterGain.gain.cancelScheduledValues(now);
      nodes.masterGain.gain.setValueAtTime(nodes.masterGain.gain.value, now);
      nodes.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
    } catch {
      // Ignore audio teardown errors on closing tabs
    }

    window.setTimeout(() => {
      nodes.oscillators.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Already stopped
        }
      });
      try {
        nodes.lfo.stop();
        nodes.lfo.disconnect();
      } catch {
        // Already stopped
      }
      nodes.ctx.close().catch(() => {});
    }, 420);

    audioRef.current = null;
  }, []);

  const ensureAudioStarted = useCallback((): AudioNodes | null => {
    if (!isSupported) return null;

    if (audioRef.current) {
      if (audioRef.current.ctx.state === 'suspended') {
        audioRef.current.ctx.resume().catch(() => {});
      }
      return audioRef.current;
    }

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      masterGain.connect(ctx.destination);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(520, ctx.currentTime);
      filter.Q.setValueAtTime(0.8, ctx.currentTime);

      const droneGain = ctx.createGain();
      droneGain.gain.setValueAtTime(0.09, ctx.currentTime);
      droneGain.connect(filter);
      filter.connect(masterGain);

      // Slow filter breathing LFO for an expansive galaxy shimmer
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.075, ctx.currentTime);
      lfoGain.gain.setValueAtTime(190, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();

      const initialChord = AMBIENT_CHORDS[0];
      const oscillators: OscillatorNode[] = [];

      initialChord.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        osc.detune.setValueAtTime(idx % 2 === 0 ? -4 : 5, ctx.currentTime);
        oscGain.gain.setValueAtTime(idx === 0 ? 0.34 : 0.2, ctx.currentTime);
        osc.connect(oscGain);
        oscGain.connect(droneGain);
        osc.start();
        oscillators.push(osc);
      });

      const chordTimer = window.setInterval(() => {
        const current = audioRef.current;
        if (!current) return;
        chordIndexRef.current = (chordIndexRef.current + 1) % AMBIENT_CHORDS.length;
        const nextChord = AMBIENT_CHORDS[chordIndexRef.current];
        const now = current.ctx.currentTime;
        current.oscillators.forEach((osc, i) => {
          const targetFreq = nextChord[i];
          if (targetFreq) {
            osc.frequency.exponentialRampToValueAtTime(targetFreq, now + 4.5);
          }
        });
      }, 9500);

      const nodes: AudioNodes = {
        ctx,
        masterGain,
        droneGain,
        oscillators,
        lfo,
        chordTimer,
      };
      audioRef.current = nodes;

      masterGain.gain.exponentialRampToValueAtTime(0.45, ctx.currentTime + 1.8);
      return nodes;
    } catch {
      return null;
    }
  }, [isSupported]);

  const toggleSound = useCallback(() => {
    setIsEnabled((prev) => {
      const next = !prev;
      if (next) {
        const nodes = ensureAudioStarted();
        if (nodes) {
          const now = nodes.ctx.currentTime;
          nodes.masterGain.gain.cancelScheduledValues(now);
          nodes.masterGain.gain.setValueAtTime(Math.max(nodes.masterGain.gain.value, 0.0001), now);
          nodes.masterGain.gain.exponentialRampToValueAtTime(0.45, now + 1.1);
        }
      } else {
        const nodes = audioRef.current;
        if (nodes) {
          const now = nodes.ctx.currentTime;
          nodes.masterGain.gain.cancelScheduledValues(now);
          nodes.masterGain.gain.setValueAtTime(Math.max(nodes.masterGain.gain.value, 0.0001), now);
          nodes.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);
        }
      }
      return next;
    });
  }, [ensureAudioStarted]);

  const playChime = useCallback(
    (type: ChimeType = 'soft') => {
      if (!isEnabled) return;
      const nodes = audioRef.current;
      if (!nodes) return;

      const { ctx, masterGain } = nodes;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }

      const patterns: Record<ChimeType, { freqs: number[]; step: number; dur: number; vol: number }> = {
        open: { freqs: [392.0, 523.25, 659.25], step: 0.09, dur: 1.6, vol: 0.09 },
        soft: { freqs: [440.0, 587.33], step: 0.08, dur: 1.1, vol: 0.065 },
        gentle: { freqs: [329.63, 293.66], step: 0.14, dur: 1.5, vol: 0.06 },
        celebrate: { freqs: [392.0, 493.88, 587.33, 783.99, 987.77], step: 0.1, dur: 2.2, vol: 0.095 },
      };

      const pattern = patterns[type];
      const baseTime = ctx.currentTime;

      pattern.freqs.forEach((freq, idx) => {
        const start = baseTime + idx * pattern.step;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(pattern.vol, start + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + pattern.dur);

        osc.connect(gain);
        gain.connect(masterGain);

        osc.start(start);
        osc.stop(start + pattern.dur + 0.08);
      });
    },
    [isEnabled]
  );

  useEffect(() => {
    return () => {
      destroyAudio();
    };
  }, [destroyAudio]);

  return {
    isEnabled,
    isSupported,
    toggleSound,
    playChime,
  };
}
