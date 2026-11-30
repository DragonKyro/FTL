import { SHIP_LIST } from './data';
import { newRun, fightSetup, finishCombat, jump } from './run/voyage';
import { playerSpec } from './run/ships';
import { createCombat } from './sim/build';
import { step } from './sim/combat';
import { botFight } from './bot';
import { validateContent } from './validate';

const meta = new Set<string>();

describe('combat', () => {
  it('every player ship can fight a sector-1 enemy to a result', () => {
    for (const ship of SHIP_LIST) {
      const run = newRun(ship.id, 1234, meta);
      run.pending = { kind: 'combat', spec: { template: 'fighter', strength: 0 }, then: { tokens: {} } };
      const setup = fightSetup(run)!;
      const c = createCombat(playerSpec(run), setup.build.spec, { seed: setup.seed, hazard: null, canSurrender: false, canFlee: false });
      const res = botFight(c);
      expect(res, ship.id).not.toBeNull();
      const out = finishCombat(run, c, setup, meta);
      expect(out).toBeDefined();
    }
  });

  it('is deterministic for a seed', () => {
    const run = newRun('wayfarer', 99, meta);
    run.pending = { kind: 'combat', spec: { template: 'gunship', strength: 1 }, then: { tokens: {} } };
    const setup = fightSetup(run)!;
    const a = createCombat(playerSpec(run), setup.build.spec, { seed: setup.seed });
    const b = createCombat(playerSpec(run), setup.build.spec, { seed: setup.seed });
    botFight(a, 120);
    botFight(b, 120);
    expect(a.ships[0].hull).toBe(b.ships[0].hull);
    expect(a.ships[1].hull).toBe(b.ships[1].hull);
    expect(a.t).toBe(b.t);
  });

  it('bosses advance through their phases', () => {
    const run = newRun('iron_lance', 7, meta);
    run.pending = { kind: 'combat', spec: { boss: 'throne_of_ash' }, then: { tokens: {} }, finale: true };
    const setup = fightSetup(run)!;
    const c = createCombat(playerSpec(run), setup.build.spec, { seed: 1 });
    // Cheat: one-shot each phase.
    let phases = 0;
    for (let i = 0; i < 60 * 30 && !c.result; i++) {
      if (c.ships[1].hull > 0 && i % 120 === 0) c.ships[1].hull = 0;
      for (const e of c.events.splice(0)) if (e.kind === 'phase') phases++;
      step(c);
    }
    expect(phases).toBe(2);
    expect(c.result).toBe('destroyed');
  });
});

describe('voyage', () => {
  it('can start every ship and jump through sector 1', () => {
    for (const ship of SHIP_LIST) {
      const run = newRun(ship.id, 42, meta);
      expect(run.map.beacons.length).toBeGreaterThan(12);
      const next = run.map.beacons[run.at].links[0];
      jump(run, next, meta);
      expect(run.at).toBe(next);
      expect(run.fuel).toBeLessThanOrEqual(ship.fuel + 1);
    }
  });
});

describe('content', () => {
  it('validates with zero errors', () => {
    const r = validateContent();
    expect(r.errors).toEqual([]);
  });
});

describe('campaigns', () => {
  it('every campaign can be played from start to an ending', { timeout: 240_000 }, async () => {
    const { CAMPAIGN_LIST } = await import('./data');
    const { autoplay } = await import('./autoplay');
    for (const c of CAMPAIGN_LIST) {
      const r = autoplay(c.ship, 777, { cheat: true });
      expect(r.error, `${c.id}: ${r.error}`).toBeUndefined();
      expect(r.ending, `${c.id} stopped in sector ${r.sector}`).not.toBeNull();
    }
  });
});
