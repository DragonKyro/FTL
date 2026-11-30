// Device preferences (not synced): volumes and visual options.
import { create } from 'zustand';
import { setVolumes } from '@/audio/audio';
import { readJson, writeJson } from './storage';

export interface Prefs {
  master: number;
  sfx: number;
  music: number;
  shake: boolean;
  autoPause: boolean;
}

const DEFAULTS: Prefs = { master: 0.8, sfx: 0.8, music: 0.45, shake: true, autoPause: true };

export const usePrefs = create<Prefs>(() => ({ ...DEFAULTS, ...readJson<Partial<Prefs>>('prefs', {}) }));

export function setPref<K extends keyof Prefs>(k: K, v: Prefs[K]): void {
  usePrefs.setState({ [k]: v } as Partial<Prefs>);
  const p = usePrefs.getState();
  writeJson('prefs', p);
  setVolumes({ master: p.master, sfx: p.sfx, music: p.music });
}

export function applyPrefs(): void {
  const p = usePrefs.getState();
  setVolumes({ master: p.master, sfx: p.sfx, music: p.music });
}
