import { useState } from 'react';
import { sfx } from '@/audio/audio';
import { AUGMENTS, DRONES, SHIPS, SPECIES, SYSTEMS, WEAPONS } from '@/game/data';
import { skillLevel, skillProgress } from '@/game/sim/power';
import { dismissCrew, moveItem, reactorCost, upgrade, upgradeCost, upgradeReactor } from '@/game/run/store';
import type { SkillId, SystemId } from '@/game/types';
import { portraitUrl } from '@/render/crewArt';
import { sysIconUrl } from '@/render/icons';
import { commitRun, setOverlay, useGame } from '../game';
import { ShipPreview } from '../shared/ShipPreview';
import { ItemIcon, itemBlurb } from './Store';

const SKILLS: SkillId[] = ['piloting', 'engines', 'shields', 'weapons', 'repair', 'combat'];

export function ShipPanel() {
  const run = useGame((s) => s.run)!;
  useGame((s) => s.tick);
  const [tab, setTab] = useState<'systems' | 'crew' | 'loadout' | 'log'>('systems');
  const [msg, setMsg] = useState('');
  const [picked, setPicked] = useState<string | null>(null);
  const ship = SHIPS[run.shipId];
  const act = (err: string | null, ok: string) => {
    setMsg(err ?? ok);
    sfx(err ? 'deny' : 'buy');
    commitRun();
  };
  const installed = (Object.keys(run.systems) as SystemId[]).filter((s) => (run.systems[s] ?? 0) > 0);
  const main = installed.filter((s) => SYSTEMS[s].kind === 'main');
  const sub = installed.filter((s) => SYSTEMS[s].kind === 'sub');
  const clickSlot = (loc: string) => {
    if (!picked) {
      setPicked(loc);
      return;
    }
    if (picked === loc) {
      setPicked(null);
      return;
    }
    act(moveItem(run, picked, loc), 'Moved.');
    setPicked(null);
  };
  return (
    <div className="overlay-dim">
      <div className="modal panel">
        <div className="modal-head">
          <div>
            <div className="title-font" style={{ fontSize: 20 }}>
              {run.shipName}
            </div>
            <div className="dim" style={{ fontSize: 13 }}>
              Scrap <b className="price">{run.scrap}</b> · Reactor {run.reactor}
            </div>
          </div>
          <div className="tabs">
            {(['systems', 'crew', 'loadout', 'log'] as const).map((t) => (
              <button key={t} className={`tab ${tab === t ? 'on' : ''}`} onClick={() => setTab(t)}>
                {t}
              </button>
            ))}
          </div>
          <button className="btn" onClick={() => setOverlay(null)}>
            Close
          </button>
        </div>
        {msg && (
          <div style={{ padding: '6px 16px', fontSize: 13 }} className="dim">
            {msg}
          </div>
        )}
        <div className="scroll" style={{ flex: 1 }}>
          {tab === 'systems' && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 12, padding: 14 }}>
              <div className="col">
                <div className="card">
                  <div className="h">Reactor</div>
                  <div className="lvl">
                    {Array.from({ length: Math.min(25, run.reactor + 1) }, (_, i) => (
                      <i key={i} className={i < run.reactor ? 'on' : ''} style={{ width: 8 }} />
                    ))}
                  </div>
                  <button className="btn small" disabled={reactorCost(run) === null || run.scrap < (reactorCost(run) ?? 0)} onClick={() => act(upgradeReactor(run), 'Reactor upgraded.')}>
                    +1 bar · <span className="price">{reactorCost(run) ?? '—'}</span>
                  </button>
                </div>
                {[...main, ...sub].map((id) => {
                  const lvl = run.systems[id] ?? 0;
                  const cost = upgradeCost(run, id);
                  const def = SYSTEMS[id];
                  return (
                    <div key={id} className="card" style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                      <img src={sysIconUrl(id, def.color)} width={34} height={34} alt="" />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 700 }}>
                          {def.name} <span className="dim" style={{ fontWeight: 400, fontSize: 12 }}>· {def.kind === 'sub' ? 'subsystem' : 'system'}</span>
                        </div>
                        <div className="lvl" style={{ margin: '4px 0' }}>
                          {Array.from({ length: def.maxLevel }, (_, i) => (
                            <i key={i} className={i < lvl ? 'on' : ''} />
                          ))}
                        </div>
                        <div className="s">
                          Now: {def.levels[lvl - 1]}
                          {lvl < def.maxLevel ? ` → ${def.levels[lvl]}` : ''}
                        </div>
                      </div>
                      <button className="btn small" disabled={cost === null || run.scrap < (cost ?? 0)} onClick={() => act(upgrade(run, id), `${def.name} upgraded.`)}>
                        {cost === null ? 'Max' : <>Upgrade · <span className="price">{cost}</span></>}
                      </button>
                    </div>
                  );
                })}
              </div>
              <div style={{ position: 'relative', minHeight: 280, borderRadius: 10, overflow: 'hidden', border: '1px solid var(--line)' }}>
                <ShipPreview shipId={run.shipId} roomSys={run.roomSys} crew={run.crew.map((c) => c.species)} />
              </div>
            </div>
          )}
          {tab === 'crew' && (
            <div className="grid">
              {run.crew.map((c) => {
                const sp = SPECIES[c.species];
                return (
                  <div key={c.id} className="card">
                    <div className="h">
                      <img src={portraitUrl(c.species, 72)} alt="" />
                      <span>
                        {c.name}
                        <div className="s" style={{ fontWeight: 400 }}>
                          {sp.name} · {Math.round(c.hp)}/{sp.hp} HP{c.kills ? ` · ${c.kills} kills` : ''}
                        </div>
                      </span>
                    </div>
                    <div className="d">{sp.quirks.join(' · ')}{c.graft ? ` · Graft: ${c.graft}` : ''}</div>
                    {SKILLS.map((s) => (
                      <div key={s} className="skill">
                        <span className="dim">
                          {s} {['', 'I', 'II'][skillLevel(c, s)]}
                        </span>
                        <div className="sb">
                          <i style={{ width: `${Math.round(((skillLevel(c, s) + skillProgress(c, s)) / 3) * 100)}%` }} />
                        </div>
                      </div>
                    ))}
                    <button className="btn small ghost" onClick={() => confirm(`Dismiss ${c.name}?`) && act(dismissCrew(run, c.id), `${c.name} leaves the ship.`)}>
                      Dismiss
                    </button>
                  </div>
                );
              })}
            </div>
          )}
          {tab === 'loadout' && (
            <div className="col" style={{ padding: 14, gap: 14 }}>
              <div className="dim" style={{ fontSize: 13 }}>
                Click an item, then click where it should go. Cargo holds 4 spare items.
              </div>
              <Section title={`Weapons (${ship.weaponSlots} slots)`}>
                {Array.from({ length: ship.weaponSlots }, (_, i) => {
                  const id = run.weapons[i];
                  return (
                    <button key={i} className={`slot ${picked === `w${i}` ? 'picked' : ''}`} onClick={() => clickSlot(`w${i}`)}>
                      {id ? (
                        <span className="row">
                          <ItemIcon it={{ kind: 'weapon', id }} />
                          <span>
                            <b style={{ color: WEAPONS[id].color }}>{WEAPONS[id].name}</b>
                            <div className="s">{itemBlurb({ kind: 'weapon', id })}</div>
                          </span>
                        </span>
                      ) : (
                        <span className="dim">Empty weapon slot</span>
                      )}
                    </button>
                  );
                })}
              </Section>
              <Section title={`Drones (${ship.droneSlots} slots${run.systems.drones ? '' : ' — needs Drone Control'})`}>
                {Array.from({ length: ship.droneSlots }, (_, i) => {
                  const id = run.drones[i];
                  return (
                    <button key={i} className={`slot ${picked === `d${i}` ? 'picked' : ''}`} onClick={() => clickSlot(`d${i}`)}>
                      {id ? (
                        <span className="row">
                          <ItemIcon it={{ kind: 'drone', id }} />
                          <span>
                            <b style={{ color: DRONES[id].color }}>{DRONES[id].name}</b>
                            <div className="s">{DRONES[id].blurb}</div>
                          </span>
                        </span>
                      ) : (
                        <span className="dim">Empty drone slot</span>
                      )}
                    </button>
                  );
                })}
              </Section>
              <Section title={`Cargo (${run.cargo.length}/4)`}>
                {run.cargo.map((k, i) => {
                  const [t, id] = k.split(':');
                  const name = t === 'w' ? WEAPONS[id]?.name : DRONES[id]?.name;
                  return (
                    <button key={i} className={`slot ${picked === `c${i}` ? 'picked' : ''}`} onClick={() => clickSlot(`c${i}`)}>
                      <span className="row">
                        <ItemIcon it={{ kind: t === 'w' ? 'weapon' : 'drone', id }} /> {name}
                      </span>
                    </button>
                  );
                })}
                {picked && !picked.startsWith('c') && (
                  <button className="slot" onClick={() => (act(moveItem(run, picked, 'c'), 'Stowed.'), setPicked(null))}>
                    <span className="dim">Stow in cargo</span>
                  </button>
                )}
              </Section>
              <Section title={`Augments (${run.augments.length}/3)`}>
                {run.augments.map((a) => (
                  <div key={a} className="slot">
                    <b>{AUGMENTS[a]?.name}</b>
                    <div className="s">{AUGMENTS[a]?.blurb}</div>
                  </div>
                ))}
              </Section>
            </div>
          )}
          {tab === 'log' && (
            <div className="col" style={{ padding: 16, fontSize: 15 }}>
              {run.log.map((l, i) => (
                <div key={i}>· {l}</div>
              ))}
              <div className="dim" style={{ marginTop: 10 }}>
                Jumps {run.stats.jumps} · Fights {run.stats.fights} · Victories {run.stats.kills} · Scrap earned {run.stats.scrap} · Crew lost {run.stats.crewLost}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="title-font dim" style={{ fontSize: 12, marginBottom: 6 }}>
        {title}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 8 }}>{children}</div>
    </div>
  );
}
