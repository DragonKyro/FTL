import { useState } from 'react';
import { sfx } from '@/audio/audio';
import { AUGMENTS, DRONES, FACTIONS, SPECIES, SYSTEMS, WEAPONS } from '@/game/data';
import type { StoreItem } from '@/game/run/state';
import { buy, itemName, sell, sellValue } from '@/game/run/store';
import { rngFor } from '@/game/run/voyage';
import type { SpeciesId, SystemId } from '@/game/types';
import { portraitUrl } from '@/render/crewArt';
import { sysIconUrl } from '@/render/icons';
import { closeStore, commitRun, useGame } from '../game';

export function itemBlurb(it: { kind: string; id: string }): string {
  switch (it.kind) {
    case 'weapon': {
      const w = WEAPONS[it.id];
      return `${w.blurb} · ${w.power} power · ${w.charge}s${w.shots > 1 ? ` · ${w.shots} shots` : ''}${w.damage ? ` · ${w.damage} dmg` : ''}${w.missiles ? ' · uses missiles' : ''}`;
    }
    case 'drone':
      return `${DRONES[it.id].blurb} · ${DRONES[it.id].power} power`;
    case 'augment':
      return AUGMENTS[it.id].blurb;
    case 'crew':
      return SPECIES[it.id as SpeciesId].quirks.join(' · ');
    case 'system':
      return SYSTEMS[it.id as SystemId].blurb;
    case 'fuel':
      return 'One jump per unit.';
    case 'missiles':
      return 'Ammunition for missiles and bombs.';
    case 'droneParts':
      return 'Launch drones; fire breach spikes.';
    case 'repair':
      return 'Patch one point of hull.';
  }
  return '';
}

