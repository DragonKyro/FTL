import { useState } from 'react';
import { sfx } from '@/audio/audio';
import { CAMPAIGNS, DRONES, FACTIONS, SHIP_LIST, SPECIES, SYSTEMS, WEAPONS } from '@/game/data';
import type { SystemId } from '@/game/types';
import { portraitUrl } from '@/render/crewArt';
import { sysIconUrl } from '@/render/icons';
import { shipUnlocked, useSave } from '@/store/saveStore';
import { go, newGame } from '../game';
import { FactionTag, Stars } from '../shared/bits';
import { ShipPreview } from '../shared/ShipPreview';

export function Hangar() {
  const doc = useSave((s) => s.doc);
  const [sel, setSel] = useState(SHIP_LIST[0].id);
  const ship = SHIP_LIST.find((s) => s.id === sel)!;
  const camp = CAMPAIGNS[ship.campaign];
  const unlocked = shipUnlocked(ship, doc);
  const won = doc.wins.includes(ship.campaign);
  const endings = doc.meta.filter((m) => m.startsWith(`ending.${ship.campaign}.`)).length;
  return (
    <div className="hangar">
      <div className="panel list scroll">
        <div className="row" style={{ justifyContent: 'space-between', marginBottom: 8 }}>
          <span className="title-font" style={{ fontSize: 14 }}>
            Shipyard
          </span>
          <button className="btn small ghost" onClick={() => go('title')}>
            Back
          </button>
        </div>
        {SHIP_LIST.map((s) => {
          const ok = shipUnlocked(s, doc);
          const c = CAMPAIGNS[s.campaign];
          return (
            <button
              key={s.id}
              className={`ship-tab ${s.id === sel ? 'on' : ''} ${ok ? '' : 'locked'}`}
              onClick={() => {
                sfx('click');
                setSel(s.id);
              }}
            >
              <span className="n" style={{ color: FACTIONS[s.faction].color }}>
                {ok ? '' : '🔒 '}
                {s.name}
                {doc.wins.includes(s.campaign) ? ' ✦' : ''}
              </span>
              <span className="c">{c ? c.title : s.className}</span>
            </button>
          );
        })}
      </div>
      <div className="panel center">
        <ShipPreview shipId={ship.id} />
        <div style={{ position: 'absolute', left: 18, top: 14 }}>
          <div className="title-font" style={{ fontSize: 30 }}>
            {ship.name}
          </div>
          <div className="dim">{ship.className}</div>
        </div>
        <div style={{ position: 'absolute', left: 18, bottom: 14, right: 18, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
          {Object.entries(ship.systems)
            .filter(([, v]) => (v ?? 0) > 0)
            .map(([id, v]) => (
              <span key={id} className="chip" title={SYSTEMS[id as SystemId].blurb}>
                <img src={sysIconUrl(id as SystemId)} width={16} height={16} alt="" /> {SYSTEMS[id as SystemId].name} {v}
              </span>
            ))}
        </div>
      </div>
      <div className="panel info scroll">
        {camp ? (
          <>
            <div>
              <div className="camp-title">{camp.title}</div>
              <div className="dim" style={{ fontStyle: 'italic' }}>
                {camp.tagline}
              </div>
            </div>
            <div className="row" style={{ flexWrap: 'wrap' }}>
              <FactionTag id={camp.faction} /> <Stars n={camp.difficulty} />
              {won && <span className="chip good">Completed · {endings} ending{endings === 1 ? '' : 's'} found</span>}
            </div>
            <div style={{ fontSize: 15, lineHeight: 1.5 }}>{ship.blurb}</div>
            <div className="dim" style={{ fontSize: 14 }}>
              {camp.themes}
            </div>
          </>
        ) : (
          <div className="dim">This ship's campaign is still being written.</div>
        )}
        <div>
          <div className="title-font dim" style={{ fontSize: 12, marginBottom: 4 }}>
            Crew
          </div>
          <div className="crew-mini">
            {ship.crew.map((c) => (
              <span key={c.name} className="m" title={SPECIES[c.species].quirks.join(' · ')}>
                <img src={portraitUrl(c.species, 68)} alt="" />
                <span>
                  {c.name}
                  <br />
                  <span className="dim" style={{ fontSize: 11 }}>
                    {SPECIES[c.species].name}
                  </span>
                </span>
              </span>
            ))}
          </div>
        </div>
        <div>
          <div className="title-font dim" style={{ fontSize: 12, marginBottom: 4 }}>
            Loadout
          </div>
          <div className="col" style={{ gap: 4, fontSize: 14 }}>
            {ship.weapons.map((w) => (
              <span key={w}>
                <b style={{ color: WEAPONS[w].color }}>{WEAPONS[w].name}</b> <span className="dim">— {WEAPONS[w].blurb}</span>
              </span>
            ))}
            {ship.drones.map((d) => (
              <span key={d}>
                <b style={{ color: DRONES[d].color }}>{DRONES[d].name}</b> <span className="dim">— {DRONES[d].blurb}</span>
              </span>
            ))}
            <span className="dim">
              Hull {ship.hull} · Reactor {ship.reactor} · Fuel {ship.fuel} · Missiles {ship.missiles} · Scrap {ship.scrap}
            </span>
          </div>
        </div>
        <div className="col" style={{ gap: 3 }}>
          {ship.traits.map((t) => (
            <span key={t} style={{ fontSize: 14 }}>
              ◆ {t}
            </span>
          ))}
        </div>
        <div style={{ flex: 1 }} />
        {unlocked ? (
          <button
            className="btn primary"
            disabled={!camp}
            onClick={() => {
              sfx('select');
              newGame(ship.id);
            }}
          >
            Launch the {ship.name}
          </button>
        ) : (
          <div className="chip bad" style={{ justifyContent: 'center', padding: 10 }}>
            🔒 {ship.unlock?.text}
          </div>
        )}
      </div>
    </div>
  );
}
