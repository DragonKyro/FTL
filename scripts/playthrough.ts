// Full-voyage smoke test: `npm run playthrough [-- shipId ...]`.
// Plays each campaign end to end with random choices (and a cheat that wins
// every fight) over several seeds. Prints the endings reached and any errors.
import { CAMPAIGN_LIST } from '../src/game/data';
import { autoplay } from '../src/game/autoplay';

const want = process.argv.slice(2);
const SEEDS = Number(process.env.SEEDS ?? 4);
const cheat = process.env.CHEAT !== '0';
let failures = 0;
for (const c of CAMPAIGN_LIST.filter((x) => !want.length || want.includes(x.ship) || want.includes(x.id))) {
  const endings = new Map<string, number>();
  const errs: string[] = [];
  let events = 0;
  for (let s = 0; s < SEEDS; s++) {
    const r = autoplay(c.ship, 9000 + s * 131, { cheat });
    events += new Set(r.events).size;
    const key = r.ending ?? `stopped@s${r.sector}`;
    endings.set(key, (endings.get(key) ?? 0) + 1);
    if (r.error) errs.push(r.error);
    if (!r.ending) failures++;
  }
  console.log(`${c.id.padEnd(14)} ${[...endings].map(([k, v]) => `${k}×${v}`).join(', ')} · ~${Math.round(events / SEEDS)} events/voyage`);
  for (const e of errs.slice(0, 2)) console.log(`   ERROR ${e}`);
  failures += errs.length;
}
if (failures) process.exit(1);
