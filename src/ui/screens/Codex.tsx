import { useState } from 'react';
import { AUGMENT_LIST, CAMPAIGNS, DRONE_LIST, FACTION_LIST, SHIP_LIST, SPECIES_LIST, SYSTEM_LIST, WEAPON_LIST } from '@/game/data';
import { TRUTH } from '@/game/data/codex';
import { portraitUrl } from '@/render/crewArt';
import { sysIconUrl } from '@/render/icons';
import { shipUnlocked, useSave } from '@/store/saveStore';
import { useGame, go } from '../game';
import { Prose, Stars } from '../shared/bits';

type Tab = 'species' | 'factions' | 'ships' | 'arsenal' | 'systems' | 'truth';

export function Codex() {
  const doc = useSave((s) => s.doc);
  const back = useGame((s) => s.back);
  const run = useGame((s) => s.run);
  const [tab, setTab] = useState<Tab>('species');
  const [sel, setSel] = useState<string>('sapien');
  const seen = new Set(doc.codex);
  const list = (): Array<{ id: string; name: string; icon?: string; locked?: boolean; color?: string }> => {
    switch (tab) {
      case 'species':
        return SPECIES_LIST.map((s) => ({ id: s.id, name: s.name, icon: portraitUrl(s.id, 60), locked: !seen.has(s.id) && s.playable === false }));
      case 'factions':
        return FACTION_LIST.map((f) => ({ id: f.id, name: f.name, color: f.color, locked: false }));
      case 'ships':
        return SHIP_LIST.map((s) => ({ id: s.id, name: s.name, locked: !shipUnlocked(s, doc) }));
      case 'arsenal':
        return [...WEAPON_LIST.filter((w) => w.rarity > 0).map((w) => ({ id: `w:${w.id}`, name: w.name, color: w.color })), ...DRONE_LIST.map((d) => ({ id: `d:${d.id}`, name: d.name, color: d.color })), ...AUGMENT_LIST.filter((a) => a.rarity > 0).map((a) => ({ id: `a:${a.id}`, name: a.name, color: '#c58cff' }))];
      case 'systems':
        return SYSTEM_LIST.map((s) => ({ id: s.id, name: s.name, icon: sysIconUrl(s.id, s.color) }));
      case 'truth':
        return TRUTH.map((t) => ({ id: t.id, name: seen.has(t.id) ? t.title : '? ? ?', locked: !seen.has(t.id) }));
    }
  };
  const items = list();
  const cur = items.find((i) => i.id === sel) ?? items[0];
  return (
    <div className="overlay-dim" style={{ background: 'radial-gradient(circle at 70% 30%, #16203a, #05070d)' }}>
      <div className="modal panel" style={{ width: 'min(1180px, 97vw)', height: '92vh' }}>
        <div className="modal-head">
          <div className="title-font" style={{ fontSize: 20 }}>
            Codex
          </div>
          <div className="tabs">
            {(['species', 'factions', 'ships', 'arsenal', 'systems', 'truth'] as Tab[]).map((t) => (
              <button
                key={t}
                className={`tab ${tab === t ? 'on' : ''}`}
                onClick={() => {
                  setTab(t);
                  setSel('');
                }}
              >
                {t === 'truth' ? `Truth ${TRUTH.filter((x) => seen.has(x.id)).length}/7` : t}
              </button>
            ))}
          </div>
          <button className="btn" onClick={() => go(run && back !== 'codex' ? back : 'title')}>
            Close
          </button>
        </div>
        <div className="codex-list" style={{ flex: 1, minHeight: 0 }}>
          <div className="l scroll">
            {items.map((i) => (
              <button key={i.id} className={`codex-item ${cur?.id === i.id ? 'on' : ''} ${i.locked ? 'locked' : ''}`} onClick={() => setSel(i.id)}>
                {i.icon ? <img src={i.icon} alt="" /> : <span style={{ width: 10, height: 10, borderRadius: 5, background: i.color ?? '#888', display: 'inline-block', margin: '0 10px' }} />}
                <span style={{ color: i.color }}>{i.name}</span>
              </button>
            ))}
          </div>
          <div className="codex-detail scroll">{cur && <Detail tab={tab} id={cur.id} locked={!!cur.locked} />}</div>
        </div>
      </div>
    </div>
  );
}

