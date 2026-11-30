import { useEffect, useRef } from 'react';
import { SHIPS } from '@/game/data';
import type { SpeciesId, SystemId } from '@/game/types';
import { backdrop, drawBackdrop } from '@/render/background';
import { crewSprite, SPRITE } from '@/render/crewArt';
import { blitGlow } from '@/render/kit';
import { shipArt } from '@/render/shipArt';

/** Animated hangar view of a player ship with its crew at their posts. */
export function ShipPreview({ shipId, roomSys, crew, palette }: { shipId: string; roomSys?: Array<SystemId | null>; crew?: SpeciesId[]; palette?: [string, string, string] }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const key = `${shipId}|${(roomSys ?? []).join(',')}|${(crew ?? []).join(',')}`;
  useEffect(() => {
    const cv = ref.current!;
    const g = cv.getContext('2d')!;
    let raf = 0;
    const ship = SHIPS[shipId];
    const rs = roomSys ?? ship.layout.rooms.map((r) => r.sys ?? null);
    const draw = (ms: number) => {
      const t = ms / 1000;
      const w = cv.clientWidth || 600;
      const h = cv.clientHeight || 400;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
        cv.width = Math.round(w * dpr);
        cv.height = Math.round(h * dpr);
      }
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawBackdrop(g, backdrop(`hangar:${shipId}`, palette ?? ['#04060c', '#16223e', ship.paint.glow], w, h, { planet: true }), w, h, t, 8);
      const tilesW = ship.layout.rooms.reduce((a, r) => Math.max(a, r.x + r.w), 0) + 8;
      const tilesH = ship.layout.rooms.reduce((a, r) => Math.max(a, r.y + r.h), 0) + 5;
      const T = Math.max(18, Math.min(42, Math.floor(Math.min((w * 0.92) / tilesW, (h * 0.8) / tilesH))));
      const art = shipArt({ key: `hangar:${shipId}`, layout: ship.layout, roomSys: rs, style: ship.style, paint: ship.paint }, T);
      const x = (w - art.w) / 2;
      const y = (h - art.h) / 2 + Math.sin(t * 0.8) * 4;
      for (const e of art.engines) blitGlow(g, ship.paint.glow, x + e.x - T * 0.6, y + e.y, e.r * (1.4 + Math.sin(t * 25 + e.y) * 0.15), 0.6);
      g.drawImage(art.hull, x, y, art.w, art.h);
      g.drawImage(art.floor, x, y, art.w, art.h);
      const names = crew ?? ship.crew.map((c) => c.species);
      const posts = ship.layout.rooms.filter((r) => r.sys);
      names.forEach((sp, i) => {
        const r = posts[i % Math.max(1, posts.length)] ?? ship.layout.rooms[0];
        const cx = x + art.ox + (r.x + (r.w > 1 ? r.w - 1 : 0) + 0.5) * T;
        const cy = y + art.oy + (r.y + 0.5) * T;
        const spr = crewSprite(sp, 'idle', t + i, 1);
        const s = SPRITE * (T / 34);
        g.drawImage(spr, cx - s / 2, cy + T * 0.36 - s * 0.78, s, s);
      });
      for (const l of art.lights) if (Math.sin(t * 3 + l.p * 3) > 0.6) blitGlow(g, l.c, x + l.x, y + l.y, 7, 0.9);
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return <canvas ref={ref} className="stage" style={{ width: '100%', height: '100%' }} />;
}
