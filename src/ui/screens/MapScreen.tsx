import { useEffect, useRef, useState } from 'react';
import { sfx } from '@/audio/audio';
import { CAMPAIGNS, FACTIONS, HAZARDS, SECTOR_TYPES, SHIPS, SPECIES } from '@/game/data';
import { choiceViews, renderText } from '@/game/run/events';
import type { Beacon } from '@/game/run/state';
import { canJump, canLeaveSector } from '@/game/run/voyage';
import { portraitUrl } from '@/render/crewArt';
import { MapView } from '@/render/mapView';
import { metaSet, useSave } from '@/store/saveStore';
import { clearToast, dismissResult, go, jumpTo, leaveSector, pick, setOverlay, signalDistress, useGame } from '../game';
import { changeClass, Prose } from '../shared/bits';
import { HelpOverlay } from './Help';
import { ShipPanel } from './ShipPanel';
import { StorePanel } from './Store';

export function MapScreen() {
  const { run, result, toast, overlay, warp } = useGame();
  useGame((s) => s.tick);
  const ref = useRef<HTMLCanvasElement>(null);
  const view = useRef<MapView | null>(null);
  const [hover, setHover] = useState<Beacon | null>(null);
  const [mouse, setMouse] = useState<[number, number]>([0, 0]);
  const hoverRef = useRef<number | null>(null);
  hoverRef.current = hover?.id ?? null;
  const camp = run ? CAMPAIGNS[run.campaignId] : undefined;
  const accent = camp ? FACTIONS[camp.faction].color : '#5fe3d0';

  useEffect(() => {
    const cv = ref.current!;
    const v = new MapView(cv);
    view.current = v;
    const resize = () => v.resize(window.innerWidth, window.innerHeight);
    resize();
    window.addEventListener('resize', resize);
    let raf = 0;
    const draw = (ms: number) => {
      const r = useGame.getState().run;
      if (r) v.draw(r, hoverRef.current, ms / 1000, accent);
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [accent]);

  useEffect(() => {
    if (!toast.length) return;
    const t = setTimeout(clearToast, 4200);
    return () => clearTimeout(t);
  }, [toast]);

  if (!run) return null;
  const pending = run.pending;
  const busy = !!pending || !!result;
  const here = run.map.beacons[run.at];

  const onMove = (e: React.MouseEvent) => {
    setMouse([e.clientX, e.clientY]);
    const b = view.current?.beaconAt(run, e.clientX, e.clientY) ?? null;
    if (b?.id !== hover?.id) setHover(b);
  };
  const onClick = () => {
    if (busy || !hover) return;
    if (canJump(run, hover.id)) {
      sfx('deny');
      return;
    }
    jumpTo(hover.id);
  };

  return (
    <div className="fill">
      <canvas ref={ref} className="stage" onMouseMove={onMove} onClick={onClick} style={{ cursor: hover && !busy && here.links.includes(hover.id) ? 'pointer' : 'default' }} />
      <div className="map-top">
        <div>
          <div className="dim title-font" style={{ fontSize: 13, color: accent }}>
            {camp?.title} · Sector {run.sector} of 8
          </div>
          <div className="sector-name">{run.sectorName}</div>
          <div className="dim" style={{ maxWidth: 520, fontSize: 14 }}>
            {SECTOR_TYPES[run.sectorType]?.blurb}
          </div>
        </div>
      </div>
      <SidePanel />
      {hover && !busy && (
        <div className="tooltip panel" style={{ left: mouse[0] + 16, top: mouse[1] + 12 }}>
          <BeaconInfo b={hover} />
          {here.links.includes(hover.id) && <div className="dim" style={{ marginTop: 4 }}>Click to jump (1 fuel)</div>}
        </div>
      )}
      {Date.now() - warp < 1200 && <div key={warp} className="warp" />}
      {toast.length > 0 && (
        <div className="toast panel">
          {toast.map((t, i) => (
            <div key={i}>{t}</div>
          ))}
        </div>
      )}
      {result && <ResultDialog />}
      {!result && pending?.kind === 'event' && <EventDialog />}
      {!result && pending?.kind === 'store' && <StorePanel />}
      {!result && pending?.kind === 'sectorChoice' && <SectorChoice />}
      {overlay === 'ship' && <ShipPanel />}
      {overlay === 'help' && <HelpOverlay />}
    </div>
  );
}

function BeaconInfo({ b }: { b: Beacon }) {
  const run = useGame((s) => s.run)!;
  const known = b.visited || b.known;
  const fac = FACTIONS[b.faction];
  const lines: string[] = [];
  if (b.dark) lines.push('Swallowed by the Collapse. Dangerous.');
  if (b.kind === 'exit') lines.push('Exit beacon — the way to the next sector.');
  if (b.kind === 'boss') lines.push('The final beacon. Your story ends here.');
  if (b.beatTitle && !b.visited) lines.push(`Story: ${b.beatTitle}`);
  if (b.kind === 'store' && known) lines.push(`${fac.short} store`);
  if (b.kind === 'distress') lines.push('Distress signal');
  if (b.hazard) lines.push(HAZARDS[b.hazard].name);
  if (b.visited) lines.push('Visited');
  if (!lines.length) lines.push(known ? `${fac.short} space` : 'Unexplored');
  void run;
  return (
    <div>
      {lines.map((l, i) => (
        <div key={i}>{l}</div>
      ))}
    </div>
  );
}

function SidePanel() {
  const run = useGame((s) => s.run)!;
  useGame((s) => s.tick);
  const ship = SHIPS[run.shipId];
  const fac = FACTIONS[ship.faction];
  const exit = canLeaveSector(run);
  const front = run.map.front;
  const here = run.map.beacons[run.at];
  const danger = here.x - front < 0.12;
  const repEntries = Object.entries(run.rep)
    .filter(([, v]) => v)
    .sort((a, b) => Math.abs(b[1]!) - Math.abs(a[1]!))
    .slice(0, 6);
  return (
    <div className="map-side panel scroll">
      <div className="row" style={{ justifyContent: 'space-between' }}>
        <div>
          <div className="title-font" style={{ fontSize: 18, color: fac.color }}>
            {run.shipName}
          </div>
          <div className="dim" style={{ fontSize: 12 }}>
            {ship.className}
          </div>
        </div>
        <button className="btn small ghost" onClick={() => setOverlay('help')}>
          ?
        </button>
      </div>
      <div>
        <div className="row" style={{ justifyContent: 'space-between', fontSize: 13 }}>
          <span>Hull</span>
          <b>
            {run.hull}/{run.maxHull}
          </b>
        </div>
        <div className="hull-bar" style={{ flexWrap: 'wrap' }}>
          {Array.from({ length: run.maxHull }, (_, i) => (
            <i key={i} className={i < run.hull ? 'on' : ''} style={{ width: 6 }} />
          ))}
        </div>
      </div>
      <div className="res">
        <div className="r">
          Scrap <b className="price">{run.scrap}</b>
        </div>
        <div className="r">
          Fuel <b style={{ color: run.fuel <= 2 ? '#ff8a8a' : undefined }}>{run.fuel}</b>
        </div>
        <div className="r">
          Missiles <b>{run.missiles}</b>
        </div>
        <div className="r">
          Drone parts <b>{run.droneParts}</b>
        </div>
      </div>
      <div className="crew-mini">
        {run.crew.map((c) => (
          <span key={c.id} className="m" title={`${SPECIES[c.species].name} — ${Math.round(c.hp)}/${SPECIES[c.species].hp} HP`}>
            <img src={portraitUrl(c.species, 68)} alt="" style={{ width: 26, height: 26 }} />
            <span style={{ fontSize: 12 }}>{c.name.split(' ')[0]}</span>
          </span>
        ))}
      </div>
      {danger && <div className="chip bad">The Collapse is close. Keep moving.</div>}
      <button className="btn" onClick={() => setOverlay('ship')}>
        Ship · Upgrades · Crew
      </button>
      {here.store && !run.pending && (
        <button
          className="btn"
          onClick={() => {
            run.pending = { kind: 'store' };
            useGame.setState((st) => ({ tick: st.tick + 1 }));
          }}
        >
          Open store
        </button>
      )}
      {exit && (
        <button className="btn primary" onClick={() => leaveSector()}>
          Jump to sector {run.sector + 1}
        </button>
      )}
      {run.fuel <= 0 && !run.pending && (
        <button className="btn danger" onClick={signalDistress}>
          Out of fuel — signal for help
        </button>
      )}
      <div>
        <div className="title-font dim" style={{ fontSize: 11, marginBottom: 4 }}>
          Standing
        </div>
        <div className="row" style={{ flexWrap: 'wrap', gap: 4 }}>
          {repEntries.map(([f, v]) => (
            <span key={f} className={`chip ${v! > 0 ? 'good' : 'bad'}`}>
              {FACTIONS[f as keyof typeof FACTIONS].short} {v! > 0 ? '+' : ''}
              {v}
            </span>
          ))}
        </div>
      </div>
      <div style={{ flex: 1 }} />
      <div className="row" style={{ gap: 6 }}>
        <button className="btn small" style={{ flex: 1 }} onClick={() => go('codex')}>
          Codex
        </button>
        <button className="btn small" style={{ flex: 1 }} onClick={() => go('title')}>
          Menu
        </button>
      </div>
    </div>
  );
}

function EventDialog() {
  const run = useGame((s) => s.run)!;
  const doc = useSave((s) => s.doc);
  const p = run.pending;
  if (p?.kind !== 'event') return null;
  const ev = p.event;
  const meta = metaSet(doc);
  const views = choiceViews(run, ev, p.tokens, meta);
  const text = renderText(ev.text, run, p.tokens);
  const sp = ev.speaker?.species;
  const fac = ev.speaker?.faction ? FACTIONS[ev.speaker.faction] : null;
  const isStory = ev.id.startsWith(run.campaignId);
  return (
    <div className="overlay-dim">
      <div className="event panel" style={{ borderColor: isStory ? FACTIONS[CAMPAIGNS[run.campaignId]?.faction ?? 'independent'].color : undefined }}>
        <div className="event-head">
          {sp && <img src={portraitUrl(sp, 144)} alt="" />}
          <div>
            <div className="event-title">{ev.title ?? (p.finale ? 'The Final Beacon' : 'Beacon')}</div>
            <div className="dim" style={{ fontSize: 13 }}>
              {ev.speaker?.name}
              {fac ? ` · ${fac.name}` : ''}
              {ev.hazard ? ` · ${HAZARDS[ev.hazard].name}` : ''}
            </div>
          </div>
        </div>
        <div className="event-body scroll">
          <Prose text={text} />
        </div>
        <div className="choices">
          {views.length ? (
            views.map((v, i) => (
              <button key={v.index} className={`choice ${v.blue ? 'blue' : ''}`} disabled={!v.enabled} onClick={() => pick(v.index)}>
                <span className="k">{i + 1}.</span>
                <span>{v.text}</span>
                {v.req && <span className="req">{v.req}</span>}
              </button>
            ))
          ) : (
            <button className="choice" onClick={() => pick(0)}>
              <span className="k">1.</span> Continue
            </button>
          )}
        </div>
        <EventKeys n={Math.max(1, views.length)} onPick={(i) => (views.length ? views[i]?.enabled && pick(views[i].index) : pick(0))} />
      </div>
    </div>
  );
}

function EventKeys({ n, onPick }: { n: number; onPick: (i: number) => void }) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      const d = Number(e.key);
      if (d >= 1 && d <= n) onPick(d - 1);
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  });
  return null;
}

