import { useEffect, useMemo, useRef, useState } from 'react';
import { sfx } from '@/audio/audio';
import { FACTIONS, SPECIES, SYSTEMS } from '@/game/data';
import { playerSpec } from '@/game/run/ships';
import { fightSetup, finaleIntro, finishCombat, type FightSetup } from '@/game/run/voyage';
import { createCombat } from '@/game/sim/build';
import { acceptSurrender, DT, playerJump, step } from '@/game/sim/combat';
import { activateBattery, activateCloak, activateEcho, activateHack, activateMind, activateSiphon, addPower, beginBattle, moveCrew, setAllDoors, setArtilleryTarget, setAuto, setTarget, teleportReturn, teleportSend, toggleDoor, toggleDrone, toggleWeapon } from '@/game/sim/commands';
import { capacity, effective, evasion, ionLock, reactorFree, reactorTotal } from '@/game/sim/power';
import type { Combat, CombatResult, Side } from '@/game/sim/state';
import type { SystemId } from '@/game/types';
import { CombatView, type UiOverlay } from '@/render/combatView';
import { portraitUrl } from '@/render/crewArt';
import { sysIconUrl } from '@/render/icons';
import { usePrefs } from '@/store/prefs';
import { metaSet } from '@/store/saveStore';
import { afterCombat, useGame } from '../game';

type Aim = UiOverlay['aim'];

export function CombatScreen() {
  const run = useGame((s) => s.run)!;
  const setup = useMemo<FightSetup | null>(() => fightSetup(run), [run]);
  const combat = useMemo<Combat | null>(() => {
    if (!setup) return null;
    const c = createCombat(playerSpec(run), setup.build.spec, { seed: setup.seed, hazard: setup.hazard, canSurrender: !!(run.pending?.kind === 'combat' && run.pending.spec.surrender), canFlee: !!(run.pending?.kind === 'combat' && run.pending.spec.flee) });
    beginBattle(c);
    return c;
  }, [setup, run]);
  if (!combat || !setup) return <div className="fill">No battle.</div>;
  return <Battle c={combat} setup={setup} />;
}

