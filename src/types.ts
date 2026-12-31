export type ScreenId = 'welcome' | 'apology' | 'forgiveness' | 'final';

export type ForgivenessOutcome = 'forgiven' | 'time' | null;

export interface NebulaImage {
  id: string;
  url: string;
  fallbackGradient: string;
  alt: string;
  credit: string;
  creditUrl: string;
  opacity: number;
}
