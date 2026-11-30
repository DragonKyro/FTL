import { useEffect, useRef, useState } from 'react';
import { sfx } from '@/audio/audio';
import { CAMPAIGNS, FACTIONS, SHIP_LIST } from '@/game/data';
import { backdrop, drawBackdrop, drawGate } from '@/render/background';
import { shipUnlocked, useSave } from '@/store/saveStore';
import { go, useGame } from '../game';
import { Prose } from '../shared/bits';

const TONE: Record<string, [string, string, string]> = {
  triumph: ['#04070c', '#1a3a2e', '#7fe3a1'],
  bittersweet: ['#06060c', '#2a2440', '#ffd166'],
  dark: ['#060306', '#2a0e16', '#ff5a5a'],
  strange: ['#04040a', '#24204a', '#e8f4ff'],
};

function Backdrop({ pal, gate }: { pal: [string, string, string]; gate?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!;
    const g = cv.getContext('2d')!;
    let raf = 0;
    const draw = (ms: number) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      cv.width = w;
      cv.height = h;
      drawBackdrop(g, backdrop(`end:${pal.join()}`, pal, w, h), w, h, ms / 1000, 6);
      if (gate) drawGate(g, w * 0.82, h * 0.25, Math.min(w, h) * 0.16, pal[2], ms / 1000);
      g.fillStyle = 'rgba(0,0,0,0.4)';
      g.fillRect(0, 0, w, h);
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [pal, gate]);
  return <canvas ref={ref} className="stage" />;
}

export function EndingScreen() {
  const run = useGame((s) => s.run);
  const doc = useSave((s) => s.doc);
  const [page, setPage] = useState(0);
  const [before] = useState(() => new Set(SHIP_LIST.filter((s) => shipUnlocked(s)).map((s) => s.id)));
  if (!run) return null;
  const camp = CAMPAIGNS[run.campaignId];
  const ending = camp?.endings.find((e) => e.id === run.ended?.ending);
  const pages = ending?.text ?? ['Your voyage is over.'];
  const last = page >= pages.length - 1;
  const fac = camp ? FACTIONS[camp.faction] : null;
  const newShips = SHIP_LIST.filter((s) => shipUnlocked(s, doc) && !before.has(s.id));
  return (
    <div className="fill">
      <Backdrop pal={TONE[ending?.tone ?? 'bittersweet']} gate />
      <div className="story-wrap">
        <div style={{ textAlign: 'center' }}>
          <div className="title-font dim" style={{ fontSize: 14, color: fac?.color }}>
            {camp?.title} — Ending
          </div>
          <div className="title-font" style={{ fontSize: 40 }}>
            {ending?.title ?? run.ended?.title}
          </div>
        </div>
        <div className="story-page" key={page}>
          <Prose text={pages[page]} />
        </div>
        {last && (
          <div className="col" style={{ alignItems: 'center' }}>
            <div className="dim">
              {run.stats.jumps} jumps · {run.stats.fights} fights · {run.stats.scrap} scrap earned · {run.crew.length} crew came home
            </div>
            {newShips.length > 0 && <div className="chip good">New ship{newShips.length > 1 ? 's' : ''} unlocked: {newShips.map((s) => s.name).join(', ')}</div>}
          </div>
        )}
        <div className="row" style={{ justifyContent: 'center' }}>
          {!last ? (
            <button
              className="btn primary"
              onClick={() => {
                sfx('click');
                setPage(page + 1);
              }}
            >
              Continue
            </button>
          ) : (
            <button
              className="btn primary"
              onClick={() => {
                useGame.setState({ run: null });
                go('hangar');
              }}
            >
              Return to the shipyard
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export function GameOverScreen() {
  const run = useGame((s) => s.run);
  if (!run) return null;
  const camp = CAMPAIGNS[run.campaignId];
  const reason = run.pending?.kind === 'gameOver' ? run.pending.reason : 'Your voyage has ended.';
  return (
    <div className="fill">
      <Backdrop pal={['#050206', '#2a0a12', '#ff5a5a']} />
      <div className="story-wrap" style={{ textAlign: 'center' }}>
        <div className="title-font" style={{ fontSize: 46, color: '#ff8a8a' }}>
          Lost in the Collapse
        </div>
        <div className="story-page">
          <p>{reason}</p>
          <p className="dim">
            {camp?.title} ended in sector {run.sector}: {run.sectorName}. {run.stats.jumps} jumps, {run.stats.fights} fights, {run.stats.crewLost} crew lost.
          </p>
          <p className="dim" style={{ fontSize: 17 }}>
            Somewhere a Gate goes quiet, and nobody notices one more ship missing. The story is still there to be finished.
          </p>
        </div>
        <div className="row" style={{ justifyContent: 'center', gap: 10 }}>
          <button
            className="btn primary"
            onClick={() => {
              useGame.setState({ run: null });
              go('hangar');
            }}
          >
            Try again
          </button>
          <button
            className="btn"
            onClick={() => {
              useGame.setState({ run: null });
              go('title');
            }}
          >
            Title
          </button>
        </div>
      </div>
    </div>
  );
}
