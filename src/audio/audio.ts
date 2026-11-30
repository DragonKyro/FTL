// Synthesised audio: every sound effect and the ambient score are generated
// with WebAudio at runtime. No audio files.

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let sfxBus: GainNode | null = null;
let musicBus: GainNode | null = null;
let noiseBuf: AudioBuffer | null = null;
const vol = { master: 0.8, sfx: 0.8, music: 0.5 };

export function setVolumes(v: Partial<typeof vol>): void {
  Object.assign(vol, v);
  if (master) master.gain.value = vol.master;
  if (sfxBus) sfxBus.gain.value = vol.sfx;
  if (musicBus) musicBus.gain.value = vol.music * 0.5;
}

/** Call from a user gesture. */
export function unlockAudio(): void {
  if (!ctx) {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = vol.master;
    master.connect(ctx.destination);
    sfxBus = ctx.createGain();
    sfxBus.gain.value = vol.sfx;
    sfxBus.connect(master);
    musicBus = ctx.createGain();
    musicBus.gain.value = vol.music * 0.5;
    musicBus.connect(master);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 1.5, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === 'suspended') void ctx.resume();
}

function env(g: GainNode, t: number, a: number, peak: number, d: number): void {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
}

function tone(type: OscillatorType, f0: number, f1: number, dur: number, peak: number, delay = 0, bus = sfxBus): void {
  if (!ctx || !bus) return;
  const t = ctx.currentTime + delay;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f0, t);
  o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  env(g, t, 0.005, peak, dur);
  o.connect(g).connect(bus);
  o.start(t);
  o.stop(t + dur + 0.05);
}

function noise(dur: number, peak: number, filter: BiquadFilterType, f0: number, f1: number, delay = 0, q = 1): void {
  if (!ctx || !sfxBus || !noiseBuf) return;
  const t = ctx.currentTime + delay;
  const src = ctx.createBufferSource();
  src.buffer = noiseBuf;
  const f = ctx.createBiquadFilter();
  f.type = filter;
  f.Q.value = q;
  f.frequency.setValueAtTime(f0, t);
  f.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  const g = ctx.createGain();
  env(g, t, 0.004, peak, dur);
  src.connect(f).connect(g).connect(sfxBus);
  src.start(t, Math.random());
  src.stop(t + dur + 0.05);
}

const last = new Map<string, number>();

export function sfx(id: string): void {
  if (!ctx) return;
  const now = ctx.currentTime;
  const gap = id === 'punch' ? 0.12 : id.startsWith('fire') ? 0.03 : 0.06;
  if ((last.get(id) ?? 0) + gap > now) return;
  last.set(id, now);
  switch (id) {
    case 'fire_projectile':
      tone('sawtooth', 1400, 180, 0.14, 0.12);
      tone('square', 700, 120, 0.1, 0.05);
      break;
    case 'fire_missile':
      noise(0.5, 0.18, 'bandpass', 900, 200, 0, 2);
      tone('sawtooth', 120, 60, 0.4, 0.1);
      break;
    case 'fire_beam':
      tone('sawtooth', 220, 230, 1.0, 0.07);
      tone('sine', 880, 900, 1.0, 0.05);
      break;
    case 'fire_lance':
    case 'spinal':
      tone('sawtooth', 90, 40, 0.9, 0.2);
      noise(0.8, 0.15, 'lowpass', 2000, 100);
      break;
    case 'fire_flak':
      for (let i = 0; i < 3; i++) noise(0.08, 0.12, 'highpass', 3000, 1500, i * 0.03);
      break;
    case 'fire_bomb':
      tone('sine', 300, 1200, 0.35, 0.08);
      break;
    case 'hit':
      noise(0.35, 0.3, 'lowpass', 1800, 120);
      tone('sine', 120, 40, 0.3, 0.25);
      break;
    case 'bigHit':
      noise(0.7, 0.45, 'lowpass', 2400, 80);
      tone('sine', 90, 30, 0.6, 0.4);
      break;
    case 'shield':
      tone('sine', 620, 480, 0.25, 0.12);
      tone('triangle', 1240, 900, 0.18, 0.06);
      break;
    case 'miss':
      tone('sine', 900, 500, 0.12, 0.05);
      break;
    case 'explode':
      noise(1.6, 0.6, 'lowpass', 1200, 40);
      tone('sine', 70, 25, 1.4, 0.5);
      break;
    case 'punch':
      noise(0.06, 0.12, 'bandpass', 600, 300, 0, 3);
      break;
    case 'door':
      tone('square', 180, 120, 0.08, 0.04);
      break;
    case 'doorBreak':
      noise(0.3, 0.25, 'bandpass', 500, 150, 0, 2);
      break;
    case 'teleport':
      tone('sine', 300, 1600, 0.5, 0.09);
      tone('sine', 450, 2400, 0.5, 0.05, 0.05);
      break;
    case 'cloak':
      tone('sine', 900, 120, 0.7, 0.08);
      break;
    case 'battery':
    case 'echo':
      tone('triangle', 440, 880, 0.3, 0.08);
      tone('triangle', 660, 1320, 0.3, 0.05, 0.08);
      break;
    case 'hack':
    case 'spike':
      for (let i = 0; i < 4; i++) tone('square', 1200 + i * 300, 800, 0.05, 0.04, i * 0.05);
      break;
    case 'mind':
      tone('sine', 200, 600, 0.6, 0.08);
      tone('sine', 203, 590, 0.6, 0.08);
      break;
    case 'siphon':
      tone('sawtooth', 1500, 200, 0.5, 0.06);
      break;
    case 'droneLaunch':
      tone('triangle', 300, 900, 0.25, 0.06);
      break;
    case 'droneShot':
      tone('square', 1800, 400, 0.06, 0.03);
      break;
    case 'intercept':
      noise(0.12, 0.15, 'highpass', 4000, 2000);
      break;
    case 'repaired':
      tone('triangle', 660, 660, 0.08, 0.05);
      tone('triangle', 990, 990, 0.1, 0.05, 0.08);
      break;
    case 'sabotage':
      noise(0.15, 0.1, 'bandpass', 1500, 800, 0, 4);
      break;
    case 'phase':
      tone('sine', 1200, 300, 0.8, 0.1);
      tone('sine', 1800, 450, 0.8, 0.06);
      break;
    case 'flare':
      noise(1.2, 0.2, 'bandpass', 400, 2400, 0, 0.7);
      break;
    case 'jump':
      tone('sawtooth', 80, 1600, 1.2, 0.12);
      noise(1.2, 0.12, 'bandpass', 200, 4000, 0, 1);
      break;
    case 'click':
      tone('triangle', 1400, 1100, 0.04, 0.035);
      break;
    case 'select':
      tone('sine', 880, 1320, 0.07, 0.04);
      break;
    case 'deny':
      tone('square', 220, 160, 0.14, 0.05);
      break;
    case 'buy':
      tone('triangle', 880, 880, 0.06, 0.05);
      tone('triangle', 1320, 1320, 0.1, 0.05, 0.06);
      break;
    case 'warn':
      tone('square', 520, 520, 0.12, 0.05);
      tone('square', 520, 520, 0.12, 0.05, 0.2);
      break;
    case 'victory':
      [523, 659, 784, 1046].forEach((f, i) => tone('triangle', f, f, 0.4, 0.07, i * 0.12));
      break;
    case 'death':
      tone('sine', 300, 80, 0.6, 0.08);
      break;
    default:
      break;
  }
}