function Detail({ tab, id, locked }: { tab: Tab; id: string; locked: boolean }) {
  const doc = useSave((s) => s.doc);
  const run = useGame((s) => s.run);
  if (tab === 'species') {
    const s = SPECIES_LIST.find((x) => x.id === id)!;
    return (
      <div className="row" style={{ alignItems: 'flex-start', gap: 20 }}>
        <img src={portraitUrl(s.id, 200)} width={180} height={180} style={{ borderRadius: 12, border: '1px solid var(--line-2)' }} alt="" />
        <div>
          <h2>{s.name}</h2>
          <div className="dim">{s.homeworld}</div>
          <p style={{ fontStyle: 'italic' }}>{s.blurb}</p>
          <p>{locked ? 'You have not met them yet.' : s.lore}</p>
          <div className="row" style={{ flexWrap: 'wrap', gap: 6 }}>
            {s.quirks.map((q) => (
              <span key={q} className="chip info">
                {q}
              </span>
            ))}
          </div>
          <p className="dim" style={{ fontSize: 14 }}>
            HP {s.hp} · Speed {s.speed}× · Melee {s.melee}× · Repair {s.repair}× · {s.playable ? `Hire ~${s.cost} scrap` : 'Not recruitable'}
          </p>
        </div>
      </div>
    );
  }
  if (tab === 'factions') {
    const f = FACTION_LIST.find((x) => x.id === id)!;
    const rep = run?.rep[f.id];
    return (
      <div>
        <h2 style={{ color: f.color }}>{f.name}</h2>
        <p style={{ fontStyle: 'italic' }}>{f.blurb}</p>
        <p>{f.lore}</p>
        <p>
          <b>Wants:</b> {f.goal}
        </p>
        <p className="dim">Rivals: {f.rivals.map((r) => FACTION_LIST.find((x) => x.id === r)?.short).join(', ') || 'none'}</p>
        {rep !== undefined && <p>Your standing this voyage: {rep > 0 ? `+${rep}` : rep}</p>}
      </div>
    );
  }
  if (tab === 'ships') {
    const s = SHIP_LIST.find((x) => x.id === id)!;
    const c = CAMPAIGNS[s.campaign];
    const endings = c?.endings.map((e) => ({ e, got: doc.meta.includes(`ending.${s.campaign}.${e.id}`) })) ?? [];
    return (
      <div>
        <h2>{s.name}</h2>
        <div className="dim">{s.className}</div>
        <p>{s.lore}</p>
        {c && (
          <>
            <h3 style={{ marginBottom: 2 }}>{c.title}</h3>
            <div>
              <Stars n={c.difficulty} /> <span className="dim">— {c.tagline}</span>
            </div>
            <p className="dim">{c.themes}</p>
            <div className="col" style={{ gap: 4 }}>
              {endings.map(({ e, got }) => (
                <span key={e.id} className={`chip ${got ? 'good' : ''}`} style={{ alignSelf: 'flex-start' }}>
                  {got ? `✦ ${e.title}` : '✧ undiscovered ending'}
                </span>
              ))}
            </div>
          </>
        )}
        {locked && <p className="chip bad">🔒 {s.unlock?.text}</p>}
      </div>
    );
  }
  if (tab === 'arsenal') {
    const [k, key] = id.split(':');
    if (k === 'w') {
      const w = WEAPON_LIST.find((x) => x.id === key)!;
      return (
        <div>
          <h2 style={{ color: w.color }}>{w.name}</h2>
          <div className="dim">
            {w.family} · {w.kind}
          </div>
          <p>{w.blurb}</p>
          <p className="dim">
            Power {w.power} · Charge {w.charge}s · {w.shots} shot{w.shots > 1 ? 's' : ''} · {w.damage} damage{w.ion ? ` · ${w.ion} ion` : ''}
            {w.pierce ? ` · pierces ${w.pierce}` : ''}
            {w.fire ? ` · ${Math.round(w.fire * 100)}% fire` : ''}
            {w.breach ? ` · ${Math.round(w.breach * 100)}% breach` : ''}
            {w.missiles ? ' · uses missiles' : ''} · ~{w.cost} scrap
          </p>
        </div>
      );
    }
    if (k === 'd') {
      const d = DRONE_LIST.find((x) => x.id === key)!;
      return (
        <div>
          <h2 style={{ color: d.color }}>{d.name}</h2>
          <div className="dim">{d.kind} drone</div>
          <p>{d.blurb}</p>
          <p className="dim">
            Power {d.power} · ~{d.cost} scrap
          </p>
        </div>
      );
    }
    const a = AUGMENT_LIST.find((x) => x.id === key)!;
    return (
      <div>
        <h2>{a.name}</h2>
        <p>{a.blurb}</p>
        <p className="dim">~{a.cost} scrap</p>
      </div>
    );
  }
  if (tab === 'systems') {
    const s = SYSTEM_LIST.find((x) => x.id === id)!;
    return (
      <div>
        <h2 style={{ color: s.color }}>{s.name}</h2>
        <div className="dim">{s.kind === 'sub' ? 'Subsystem — no reactor power' : 'Main system'}</div>
        <p>{s.blurb}</p>
        <ol>
          {s.levels.map((l, i) => (
            <li key={i}>{l}</li>
          ))}
        </ol>
        {s.buyCost > 0 && <p className="dim">Installable at stores (~{s.buyCost} scrap).</p>}
      </div>
    );
  }
  const t = TRUTH.find((x) => x.id === id)!;
  if (locked)
    return (
      <div>
        <h2>? ? ?</h2>
        <p className="dim">A fragment of what is happening to the Gates. Every ship's story holds a different piece. Find them all.</p>
      </div>
    );
  return (
    <div>
      <h2>{t.title}</h2>
      <div className="dim" style={{ fontStyle: 'italic' }}>
        {t.source}
      </div>
      <div style={{ fontSize: 18, marginTop: 12 }}>
        <Prose text={t.text} />
      </div>
    </div>
  );
}
