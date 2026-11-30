import { useEffect, useRef } from 'react';
import { BOSS_LIST, ENEMY_TEMPLATE_LIST, SHIP_LIST, SPECIES_LIST } from '@/game/data';
import { factionPaint } from '@/game/run/ships';
import { crewSprite, SPRITE, type Pose } from '@/render/crewArt';
import { shipArt } from '@/render/shipArt';

// Dev art gallery: ?gallery=ships | bosses | enemies | crew

export function Gallery({ kind }: { kind: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!;
    const w = window.innerWidth;
    const T = 16;
    const items: Array<{ label: string; draw: (g: CanvasRenderingContext2D, x: number, y: number) => [number, number] }> = [];
    const shipItem = (label: string, layout: Parameters<typeof shipArt>[0]['layout'], style: string, paint: Parameters<typeof shipArt>[0]['paint']) =>
      items.push({
        label,
        draw: (g, x, y) => {
          const a = shipArt({ key: `gal:${label}`, layout, roomSys: layout.rooms.map((r) => r.sys ?? null), style, paint }, T);
          g.drawImage(a.hull, x, y, a.w, a.h);
          g.drawImage(a.floor, x, y, a.w, a.h);
          return [a.w, a.h];
        },
      });
    if (kind === 'crew') {
      for (const s of SPECIES_LIST)
        items.push({
          label: s.name,
          draw: (g, x, y) => {
            (['idle', 'walk', 'work', 'fight'] as Pose[]).forEach((p, i) => {
              for (let f = 0; f < 2; f++) g.drawImage(crewSprite(s.id, p, f * 0.45, 1), x + (i * 2 + f) * 52, y, SPRITE * 1.15, SPRITE * 1.15);
            });
            return [420, 56];
          },
        });
    } else if (kind === 'bosses') for (const b of BOSS_LIST) shipItem(b.name, b.layout, b.style, b.paint);
    else if (kind === 'enemies') {
      const facs = ['concordat', 'verge', 'blackvein', 'choral', 'verdantis', 'lattice', 'mhirsa', 'wardens', 'outerlight', 'splice', 'andrachen', 'drift'] as const;
      ENEMY_TEMPLATE_LIST.forEach((t, i) => {
        const f = facs[i % facs.length];
        const style = { concordat: 'concordat', verge: 'verge', blackvein: 'pirate', choral: 'cathedral', verdantis: 'garden', lattice: 'lattice', mhirsa: 'mhirsa', wardens: 'warden', outerlight: 'outerlight', splice: 'patchwork', andrachen: 'andrachen', drift: 'ark' }[f];
        shipItem(`${t.name} (${f})`, t.layout, style, factionPaint(f));
      });
    } else for (const s of SHIP_LIST) shipItem(s.name, s.layout, s.style, s.paint);
    // measure & draw
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const pos: Array<[number, number]> = [];
    let x = 10;
    let y = 10;
    let rowH = 0;
    const sizes = items.map((it) => {
      const tmp = document.createElement('canvas').getContext('2d')!;
      return it.draw(tmp, 0, 0);
    });
    sizes.forEach(([iw, ih]) => {
      if (x + iw > w - 10) {
        x = 10;
        y += rowH + 26;
        rowH = 0;
      }
      pos.push([x, y]);
      x += iw + 14;
      rowH = Math.max(rowH, ih);
    });
    const h = y + rowH + 40;
    cv.width = w * dpr;
    cv.height = h * dpr;
    cv.style.width = `${w}px`;
    cv.style.height = `${h}px`;
    const g = cv.getContext('2d')!;
    g.scale(dpr, dpr);
    g.fillStyle = '#070b14';
    g.fillRect(0, 0, w, h);
    items.forEach((it, i) => {
      const [px, py] = pos[i];
      it.draw(g, px, py);
      g.fillStyle = '#cfd8ea';
      g.font = '600 12px sans-serif';
      g.fillText(it.label, px + 4, py + sizes[i][1] + 14);
    });
  }, [kind]);
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'auto' }}>
      <canvas ref={ref} />
    </div>
  );
}