function ResultDialog() {
  const result = useGame((s) => s.result)!;
  const run = useGame((s) => s.run)!;
  const next = run.pending;
  const label = next?.kind === 'combat' ? 'Battle stations' : next?.kind === 'store' ? 'Trade' : next?.kind === 'ending' ? 'The end' : next?.kind === 'gameOver' ? 'Continue' : next?.kind === 'event' ? 'Continue' : 'Back to the map';
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === '1') dismissResult();
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  });
  return (
    <div className="overlay-dim">
      <div className="event panel">
        {result.text && (
          <div className="event-body scroll">
            <Prose text={result.text} />
          </div>
        )}
        {result.changes.length > 0 && (
          <div className="changes" style={{ paddingTop: result.text ? 0 : 16 }}>
            {result.changes.map((c, i) => (
              <span key={i} className={changeClass(c)}>
                {c}
              </span>
            ))}
          </div>
        )}
        <div className="choices">
          <button className={`choice ${next?.kind === 'combat' ? 'blue' : ''}`} onClick={dismissResult}>
            <span className="k">1.</span> {label}
          </button>
        </div>
      </div>
    </div>
  );
}

function SectorChoice() {
  const run = useGame((s) => s.run)!;
  const p = run.pending;
  if (p?.kind !== 'sectorChoice') return null;
  const plan = CAMPAIGNS[run.campaignId]?.sectors[run.sector];
  return (
    <div className="overlay-dim">
      <div className="event panel">
        <div className="event-head">
          <div>
            <div className="event-title">Choose your route</div>
            <div className="dim">Sector {run.sector + 1}{plan?.name ? ` — ${plan.name}` : ''}</div>
          </div>
        </div>
        <div className="choices">
          {p.options.map((o) => (
            <button key={o} className="choice" onClick={() => leaveSector(o)}>
              <span>
                <b>{SECTOR_TYPES[o].name}</b>
                <br />
                <span className="dim" style={{ fontSize: 14 }}>
                  {SECTOR_TYPES[o].blurb}
                </span>
              </span>
            </button>
          ))}
          <button
            className="choice"
            onClick={() => {
              run.pending = null;
              useGame.setState((s) => ({ tick: s.tick + 1 }));
            }}
          >
            Not yet
          </button>
        </div>
      </div>
    </div>
  );
}
