import { useEffect } from 'react';
import { en } from './en';
import { nl } from './nl';
import type { Vertalingen } from './nl';

export type Taal = 'nl' | 'en';

const STORAGE_KEY = 'bijen-op-het-dak-taal';

const vertalingen: Record<Taal, Vertalingen> = { nl, en };

export const getTaal = (): Taal => (sessionStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'nl');

export const wisselTaal = (): void => {
  sessionStorage.setItem(STORAGE_KEY, getTaal() === 'nl' ? 'en' : 'nl');
};

/** Returns the texts of the chosen language and sets the lang attribute of the page to that language. */
export const useTaal = (): { taal: Taal; t: Vertalingen } => {
  const taal = getTaal();

  useEffect(() => {
    document.documentElement.lang = taal;
    return () => {
      document.documentElement.lang = 'nl';
    };
  }, [taal]);

  return { taal, t: vertalingen[taal] };
};
