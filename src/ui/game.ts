// UI-side controller: holds the live voyage, routes between screens, and
// wraps every voyage operation with saving + audio. React reads `useGame`.

import { create } from 'zustand';
import { setMood, sfx } from '@/audio/audio';
import { SECTOR_TYPES } from '@/game/data';
import type { RunState } from '@/game/run/state';
import { canLeaveSector, choose as runChoose, distressSignal, exitOptions, jump, newRun, nextSector, type StepResult } from '@/game/run/voyage';
import { endVoyage, getSaveDoc, metaSet, saveRun, startVoyage } from '@/store/saveStore';

export type Screen = 'title' | 'hangar' | 'intro' | 'map' | 'combat' | 'ending' | 'gameover' | 'codex' | 'settings';

interface GameState {
  screen: Screen;
  run: RunState | null;
  /** Result page shown before the next pending thing. */
  result: StepResult | null;
  /** Toast lines (jump arrival notes etc). */
  toast: string[];
  overlay: null | 'ship' | 'help';
  /** Bumped to re-render after in-place mutations of `run`. */
  tick: number;
  back: Screen;
  /** Timestamp of the last FTL jump (drives the warp transition). */
  warp: number;
}

export const useGame = create<GameState>(() => ({ screen: 'title', run: null, result: null, toast: [], overlay: null, tick: 0, back: 'title', warp: 0 }));

const bump = () => useGame.setState((s) => ({ tick: s.tick + 1 }));
const meta = () => metaSet(getSaveDoc());

export function go(screen: Screen): void {
  const cur = useGame.getState().screen;
  useGame.setState({ screen, back: cur === screen ? useGame.getState().back : cur, overlay: null });
  if (screen === 'title' || screen === 'hangar' || screen === 'codex' || screen === 'settings') setMood('menu', 110);
}

export function setOverlay(o: GameState['overlay']): void {
  useGame.setState({ overlay: o });
}

function rootFor(run: RunState): number {
  const pal = SECTOR_TYPES[run.sectorType]?.palette?.[2] ?? '#8fb8ff';
  return 98 + (parseInt(pal.slice(1, 3), 16) % 5) * 11;
}

/** Decide the screen for the current pending state. */
export function route(): void {
  const { run, result } = useGame.getState();
  if (!run) return go('title');
  const p = run.pending;
  if (result) {
    useGame.setState({ screen: 'map' });
    return;
  }
  if (p?.kind === 'combat') {
    useGame.setState({ screen: 'combat', overlay: null });
    setMood(p.spec.boss ? 'boss' : 'combat', rootFor(run));
    return;
  }
  if (p?.kind === 'ending') {
    endVoyage(run);
    useGame.setState({ screen: 'ending' });
    setMood('menu', 130);
    sfx('victory');
    return;
  }
  if (p?.kind === 'gameOver') {
    endVoyage(run);
    useGame.setState({ screen: 'gameover' });
    setMood('menu', 92);
    return;
  }
  useGame.setState({ screen: 'map' });
  setMood(p?.kind === 'event' ? 'event' : 'map', rootFor(run));
}

export function newGame(shipId: string): void {
  const seed = (Date.now() ^ (Math.random() * 1e9)) >>> 0;
  const run = newRun(shipId, seed, meta());
  startVoyage(run);
  useGame.setState({ run, result: null, toast: [], screen: 'intro' });
}

export function continueGame(): boolean {
  const run = getSaveDoc().run;
  if (!run) return false;
  useGame.setState({ run, result: null, toast: [] });
  route();
  return true;
}

export function abandonRun(): void {
  const { run } = useGame.getState();
  if (run) {
    run.ended = { ending: 'abandoned', victory: false, title: 'Abandoned' };
    endVoyage(run);
  }
  useGame.setState({ run: null, result: null });
  go('title');
}

export function jumpTo(id: number): void {
  const { run } = useGame.getState();
  if (!run) return;
  const notes = jump(run, id, meta());
  sfx('jump');
  saveRun(run);
  useGame.setState({ toast: notes, result: null, warp: Date.now() });
  bump();
  route();
}

export function pick(i: number): void {
  const { run } = useGame.getState();
  if (!run) return;
  const res = runChoose(run, i, meta());
  sfx('select');
  saveRun(run);
  if (res.inline) useGame.setState({ result: null, toast: res.changes });
  else useGame.setState({ result: res.text || res.changes.length ? res : null });
  bump();
  if (!useGame.getState().result) route();
}

export function dismissResult(): void {
  useGame.setState({ result: null });
  route();
  bump();
}

export function afterCombat(res: StepResult): void {
  const { run } = useGame.getState();
  if (!run) return;
  saveRun(run);
  const p = run.pending;
  if (p?.kind === 'ending' || p?.kind === 'gameOver') {
    useGame.setState({ result: null });
    route();
    return;
  }
  const show = res.text || res.changes.length ? res : null;
  useGame.setState({ result: show, screen: 'map' });
  setMood('map', rootFor(run));
  bump();
  if (!show) route();
}

export function leaveSector(type?: string): void {
  const { run } = useGame.getState();
  if (!run || !canLeaveSector(run)) return;
  const opts = exitOptions(run);
  if (!type && opts.length > 1) {
    run.pending = { kind: 'sectorChoice', options: opts };
    bump();
    return;
  }
  run.pending = null;
  nextSector(run, type ?? opts[0], meta());
  sfx('jump');
  saveRun(run);
  useGame.setState({ toast: [`Entering ${run.sectorName}`], warp: Date.now() });
  bump();
  route();
}

export function signalDistress(): void {
  const { run } = useGame.getState();
  if (!run) return;
  distressSignal(run, meta());
  saveRun(run);
  bump();
  route();
}

/** Persist after in-place edits (store, upgrades, equipment). */
export function commitRun(): void {
  const { run } = useGame.getState();
  if (run) saveRun(run);
  bump();
}

export function closeStore(): void {
  const { run } = useGame.getState();
  if (run?.pending?.kind === 'store') run.pending = null;
  commitRun();
  route();
}

export function clearToast(): void {
  useGame.setState({ toast: [] });
}
