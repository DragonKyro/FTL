import { useEffect, useRef } from 'react';
import { sfx } from '@/audio/audio';
import { SHIPS } from '@/game/data';
import { signIn, useCloud } from '@/net/cloud';
import { backdrop, drawBackdrop, drawGate } from '@/render/background';
import { blitGlow } from '@/render/kit';
import { useSave } from '@/store/saveStore';
import { continueGame, go } from '../game';

export function Title() {
  const ref = useRef<HTMLCanvasElement>(null);
  const doc = useSave((s) => s.doc);
  const cloud = useCloud();
  useEffect(() => {
    const cv = ref.current!;
    const g = cv.getContext('2d')!;
    let raf = 0;
    const draw = (ms: number) => {
      const t = ms / 1000;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      if (cv.width !== Math.round(w * dpr)) {
        cv.width = Math.round(w * dpr);
        cv.height = Math.round(h * dpr);
        cv.style.width = `${w}px`;
        cv.style.height = `${h}px`;
      }
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawBackdrop(g, backdrop('title', ['#04050b', '#2a1a4a', '#5fe3d0'], w, h), w, h, t, 5);
      const gx = w * 0.7;
      const gy = h * 0.46;
      const r = Math.min(w, h) * 0.3;
      // light bleeding through the failing gate
      blitGlow(g, '#c58cff', gx, gy, r * 2.2, 0.25 + Math.sin(t * 0.25) * 0.03);
      drawGate(g, gx, gy, r, '#5fe3d0', t, 0.3);
      for (let i = 0; i < 18; i++) {
        const a = t * 0.05 + i * 0.35;
        const p = (t * 0.08 + i * 0.13) % 1;
        const d = r * (0.2 + p * 1.3);
        // fade in and out over each mote's life so none pops when it loops
        blitGlow(g, i % 3 ? '#e8f4ff' : '#c58cff', gx + Math.cos(a) * d, gy + Math.sin(a) * d * 0.5, 6 + (i % 4) * 3, 0.5 * Math.sin(p * Math.PI));
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);
  const run = doc.run;
  return (
    <div className="fill title-screen">
      <canvas ref={ref} className="stage" />
      <div className="logo">
        <h1>HELIXFALL</h1>
        <div className="sub">The Gates are failing</div>
        <div className="tagline">Ten thousand years after the Vyrnari vanished, their Helix Gates are dying one by one — and something is coming through. Choose a ship. Choose whose story this is.</div>
      </div>
      <div className="menu">
        {run && (
          <button
            className="btn primary"
            onClick={() => {
              sfx('click');
              continueGame();
            }}
          >
            Continue — {SHIPS[run.shipId]?.name}, sector {run.sector}
          </button>
        )}
        <button
          className={`btn ${run ? '' : 'primary'}`}
          onClick={() => {
            sfx('click');
            go('hangar');
          }}
        >
          {run ? 'New voyage' : 'Begin a voyage'}
        </button>
        <button className="btn" onClick={() => go('codex')}>
          Codex
        </button>
        <button className="btn" onClick={() => go('settings')}>
          Settings
        </button>
      </div>
      <div className="corner">
        <span>
          {doc.stats.voyages} voyages · {doc.wins.length}/13 campaigns complete
        </span>
        {cloud.user ? <span className="chip good">Cloud: {cloud.status}</span> : <button className="btn small ghost" onClick={() => void signIn()}>Sign in to sync</button>}
      </div>
    </div>
  );
}
