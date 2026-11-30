// Balance probe: `npm run balance [-- <shipId> ...]`. Each ship fights enemies
// at several sector depths with the simple bot; prints win rate and hull left.
import { SHIP_LIST } from '../src/game/data';
import { playerSpec } from '../src/game/run/ships';
import { fightSetup, newRun } from '../src/game/run/voyage';
import { createCombat } from '../src/game/sim/build';
import { botFight } from '../src/game/bot';

const want = process.argv.slice(2);
const ships = SHIP_LIST.filter((s) => !want.length || want.includes(s.id));
const SEEDS = Number(process.env.SEEDS ?? 6);
const meta = new Set<string>();

for (const ship of ships) {
  const row: string[] = [];
  for (const sector of [1, 3, 5, 7]) {
    let wins = 0;
    let hull = 0;
    let time = 0;
    for (let s = 0; s < SEEDS; s++) {
      const run = newRun(ship.id, 1000 + s * 77, meta);
      run.sector = sector;
      // Rough scaling of the player with depth: +reactor, +shields, +weapons.
      run.reactor += sector - 1;
      run.systems.shields = Math.min(8, (run.systems.shields ?? 0) + Math.floor((sector - 1) / 2) * 2);
      run.systems.weapons = Math.min(8, (run.systems.weapons ?? 0) + Math.floor((sector - 1) / 2));
      run.systems.engines = Math.min(8, (run.systems.engines ?? 0) + Math.floor((sector - 1) / 2));
      run.pending = { kind: 'combat', spec: {}, then: { tokens: {} } };
      const setup = fightSetup(run)!;
      const c = createCombat(playerSpec(run), setup.build.spec, { seed: setup.seed + s });
      const r = botFight(c, 300);
      if (r === 'destroyed' || r === 'crewKilled') wins++;
      hull += c.ships[0].hull / c.ships[0].maxHull;
      time += c.t;
    }
    row.push(`s${sector}: ${Math.round((wins / SEEDS) * 100)}% win, ${Math.round((hull / SEEDS) * 100)}% hull, ${Math.round(time / SEEDS)}s`);
  }
  console.log(`${ship.id.padEnd(13)} ${row.join(' | ')}`);
}
