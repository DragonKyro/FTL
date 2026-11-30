import { step } from './sim/combat';
import { autoPower, moveCrew, setAuto, setTarget } from './sim/commands';
import { capacity, effSide } from './sim/power';
import type { Combat } from './sim/state';

/**
 * A simple player bot: power everything, aim at shields, send spare crew to
 * fires/breaches/damage and back to stations. Used by tests and the balance probe.
 */
export function botFight(c: Combat, maxSeconds = 400): Combat['result'] {
  autoPower(c, 0);
  autoPower(c, 1);
  const me = c.ships[0];
  const enemy = c.ships[1];
  const shields = enemy.systems.shields?.room ?? 0;
  for (const w of me.weapons) {
    setAuto(c, 0, w.slot, true);
    setTarget(c, 0, w.slot, w.def.kind === 'beam' ? (enemy.systems.weapons?.room ?? shields) : shields);
  }
  const home = new Map(c.crew.filter((x) => x.side === 0).map((x) => [x.id, x.room]));
  const pilotRoom = me.systems.piloting?.room;
  for (let i = 0; i < maxSeconds * 60 && !c.result; i++) {
    if (c.surrenderPending) c.surrenderPending = false;
    if (i % 60 === 0) {
      const crew = c.crew.filter((x) => !x.dead && !x.drone && x.side === 0 && x.on === 0 && x.mcT <= 0);
      const trouble = me.rooms.filter((r) => r.fire.some((f) => f > 0) || r.breach.some((b) => b > 0) || (r.sys && (me.systems[r.sys]?.damage ?? 0) > 0) || c.crew.some((x) => !x.dead && x.on === 0 && x.room === r.idx && effSide(x) === 1));
      const busy = new Set<number>();
      for (const r of trouble) {
        if (c.crew.some((x) => !x.dead && x.side === 0 && x.on === 0 && (x.room === r.idx || x.goal === r.idx))) continue;
        const helper = crew.filter((x) => x.room !== pilotRoom && !busy.has(x.id) && !x.path.length).sort((a, b) => Math.abs(a.x - r.x) + Math.abs(a.y - r.y) - (Math.abs(b.x - r.x) + Math.abs(b.y - r.y)))[0];
        if (helper) {
          busy.add(helper.id);
          moveCrew(c, [helper.id], r.idx);
        }
      }
      for (const x of crew) {
        if (busy.has(x.id) || x.path.length) continue;
        const r = me.rooms[x.room];
        const fine = !(r.fire.some((f) => f > 0) || r.breach.some((b) => b > 0) || (r.sys && (me.systems[r.sys]?.damage ?? 0) > 0));
        const h = home.get(x.id);
        if (fine && h !== undefined && x.room !== h && capacity(me.systems[me.rooms[h].sys ?? 'doors']) >= 0) moveCrew(c, [x.id], h);
      }
    }
    step(c);
  }
  return c.result;
}