function Battle({ c, setup }: { c: Combat; setup: FightSetup }) {
  const run = useGame((s) => s.run)!;
  const ref = useRef<HTMLCanvasElement>(null);
  const view = useRef<CombatView | null>(null);
  const [, setTick] = useState(0);
  const paused = useRef(false);
  const speed = useRef(1);
  const aim = useRef<Aim>(null);
  const selected = useRef<Set<number>>(new Set());
  const hover = useRef<UiOverlay['hover']>(null);
  const mouse = useRef<[number, number] | null>(null);
  const drag = useRef<[number, number, number, number] | null>(null);
  const beamStart = useRef<[number, number] | null>(null);
  const [log, setLog] = useState<Array<{ id: number; text: string }>>([]);
  const [banner, setBanner] = useState<{ b1: string; b2?: string } | null>(null);
  const [done, setDone] = useState<CombatResult | null>(null);
  const shake = usePrefs((p) => p.shake);
  const autoPause = usePrefs((p) => p.autoPause);
  const logId = useRef(0);
  const pushLog = (text: string) => setLog((l) => [...l.slice(-5), { id: ++logId.current, text }]);

  useEffect(() => {
    const intro = setup.finale ? finaleIntro(run, metaSet()) : '';
    const e = c.ships[1];
    setBanner({ b1: e.boss ? e.boss.def.phases[0].banner : e.name.toUpperCase(), b2: intro || e.boss?.def.phases[0].taunt || `${FACTIONS[e.faction as keyof typeof FACTIONS]?.name ?? ''}` });
    const t = setTimeout(() => setBanner(null), 4200);
    if (e.boss) paused.current = true;
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const cv = ref.current!;
    const v = new CombatView(cv);
    view.current = v;
    const resize = () => v.resize(window.innerWidth, window.innerHeight);
    resize();
    window.addEventListener('resize', resize);
    (window as unknown as { __hx?: Record<string, unknown> }).__hx = {
      ...((window as unknown as { __hx?: Record<string, unknown> }).__hx ?? {}),
      combat: c,
      toPage: (side: Side, tx: number, ty: number) => {
        const [x, y] = v.tileXY(side, tx, ty);
        const T = v.tileSize(side);
        return [x + T / 2, y + T / 2];
      },
    };
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    const loop = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      if (!paused.current && !c.result) {
        acc += dt * speed.current;
        let n = 0;
        while (acc >= DT && n < 10) {
          step(c);
          acc -= DT;
          n++;
        }
      }
      if (!shake) for (const s of c.ships) s.shake = 0;
      for (const e of c.events.splice(0)) {
        if (e.kind === 'sfx') sfx(e.id);
        else if (e.kind === 'crewDied') {
          if (e.side === 0) {
            pushLog(`${e.name} (${SPECIES[e.species].name}) was killed.`);
            sfx('death');
          }
        } else if (e.kind === 'phase') {
          setBanner({ b1: e.banner, b2: e.taunt });
          setTimeout(() => setBanner(null), 4200);
          if (autoPause) paused.current = true;
        } else if (e.kind === 'warn') {
          pushLog(e.text);
          sfx('warn');
        } else if (e.kind === 'log') pushLog(e.text);
        else if (e.kind === 'surrender') sfx('warn');
        else if (e.kind === 'end') setDone(e.result);
      }
      v.draw(c, { hover: hover.current, aim: aim.current, beamStart: beamStart.current, mouse: mouse.current, selected: selected.current, dragBox: drag.current, sector: run.sectorType, paused: paused.current }, now / 1000);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const hud = setInterval(() => setTick((t) => t + 1), 100);
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(hud);
      window.removeEventListener('resize', resize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [c]);

  // keyboard
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === ' ') {
        paused.current = !paused.current;
        e.preventDefault();
      } else if (e.key >= '1' && e.key <= '4') selectWeapon(Number(e.key) - 1);
      else if (e.key === 'Escape') {
        aim.current = null;
        beamStart.current = null;
      } else if (e.key.toLowerCase() === 'f') speed.current = speed.current === 1 ? 2 : 1;
      else if (e.key.toLowerCase() === 'a') {
        const w = c.ships[0].weapons.find((x) => x.target !== null) ?? c.ships[0].weapons[0];
        if (w) setAuto(c, 0, w.slot, !w.auto);
      } else if (e.key.toLowerCase() === 'j') jump();
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  });

  const me = c.ships[0];
  const enemy = c.ships[1];

  function selectWeapon(slot: number) {
    const w = me.weapons.find((x) => x.slot === slot);
    if (!w) return;
    if (!w.powered && !toggleWeapon(c, 0, slot, true)) {
      sfx('deny');
      return;
    }
    sfx('click');
    aim.current = { kind: w.def.kind === 'beam' ? 'beam' : 'weapon', slot, color: w.def.color };
  }

  function jump() {
    if (me.ftl >= 1 && !c.result) {
      sfx('jump');
      playerJump(c);
    }
  }

  const onDown = (e: React.MouseEvent) => {
    const v = view.current!;
    const x = e.clientX;
    const y = e.clientY;
    const hit = v.roomAt(c, x, y);
    if (e.button === 2) {
      if (aim.current) {
        aim.current = null;
        beamStart.current = null;
        return;
      }
      if (hit && selected.current.size) {
        const n = moveCrew(c, [...selected.current], hit.room, hit.side);
        if (n) sfx('select');
      }
      return;
    }
    const a = aim.current;
    if (a) {
      if (a.kind === 'mind' && hit) {
        if (activateMind(c, 0, hit.side, hit.room)) aim.current = null;
        else sfx('deny');
        return;
      }
      if (!hit || hit.side !== 1) return;
      if (a.kind === 'beam') {
        const t = v.tileAt(1, x, y);
        if (t) beamStart.current = t;
        return;
      }
      if (a.kind === 'weapon') setTarget(c, 0, a.slot!, hit.room);
      else if (a.kind === 'teleport') {
        if (!teleportSend(c, 0, hit.room)) sfx('deny');
      } else if (a.kind === 'hack') {
        if (!activateHack(c, 0, hit.room)) sfx('deny');
      } else if (a.kind === 'artillery') setArtilleryTarget(c, 0, hit.room);
      sfx('select');
      aim.current = null;
      return;
    }
    const cr = v.crewAt(c, x, y);
    if (cr) {
      if (!e.shiftKey) selected.current = new Set();
      selected.current.add(cr.id);
      sfx('click');
      setTick((t) => t + 1);
      return;
    }
    const door = v.doorAt(c, x, y);
    if (door !== null) {
      toggleDoor(c, 0, door);
      return;
    }
    drag.current = [x, y, x, y];
    if (!e.shiftKey) selected.current = new Set();
  };
  const onMove = (e: React.MouseEvent) => {
    const v = view.current!;
    mouse.current = [e.clientX, e.clientY];
    hover.current = v.roomAt(c, e.clientX, e.clientY);
    if (drag.current) drag.current = [drag.current[0], drag.current[1], e.clientX, e.clientY];
  };
  const onUp = (e: React.MouseEvent) => {
    const v = view.current!;
    if (beamStart.current && aim.current?.kind === 'beam') {
      const end = v.tileAt(1, e.clientX, e.clientY) ?? beamStart.current;
      const room = enemy.owner.get(`${beamStart.current[0]},${beamStart.current[1]}`);
      if (room !== undefined) {
        const to: [number, number] = end[0] === beamStart.current[0] && end[1] === beamStart.current[1] ? [end[0] + 1, end[1]] : end;
        setTarget(c, 0, aim.current.slot!, room, { from: beamStart.current, to });
        sfx('select');
      }
      beamStart.current = null;
      aim.current = null;
      return;
    }
    if (drag.current) {
      const [x0, y0, x1, y1] = drag.current;
      if (Math.abs(x1 - x0) > 6 || Math.abs(y1 - y0) > 6) {
        for (const cr of c.crew) {
          if (cr.dead || cr.side !== 0 || cr.drone) continue;
          const T = v.tileSize(cr.on);
          const [sx, sy] = v.tileXY(cr.on, cr.x, cr.y);
          const cx = sx + T / 2;
          const cy = sy + T / 2;
          if (cx >= Math.min(x0, x1) && cx <= Math.max(x0, x1) && cy >= Math.min(y0, y1) && cy <= Math.max(y0, y1)) selected.current.add(cr.id);
        }
      }
      drag.current = null;
      setTick((t) => t + 1);
    }
  };

  const finish = () => {
    const res = finishCombat(run, c, setup, metaSet());
    afterCombat(res);
  };

  const hullCls = me.hull / me.maxHull < 0.3 ? 'low' : me.hull / me.maxHull < 0.6 ? 'mid' : '';
  const sysOrder: SystemId[] = ['shields', 'engines', 'oxygen', 'weapons', 'drones', 'medbay', 'clonebay', 'teleporter', 'cloaking', 'hacking', 'mindcontrol', 'artillery', 'echolens', 'hullweave', 'ward', 'gravanchor', 'siphon', 'armory', 'fabricator'];
  const subs: SystemId[] = ['piloting', 'sensors', 'doors', 'battery'];
  const total = reactorTotal(c, me);
  const free = reactorFree(c, me);
  const myCrew = c.crew.filter((x) => x.side === 0 && !x.drone);

  return (
    <div className="fill">
      <canvas ref={ref} className="stage" onMouseDown={onDown} onMouseMove={onMove} onMouseUp={onUp} style={{ cursor: aim.current ? 'crosshair' : 'default' }} />
      {/* top-left: hull, shields, evasion */}
      <div className="hud-top">
        <div className="hud-box panel">
          <div className="row" style={{ justifyContent: 'space-between', fontSize: 13 }}>
            <b>{me.name}</b>
            <span>
              Hull {Math.max(0, me.hull)}/{me.maxHull}
            </span>
          </div>
          <div className={`hull-bar ${hullCls}`}>
            {Array.from({ length: me.maxHull }, (_, i) => (
              <i key={i} className={i < me.hull ? 'on' : ''} style={{ width: Math.max(4, Math.min(9, 300 / me.maxHull)) }} />
            ))}
          </div>
          <div className="row" style={{ marginTop: 6, fontSize: 12, gap: 12 }}>
            <span className="pips">
              {Array.from({ length: Math.floor(effective(me, 'shields') / 2) + me.bonusLayer }, (_, i) => (
                <i key={i} className={i < me.shields.layers + me.bonusLayer ? 'on' : ''} />
              ))}
              {me.wardMax > 0 && Array.from({ length: me.wardMax }, (_, i) => <i key={`w${i}`} className={`ward ${i < me.ward ? 'on' : ''}`} />)}
            </span>
            <span>Evasion {Math.round(evasion(c, me))}%</span>
            <span>O₂ {Math.round(me.rooms.reduce((a, r) => a + r.o2, 0) / me.rooms.length)}%</span>
            <span className="dim">
              Missiles {me.missiles} · Parts {me.parts}
            </span>
          </div>
        </div>
        <div className="hud-box panel ftl">
          <div className="row" style={{ justifyContent: 'space-between', fontSize: 12 }}>
            <span>FTL</span>
            <span>{Math.round(me.ftl * 100)}%</span>
          </div>
          <div className="fb">
            <i style={{ width: `${me.ftl * 100}%` }} />
          </div>
          <button className="btn small primary" disabled={me.ftl < 1 || !!c.result} onClick={jump}>
            Jump away
          </button>
        </div>
        <div className="hud-box panel col" style={{ gap: 4 }}>
          <div className="row" style={{ gap: 4 }}>
            <button className="btn small" onClick={() => (paused.current = !paused.current)}>
              {paused.current ? '▶ Resume' : '❚❚ Pause'}
            </button>
            <button className={`btn small ${speed.current > 1 ? 'primary' : ''}`} onClick={() => (speed.current = speed.current === 1 ? 2 : 1)}>
              {speed.current}×
            </button>
          </div>
          <div className="row" style={{ gap: 4 }}>
            <button className="btn small" title="Open all interior doors" onClick={() => setAllDoors(c, 0, true)}>
              Open
            </button>
            <button className="btn small" title="Close all doors" onClick={() => setAllDoors(c, 0, false)}>
              Close
            </button>
            <button className="btn small danger" title="Open every door including airlocks" onClick={() => setAllDoors(c, 0, true, true)}>
              Vent
            </button>
          </div>
        </div>
      </div>
      {paused.current && !c.result && <div className="paused-tag">PAUSED</div>}
      {/* enemy */}
      <div className="enemy-box panel">
        <div className="row" style={{ justifyContent: 'space-between', fontSize: 13 }}>
          <b style={{ color: FACTIONS[enemy.faction as keyof typeof FACTIONS]?.color }}>{enemy.name}</b>
          <span>
            {enemy.boss ? `Phase ${enemy.boss.phase + 1}/${enemy.boss.def.phases.length} · ` : ''}Hull {Math.max(0, enemy.hull)}/{enemy.maxHull}
          </span>
        </div>
        <div className={`hull-bar ${enemy.hull / enemy.maxHull < 0.3 ? 'low' : enemy.hull / enemy.maxHull < 0.6 ? 'mid' : ''}`}>
          {Array.from({ length: enemy.maxHull }, (_, i) => (
            <i key={i} className={i < enemy.hull ? 'on' : ''} style={{ width: Math.max(4, Math.min(9, 280 / enemy.maxHull)) }} />
          ))}
        </div>
        <div className="row" style={{ marginTop: 6, fontSize: 12, gap: 12 }}>
          <span className="pips">
            {Array.from({ length: Math.floor(effective(enemy, 'shields') / 2) + enemy.bonusLayer }, (_, i) => (
              <i key={i} className={i < enemy.shields.layers + enemy.bonusLayer ? 'on' : ''} />
            ))}
            {enemy.wardMax > 0 && Array.from({ length: enemy.wardMax }, (_, i) => <i key={`w${i}`} className={`ward ${i < enemy.ward ? 'on' : ''}`} />)}
          </span>
          <span>Evasion {Math.round(evasion(c, enemy))}%</span>
          {enemy.fleeing && <span className="chip bad">FTL {Math.round(enemy.ftl * 100)}%</span>}
          {enemy.cloakT > 0 && <span className="chip info">Veiled</span>}
          {c.hazard && <span className="chip">{c.hazard}</span>}
        </div>
        {c.seeCharge && (
          <div className="row" style={{ marginTop: 6, gap: 6, flexWrap: 'wrap' }}>
            {enemy.weapons.map((w) => (
              <span key={w.slot} className="chip" style={{ borderColor: w.def.color }}>
                {w.def.name} {w.powered ? `${Math.round((w.charge / w.def.charge) * 100)}%` : 'off'}
              </span>
            ))}
          </div>
        )}
      </div>
      {/* crew */}
      <div className="crewlist">
        {myCrew.map((cr) => (
          <button
            key={cr.id}
            className={`crewcard ${selected.current.has(cr.id) ? 'sel' : ''}`}
            style={{ opacity: cr.dead ? 0.35 : 1 }}
            onClick={(e) => {
              if (!e.shiftKey) selected.current = new Set();
              selected.current.add(cr.id);
              setTick((t) => t + 1);
            }}
          >
            <img src={portraitUrl(cr.species, 60)} alt="" />
            <span style={{ flex: 1, minWidth: 0 }}>
              <div style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {cr.name}
                {cr.on === 1 ? ' ⇢' : ''}
                {cr.mcT > 0 ? ' ☯' : ''}
              </div>
              <div className="hp">
                <i style={{ width: `${Math.max(0, (cr.hp / cr.maxHp) * 100)}%`, background: cr.hp / cr.maxHp < 0.3 ? '#ff5a5a' : undefined }} />
              </div>
              <div className="dim" style={{ fontSize: 10 }}>
                {cr.dead ? (cr.cloneT > 0 ? `cloning ${Math.ceil(cr.cloneT)}s` : 'dead') : cr.task}
              </div>
            </span>
          </button>
        ))}
      </div>
      <div className="log">
        {log.map((l) => (
          <div key={l.id}>{l.text}</div>
        ))}
      </div>
      {/* power */}
      <div className="power panel">
        <div className="reactor" title={`Reactor: ${free} free of ${total}`}>
          {Array.from({ length: total }, (_, i) => (
            <span key={i} className={`bar ${i < free ? 'on' : ''}`} />
          ))}
          <span className="dim" style={{ fontSize: 10 }}>
            {free}
          </span>
        </div>
        {sysOrder.map((id) => {
          const s = me.systems[id];
          if (!s || s.level <= 0) return null;
          const locked = ionLock(s);
          const broken = s.damage;
          const powered = s.power;
          return (
            <div key={id} className="sysc" title={`${SYSTEMS[id].name}: ${SYSTEMS[id].blurb}`}>
              <button
                className={`icon ${powered ? '' : 'off'} ${capacity(s) === 0 ? 'broken' : ''}`}
                onClick={() => (id === 'weapons' || id === 'drones' ? null : addPower(c, 0, id, 1) ? sfx('click') : sfx('deny'))}
                onContextMenu={(e) => {
                  e.preventDefault();
                  if (id !== 'weapons' && id !== 'drones') addPower(c, 0, id, -1);
                }}
              >
                <img src={sysIconUrl(id, SYSTEMS[id].color)} alt={id} />
              </button>
              {Array.from({ length: s.level }, (_, i) => {
                const cls = i >= s.level - broken ? 'dmg' : i >= s.level - broken - locked ? 'ion' : i < powered ? 'on' : '';
                return <span key={i} className={`bar ${cls}`} />;
              })}
            </div>
          );
        })}
        <div style={{ width: 8 }} />
        {subs.map((id) => {
          const s = me.systems[id];
          if (!s || s.level <= 0) return null;
          return (
            <div key={id} className="sysc" title={`${SYSTEMS[id].name}: ${SYSTEMS[id].blurb}`}>
              <button className={`icon ${capacity(s) === 0 ? 'broken' : ''}`} onClick={() => id === 'battery' && activateBattery(c, 0)}>
                <img src={sysIconUrl(id, SYSTEMS[id].color)} alt={id} />
              </button>
              {Array.from({ length: s.level }, (_, i) => (
                <span key={i} className={`bar ${i >= s.level - s.damage ? 'dmg' : 'on'}`} />
              ))}
            </div>
          );
        })}
      </div>
      {/* weapons & drones */}
      <div className="weapons panel">
        {me.weapons.map((w) => {
          const need = w.def.charge * (w.def.chain ? 1 - Math.min(w.chain, w.def.chain.max) * w.def.chain.step : 1);
          const cap = w.def.charges ? need * w.def.charges : need;
          const ready = w.charge >= need;
          const sel = aim.current?.slot === w.slot && (aim.current.kind === 'weapon' || aim.current.kind === 'beam');
          return (
            <button
              key={w.slot}
              className={`wcard ${w.powered ? 'on' : ''} ${sel ? 'sel' : ''}`}
              onClick={() => selectWeapon(w.slot)}
              onContextMenu={(e) => {
                e.preventDefault();
                toggleWeapon(c, 0, w.slot, false);
                setTarget(c, 0, w.slot, null);
              }}
            >
              <div className="wn" style={{ color: w.def.color }}>
                {w.slot + 1}. {w.def.name}
              </div>
              <div className="wb">
                <i className={ready ? 'ready' : ''} style={{ width: `${Math.min(100, (w.charge / cap) * 100)}%` }} />
              </div>
              <div className="meta">
                <span>
                  {'▮'.repeat(w.def.power)}
                  {w.def.missiles ? ' ➶' : ''}
                  {w.def.charges ? ` ×${Math.floor(w.charge / need)}` : ''}
                </span>
                <span
                  style={{ color: w.auto ? '#ffd166' : undefined, cursor: 'pointer' }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setAuto(c, 0, w.slot, !w.auto);
                  }}
                >
                  {w.auto ? 'AUTO' : 'auto'}
                </span>
              </div>
            </button>
          );
        })}
        {me.drones.map((d) => (
          <button key={`d${d.slot}`} className={`wcard ${d.powered ? 'on' : ''}`} style={{ width: 110 }} onClick={() => (toggleDrone(c, 0, d.slot) ? sfx('click') : sfx('deny'))} disabled={d.spent}>
            <div className="wn" style={{ color: d.def.color }}>
              ⬡ {d.def.name}
            </div>
            <div className="meta">
              <span>{'▮'.repeat(d.def.power)}</span>
              <span>{d.spent ? 'spent' : d.deployed ? 'active' : d.powered ? '...' : 'off'}</span>
            </div>
          </button>
        ))}
      </div>
      <Abilities c={c} aim={aim} />
      {banner && (
        <div className="banner">
          <div className="b1">{banner.b1}</div>
          {banner.b2 && <div className="b2">{banner.b2}</div>}
        </div>
      )}
      {c.surrenderPending && (
        <div className="overlay-dim">
          <div className="event panel">
            <div className="event-head">
              <div className="event-title">They hail you</div>
            </div>
            <div className="event-body">“Enough! We yield. Take what you want and let us go.” The {enemy.name} powers down its weapons and waits.</div>
            <div className="choices">
              <button className="choice blue" onClick={() => acceptSurrender(c, true)}>
                Accept their surrender.
              </button>
              <button className="choice" onClick={() => acceptSurrender(c, false)}>
                No terms. Keep firing.
              </button>
            </div>
          </div>
        </div>
      )}
      {done && (
        <div className="overlay-dim">
          <div className="event panel">
            <div className="event-head">
              <div className="event-title" style={{ color: done === 'lost' ? '#ff6b6b' : '#7fe3a1' }}>
                {RESULT_TITLE[done]}
              </div>
            </div>
            <div className="choices">
              <button className="choice blue" onClick={finish}>
                Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const RESULT_TITLE: Record<CombatResult, string> = {
  destroyed: 'Enemy destroyed',
  crewKilled: 'Enemy crew eliminated',
  enemyFled: 'The enemy escaped',
  playerFled: 'You jumped away',
  surrendered: 'They surrendered',
  lost: 'Your ship is lost',
};

function Abilities({ c, aim }: { c: Combat; aim: React.MutableRefObject<Aim> }) {
  const me = c.ships[0];
  const list: React.ReactNode[] = [];
  const btn = (id: SystemId, label: string, onClick: () => void, cd: number, cdMax: number, active = false, disabled = false) => {
    if (!me.systems[id] || me.systems[id]!.level <= 0) return;
    list.push(
      <button key={id + label} className={`ability ${active ? 'active' : ''}`} disabled={disabled || effective(me, id) <= 0} onClick={onClick}>
        <img src={sysIconUrl(id, SYSTEMS[id].color)} alt="" />
        {label}
        {cd > 0 && <span className="cd" style={{ width: `${(1 - cd / cdMax) * 100}%` }} />}
      </button>,
    );
  };
  btn('cloaking', me.cloakT > 0 ? `Veiled ${Math.ceil(me.cloakT)}s` : 'Veil', () => activateCloak(c, 0), me.cloakCd, 20, me.cloakT > 0, me.cloakCd > 0 || me.cloakT > 0);
  btn('echolens', me.echoT > 0 ? `Foresight ${Math.ceil(me.echoT)}s` : 'Foresight', () => activateEcho(c, 0), me.echoCd, 25, me.echoT > 0, me.echoCd > 0);
  btn('siphon', 'Siphon power', () => activateSiphon(c, 0), me.siphonCd, 20, false, me.siphonCd > 0);
  btn('hacking', me.spike ? (me.spike.t < 0 ? 'Spike in flight' : 'Pulse spike') : 'Launch spike (1 part)', () => (me.spike ? activateHack(c, 0) : (aim.current = { kind: 'hack', color: '#5ffff0' })), me.hackCd, 25, false, me.hackCd > 0 || (!!me.spike && me.spike.t < 0));
  btn('mindcontrol', 'Mindlock', () => (aim.current = { kind: 'mind', color: '#ff8bd8' }), me.mcCd, 40, false, me.mcCd > 0);
  btn('teleporter', 'Board enemy', () => (aim.current = { kind: 'teleport', color: '#ffd84d' }), me.teleCd, 20, false, me.teleCd > 0);
  if (me.systems.teleporter && c.crew.some((x) => !x.dead && x.side === 0 && x.on === 1)) btn('teleporter', 'Recall boarders', () => teleportReturn(c, 0), me.teleCd, 20, false, me.teleCd > 0);
  btn('artillery', 'Aim spinal mount', () => (aim.current = { kind: 'artillery', color: '#ff9a3d' }), 0, 1);
  btn('battery', me.batteryT > 0 ? `Capacitor ${Math.ceil(me.batteryT)}s` : 'Capacitor', () => activateBattery(c, 0), me.batteryCd, 40, me.batteryT > 0, me.batteryCd > 0 || me.batteryT > 0);
  if (!list.length) return null;
  return <div className="abilities panel">{list}</div>;
}
