import { useEffect, useRef, useState } from 'react';
import { sfx } from '@/audio/audio';
import { CAMPAIGNS, FACTIONS, SECTOR_TYPES } from '@/game/data';
import { backdrop, drawBackdrop } from '@/render/background';
import { route, useGame } from '../game';
import { Prose } from '../shared/bits';

export function Intro() {
  const run = useGame((s) => s.run)!;
  const camp = CAMPAIGNS[run.campaignId];
  const pages = camp?.intro ?? ['Your voyage begins.'];
  const [i, setI] = useState(0);
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!;
    const g = cv.getContext('2d')!;
    let raf = 0;
    const pal = SECTOR_TYPES[run.sectorType]?.palette ?? ['#05070d', '#1a2140', '#8fb8ff'];
    const draw = (ms: number) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      cv.width = w;
      cv.height = h;
      drawBackdrop(g, backdrop(`intro:${run.sectorType}`, pal, w, h, { planet: true }), w, h, ms / 1000, 10);
      g.fillStyle = 'rgba(0,0,0,0.45)';
      g.fillRect(0, 0, w, h);
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [run.sectorType]);
  const next = () => {
    sfx('click');
    if (i + 1 < pages.length) setI(i + 1);
    else route();
  };
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') next();
      if (e.key === 'Escape') route();
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  });
  const fac = camp ? FACTIONS[camp.faction] : null;
  return (
    <div className="fill" onClick={next}>
      <canvas ref={ref} className="stage" />
      <div className="story-wrap">
        <div className="title-font" style={{ fontSize: 14, color: fac?.color, textAlign: 'center' }}>
          {camp?.title} · {i + 1}/{pages.length}
        </div>
        <div className="story-page" key={i}>
          <Prose text={pages[i]} />
        </div>
        <div className="row" style={{ justifyContent: 'center', gap: 12 }}>
          <button className="btn primary" onClick={(e) => (e.stopPropagation(), next())}>
            {i + 1 < pages.length ? 'Continue' : 'Take the helm'}
          </button>
          <button className="btn ghost" onClick={(e) => (e.stopPropagation(), route())}>
            Skip
          </button>
        </div>
      </div>
    </div>
  );
}