export function ItemIcon({ it }: { it: { kind: string; id: string } }) {
  if (it.kind === 'crew') return <img src={portraitUrl(it.id as SpeciesId, 72)} alt="" />;
  if (it.kind === 'system') return <img src={sysIconUrl(it.id as SystemId, SYSTEMS[it.id as SystemId].color)} alt="" />;
  const color = it.kind === 'weapon' ? WEAPONS[it.id]?.color : it.kind === 'drone' ? DRONES[it.id]?.color : it.kind === 'augment' ? '#c58cff' : '#ffd166';
  const glyph = it.kind === 'weapon' ? '⟫' : it.kind === 'drone' ? '⬡' : it.kind === 'augment' ? '◈' : it.kind === 'fuel' ? '⛽' : it.kind === 'missiles' ? '➶' : it.kind === 'droneParts' ? '⚙' : '✚';
  return (
    <span style={{ width: 36, height: 36, borderRadius: 6, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(255,255,255,0.05)', color, fontSize: 20, border: `1px solid ${color}` }}>
      {glyph}
    </span>
  );
}

export function StorePanel() {
  const run = useGame((s) => s.run)!;
  useGame((s) => s.tick);
  const [tab, setTab] = useState<'buy' | 'sell'>('buy');
  const [msg, setMsg] = useState('');
  const b = run.map.beacons[run.at];
  const stock = b.store;
  if (!stock) return null;
  const fac = FACTIONS[stock.faction];
  const doBuy = (i: number) => {
    const rng = rngFor(run);
    const err = buy(run, rng, stock, i);
    run.rngState = Math.floor(rng.next() * 4294967296) || 1;
    setMsg(err ?? `Bought ${itemName(stock.items[i])}.`);
    sfx(err ? 'deny' : 'buy');
    commitRun();
  };
  const doSell = (where: string) => {
    const err = sell(run, where);
    setMsg(err ?? 'Sold.');
    sfx(err ? 'deny' : 'buy');
    commitRun();
  };
  const goods = stock.items.map((it, i) => ({ it, i })).filter((x) => !['fuel', 'missiles', 'droneParts', 'repair'].includes(x.it.kind));
  const supplies = stock.items.map((it, i) => ({ it, i })).filter((x) => ['fuel', 'missiles', 'droneParts', 'repair'].includes(x.it.kind));
  const sellable: Array<{ where: string; key: string }> = [
    ...run.weapons.map((w, i) => (w ? { where: `w${i}`, key: `w:${w}` } : null)),
    ...run.drones.map((d, i) => (d ? { where: `d${i}`, key: `d:${d}` } : null)),
    ...run.cargo.map((k, i) => ({ where: `c${i}`, key: k })),
    ...run.augments.map((a, i) => ({ where: `a${i}`, key: `a:${a}` })),
  ].filter((x): x is { where: string; key: string } => !!x);
  return (
    <div className="overlay-dim">
      <div className="modal panel">
        <div className="modal-head">
          <div>
            <div className="title-font" style={{ fontSize: 20, color: fac.color }}>
              {fac.short} Store
            </div>
            <div className="dim" style={{ fontSize: 13 }}>
              Scrap <b className="price">{run.scrap}</b> · Fuel {run.fuel} · Missiles {run.missiles} · Parts {run.droneParts} · Hull {run.hull}/{run.maxHull}
            </div>
          </div>
          <div className="tabs">
            <button className={`tab ${tab === 'buy' ? 'on' : ''}`} onClick={() => setTab('buy')}>
              Buy
            </button>
            <button className={`tab ${tab === 'sell' ? 'on' : ''}`} onClick={() => setTab('sell')}>
              Sell
            </button>
          </div>
          <button className="btn" onClick={closeStore}>
            Leave
          </button>
        </div>
        {msg && <div style={{ padding: '6px 16px', fontSize: 13 }} className="dim">{msg}</div>}
        <div className="scroll" style={{ flex: 1 }}>
          {tab === 'buy' ? (
            <>
              <div className="grid">
                {goods.map(({ it, i }) => (
                  <ItemCard key={i} it={it} onBuy={() => doBuy(i)} afford={run.scrap >= it.price} />
                ))}
              </div>
              <div className="grid" style={{ paddingTop: 0 }}>
                {supplies.map(({ it, i }) => (
                  <div key={i} className="card">
                    <div className="h">
                      <ItemIcon it={it} /> {itemName(it)}
                    </div>
                    <div className="d">{itemBlurb(it)}</div>
                    <div className="row" style={{ justifyContent: 'space-between' }}>
                      <span className="price">{it.price} each</span>
                      <span className="row" style={{ gap: 4 }}>
                        <button className="btn small" disabled={run.scrap < it.price} onClick={() => doBuy(i)}>
                          +1
                        </button>
                        <button
                          className="btn small"
                          disabled={run.scrap < it.price * 5}
                          onClick={() => {
                            for (let k = 0; k < 5; k++) doBuy(i);
                          }}
                        >
                          +5
                        </button>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="grid">
              {sellable.map((s) => {
                const [k, id] = s.key.split(':');
                const kind = k === 'w' ? 'weapon' : k === 'd' ? 'drone' : 'augment';
                const name = k === 'w' ? WEAPONS[id]?.name : k === 'd' ? DRONES[id]?.name : AUGMENTS[id]?.name;
                return (
                  <div key={s.where} className="card">
                    <div className="h">
                      <ItemIcon it={{ kind, id }} /> {name}
                    </div>
                    <div className="s">{s.where.startsWith('c') ? 'In cargo' : 'Installed'}</div>
                    <button className="btn small" onClick={() => doSell(s.where)}>
                      Sell for {sellValue(s.key)}
                    </button>
                  </div>
                );
              })}
              {!sellable.length && <div className="dim">Nothing to sell.</div>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ItemCard({ it, onBuy, afford }: { it: StoreItem; onBuy: () => void; afford: boolean }) {
  return (
    <div className={`card ${it.sold ? 'sold' : ''}`}>
      <div className="h">
        <ItemIcon it={it} />
        <span>
          {itemName(it)}
          <div className="s" style={{ fontWeight: 400 }}>
            {it.kind}
          </div>
        </span>
      </div>
      <div className="d">{itemBlurb(it)}</div>
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <span className="price">{it.price}</span>
        <button className="btn small" disabled={it.sold || !afford} onClick={onBuy}>
          {it.sold ? 'Sold' : 'Buy'}
        </button>
      </div>
    </div>
  );
}
