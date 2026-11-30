// Dev URL shortcuts (DEV builds only):
//   ?dev=<shipId>            start a new voyage with that ship and skip the intro
//   ?dev=<shipId>&fight=2    ...and jump straight into a fight (strength 2)
//   ?dev=<shipId>&boss=<id>  ...and into a boss fight (campaign finale)
//   ?unlock                  unlock every ship
// window.__hx exposes { game, combat } for the headless driver.
import { setSetting } from '@/store/saveStore';
import * as actions from './game';
import { newGame, route, useGame } from './game';

export function devStart(): void {
  if (!import.meta.env.DEV) return;
  (window as unknown as { __hx: Record<string, unknown> }).__hx = { game: useGame, ...actions };
  const q = new URLSearchParams(location.search);
  if (q.has('unlock')) setSetting('unlockAll', true);
  const ship = q.get('dev');
  if (!ship) return;
  newGame(ship);
  const run = useGame.getState().run!;
  if (q.has('fight')) run.pending = { kind: 'combat', spec: { strength: Number(q.get('fight')) || 0, surrender: true }, then: { tokens: {} } };
  if (q.has('boss')) {
    run.sector = 8;
    run.pending = { kind: 'combat', spec: { boss: q.get('boss') || 'throne_of_ash' }, then: { tokens: {} }, finale: true };
  }
  route();
}
