import type { NebulaImage } from '../types';

/**
 * Curated high-resolution deep-space and nebula imagery from Unsplash.
 * Each asset has a matched CSS gradient fallback so the Midnight Galaxy
 * atmosphere renders seamlessly even if external image loading is blocked or offline.
 */
export const NEBULA_ASSETS: Record<'primary' | 'secondary' | 'celebration', NebulaImage> = {
  primary: {
    id: 'deep-galaxy-milkyway',
    url: 'https://images.unsplash.com/photo-1465101162946-4377e57745c3?auto=format&fit=crop&w=1920&q=80',
    fallbackGradient:
      'radial-gradient(ellipse at 22% 28%, rgba(99, 102, 241, 0.28) 0%, transparent 52%), radial-gradient(ellipse at 78% 72%, rgba(139, 92, 246, 0.24) 0%, transparent 50%), radial-gradient(ellipse at 50% 50%, rgba(56, 189, 248, 0.1) 0%, transparent 65%)',
    alt: 'Deep midnight Milky Way galaxy with subtle blue and purple starlight',
    credit: 'Unsplash — NASA / Jeremy Thomas',
    creditUrl: 'https://unsplash.com/photos/purple-and-blue-galaxy-E0AHdsENmDg',
    opacity: 0.24,
  },
  secondary: {
    id: 'purple-nebula-swirl',
    url: 'https://images.unsplash.com/photo-1641483621901-bee7e90fce68?auto=format&fit=crop&w=1600&q=80',
    fallbackGradient:
      'radial-gradient(ellipse at 70% 25%, rgba(196, 181, 253, 0.2) 0%, transparent 48%), radial-gradient(ellipse at 28% 78%, rgba(56, 189, 248, 0.16) 0%, transparent 52%)',
    alt: 'Swirling purple and blue cosmic nebula clouds',
    credit: 'Unsplash — Solen Feyissa',
    creditUrl: 'https://unsplash.com/s/photos/purple-nebula',
    opacity: 0.16,
  },
  celebration: {
    id: 'cosmic-energy-purple',
    url: 'https://images.unsplash.com/photo-1677029907981-e9a44fb7409a?auto=format&fit=crop&w=1920&q=80',
    fallbackGradient:
      'radial-gradient(ellipse at 50% 42%, rgba(139, 92, 246, 0.35) 0%, transparent 56%), radial-gradient(ellipse at 32% 68%, rgba(56, 189, 248, 0.25) 0%, transparent 52%)',
    alt: 'Luminous purple galaxy horizon radiating soft violet starlight',
    credit: 'Unsplash — Aron Visuals',
    creditUrl: 'https://unsplash.com/s/photos/purple-galaxy',
    opacity: 0.22,
  },
};