// ── ambient score ──
// A slow pad on a pentatonic-ish scale chosen per mood, with a soft pulse in combat.

let musicTimer: ReturnType<typeof setInterval> | null = null;
let mood: 'menu' | 'map' | 'combat' | 'boss' | 'event' = 'menu';
let root = 110;

const SCALES: Record<string, number[]> = {
  menu: [0, 3, 7, 10, 14, 17],
  map: [0, 2, 7, 9, 12, 14],
  event: [0, 3, 5, 10, 12, 15],
  combat: [0, 3, 5, 7, 10, 12],
  boss: [0, 1, 5, 6, 10, 12],
};

export function setMood(m: typeof mood, rootHz?: number): void {
  mood = m;
  if (rootHz) root = rootHz;
  if (!musicTimer && ctx) {
    musicTimer = setInterval(tick, 2400);
    tick();
  }
}

let step = 0;
function tick(): void {
  if (!ctx || !musicBus) return;
  const sc = SCALES[mood];
  const t = ctx.currentTime;
  const chord = [0, 2, 4].map((k) => sc[(step + k) % sc.length]);
  for (const semi of chord) {
    const f = root * Math.pow(2, semi / 12);
    for (const det of [-3, 3]) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = mood === 'combat' || mood === 'boss' ? 1400 : 900;
      o.type = 'sawtooth';
      o.frequency.value = f;
      o.detune.value = det;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.03, t + 1.2);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 4.6);
      o.connect(lp).connect(g).connect(musicBus);
      o.start(t);
      o.stop(t + 4.8);
    }
  }
  if (mood === 'combat' || mood === 'boss') {
    for (let i = 0; i < 4; i++) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = 'sine';
      o.frequency.value = root / 2;
      const tt = t + i * 0.6;
      g.gain.setValueAtTime(0.0001, tt);
      g.gain.exponentialRampToValueAtTime(mood === 'boss' ? 0.16 : 0.1, tt + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, tt + 0.4);
      o.connect(g).connect(musicBus);
      o.start(tt);
      o.stop(tt + 0.5);
    }
  }
  // a sparse high note
  if (step % 2 === 0) {
    const f = root * 4 * Math.pow(2, sc[(step * 3) % sc.length] / 12);
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'triangle';
    o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t + 0.6);
    g.gain.exponentialRampToValueAtTime(0.018, t + 0.7);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 2.8);
    o.connect(g).connect(musicBus);
    o.start(t + 0.6);
    o.stop(t + 3);
  }
  step++;
}
