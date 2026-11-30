import { FACTIONS } from '@/game/data';
import type { FactionId } from '@/game/types';

/** Paragraphs with *italic* support. */
export function Prose({ text }: { text: string }) {
  return (
    <>
      {text
        .split(/\n\s*\n/)
        .filter((p) => p.trim())
        .map((p, i) => (
          <p key={i}>
            {p.split(/(\*[^*]+\*)/g).map((s, j) => (s.startsWith('*') && s.endsWith('*') && s.length > 2 ? <em key={j}>{s.slice(1, -1)}</em> : <span key={j}>{s}</span>))}
          </p>
        ))}
    </>
  );
}

export function FactionTag({ id }: { id: FactionId }) {
  const f = FACTIONS[id];
  if (!f) return null;
  return (
    <span className="chip" style={{ borderColor: f.color, color: f.color }}>
      {f.short}
    </span>
  );
}

export function Stars({ n }: { n: number }) {
  return <span className="stars">{'★'.repeat(n) + '☆'.repeat(5 - n)}</span>;
}

export function changeClass(s: string): string {
  if (/^\+|joins|repaired|Weapon:|Drone:|Augment:|installed|upgraded|▲|Codex/.test(s)) return 'chip good';
  if (/^-|damage|left the ship|killed|▼|injured/.test(s)) return 'chip bad';
  return 'chip info';
}
