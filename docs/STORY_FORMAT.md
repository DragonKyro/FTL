# Writing story content — format and engine rules

Story content is TypeScript data typed against [src/game/types.ts](../src/game/types.ts)
(`EventDef`, `ChoiceDef`, `Outcome`, `Effects`, `Cond`, `CampaignDef`). Files are
auto-registered — no index to edit:

- `src/game/data/campaigns/<campaign_id>.ts` — `export default` one `CampaignDef`.
- `src/game/data/events/<name>.ts` — `export default` an `EventDef[]` (random pool).

Check your work with `npx tsc --noEmit -p .` and `npm run validate` (must report
**0 errors**; fix warnings about flags you check but never set).

## IDs you may reference

Look them up in the data files — the validator rejects anything else.

| Kind | File |
|---|---|
| species | [src/game/data/species.ts](../src/game/data/species.ts) |
| factions | [src/game/data/factions.ts](../src/game/data/factions.ts) |
| weapons | [src/game/data/weapons.ts](../src/game/data/weapons.ts) |
| drones, augments | [src/game/data/drones.ts](../src/game/data/drones.ts) |
| systems | [src/game/data/systems.ts](../src/game/data/systems.ts) |
| sector types, hazards | [src/game/data/sectors.ts](../src/game/data/sectors.ts) |
| ships | [src/game/data/ships.ts](../src/game/data/ships.ts) |
| enemy templates, bosses | [src/game/data/enemies.ts](../src/game/data/enemies.ts) |

## How the engine runs your content

**Voyage.** 8 sectors. Each sector is a map of ~20 beacons from left (start) to
right (exit). Each jump costs 1 fuel. The **Collapse front** (failing Gates)
creeps across from the left; beacons it swallows go dark (`pool.kind: 'dark'`
events, dangerous). The exit beacon jumps you to the next sector.

**Campaign beats.** Each `SectorPlan.beats` entry becomes a *story beacon*,
marked on the map with the event's `title`. `place` decides where:
`'near'` (1–2 jumps from start), `'mid'`, `'far'` (1–2 jumps before the exit),
`'exit'` (the exit beacon itself — fires on arrival, so it is **guaranteed**).
The player can skip non-exit beats, so important flags should be set by
`'exit'` or `'near'` beats, or have a sensible default. `req` decides whether a
beat is placed at all (checked when the sector is generated) — use it for
branches ("if you recruited the Whisperborn, this beat appears").

**Sector 8** ends at its exit beacon with the finale: `finale.preEvent` (if
any) fires, then the first `finale.bosses` entry whose `req` holds is fought.
A preEvent choice with `then: { end: '<ending id>' }` ends the voyage without
the fight (narrative endings). After the boss dies, the first `endings` entry
whose `req` holds is shown — keep a fallback ending with no `req` last.
**Do not put `'exit'` beats in sector 8.**

**Sector choice.** `SectorPlan.types` with several entries lets the player
choose which region to jump into (all must make narrative sense). Its `name`
overrides the region's display name.

**Events.** `text` (paragraphs separated by blank lines; `*italic*` works) and
`choices`. A choice's `req` hides it unless met (`show: true` shows it
disabled with the requirement). Requirements on species/system/weapon/augment/
drone make it a highlighted "blue option" automatically. `then` is a fixed
outcome; `random` picks a weighted outcome (`weight`, default 1).

**Outcomes.** `text` + `effects` happen first. Then, in order: `fight`
(combat — after it, `win` / `surrender` / `fled` outcomes apply), or `next`
(another event by id or inline), or inline `choices`, or `store`, or `end`.
Without `win`, a won fight gives standard salvage. `win` *adds* to salvage.
Enemies with `surrender: true` offer terms at low hull; accepting applies
`surrender` (default: mid loot). `flee: true` enemies try to jump away.

**Effects** (all optional, applied together): resources (`scrap`, `fuel`,
`missiles`, `droneParts`, `hull` ±), `crew` (species / `'random'` / `{species,
name}`), `loseCrew` (`'random'` or a species — picks one of that species if
aboard), `loseCrewNamed` (a named character leaves), `loseAugment`,
`hurtCrew` (HP to everyone, non-lethal), items (`weapon`, `drone`,
`augment`, `'random'` allowed), `system` (install free), `upgrade` (+1 level),
`reactor`, `damageSystem`, `rep` (±, clamped −10..10), `flag` / `unflag`,
`meta` (cross-voyage flag), `counter` (add), `loot` (`'low'|'mid'|'high'`
scaled reward), `reveal` (`'map'|'stores'`), `codex` (unlock a codex entry,
e.g. `'truth.3'`), `log` (a line for the voyage log), `mods` (permanent run
modifiers — campaign boons).

**Conditions** (`Cond`, all fields ANDed; `any: [...]`, `not: {...}`):
`flag`, `notFlag`, `meta`, `notMeta`, `species`, `noSpecies`, `system` +
`systemLevel`, `weaponFamily`, `weapon`, `droneKind`, `augment`, `repMin`,
`repMax`, `scrap`, `fuel`, `missiles`, `droneParts`, `crew` (min count),
`hullBelow`, `counter` / `counterMax`, `sectorMin` / `sectorMax`, `ship`,
`sectorType` (current region), `crewNamed` (a named character is aboard).

**Reputation.** −10..10 per faction. ≤ −5: their ships attack on sight and
their stores refuse you. ≥ 5: discounts, and friendly options appear in
their pool events (gate them with `repMin`). Typical changes: ±1 small,
±2 notable, ±3–4 major.

**Engine-set flags** (you may check these): `run.fled` (the player fled any
fight), `run.crew_died` (any crew member died), `run.surrendered` (the player
accepted any surrender). Engine meta flags: `won.any`, `won.<campaign_id>`,
`reached.s3/s5/s7`.

**Tokens** in any text: `{ship}` ship name, `{crew}` a random crew member's
name (stable within one event), `{sp:<species>}` the name of a crew member of
that species (use only inside choices/outcomes whose `req` guarantees one, or
it falls back to "your <Species>").

**Naming.** Event ids: `<campaign_id>.<slug>` for campaigns,
`<file>.<slug>` for pools. Flags: `<campaign_id>.<name>` (campaign) or
`<file>.<name>` (pools). Codex: `truth.1`–`truth.7` (see [STORY.md](STORY.md)).

## Campaign skeleton

```ts
import type { CampaignDef } from '../../types';

const campaign: CampaignDef = {
  id: 'seven_tones',
  ship: 'antiphon',
  title: 'The Seven Tones',
  tagline: 'Sing the Gates back to life — if you can bear the price.',
  faction: 'choral',
  difficulty: 2,
  themes: 'Faith and its costs; the Choral Order against the Unmade.',
  intro: ['Page one of the prologue…', 'Page two…'],
  rules: { hunters: 'unmade', startRep: { choral: 3, unmade: -6 } },
  sectors: [
    { name: 'The Choral Reach', types: ['choral_reach'], beats: [{ event: 'seven_tones.commission', place: 'near' }, { event: 'seven_tones.vesperine', place: 'exit' }] },
    // … 8 entries total
  ],
  finale: { preEvent: 'seven_tones.seventh', bosses: [{ boss: 'warden_prime', intro: 'The Warden wakes.' }] },
  events: [
    {
      id: 'seven_tones.commission',
      title: 'The Commission',
      speaker: { name: 'First-Speaker Anselm Vauré', species: 'sapien', faction: 'choral' },
      text: `The First-Speaker's image flickers…`,
      choices: [
        { text: 'Accept the commission.', then: { text: '…', effects: { rep: { choral: 1 }, flag: 'seven_tones.accepted' } } },
        {
          text: '(Choir) Ask Cantor Ilse what she hears beneath his words.',
          req: { species: 'choir' },
          then: { text: '{sp:choir} goes very still…', effects: { codex: 'truth.4' } },
        },
        {
          text: 'Refuse the honour.',
          random: [
            { weight: 2, text: 'He nods, unsurprised…' },
            { weight: 1, text: 'An Unmade ship drops out of FTL…', fight: { faction: 'unmade', template: 'bomber', strength: 0, surrender: true } },
          ],
        },
      ],
    },
  ],
  endings: [
    { id: 'chorus', title: 'A Chorus of Volunteers', req: { flag: 'seven_tones.chorus' }, tone: 'triumph', text: ['…'] },
    { id: 'return', title: "Pilgrim's Return", tone: 'bittersweet', text: ['…'] },
  ],
};
export default campaign;
```

## Pool event skeleton

```ts
import type { EventDef } from '../../types';

const events: EventDef[] = [
  {
    id: 'concordat.checkpoint',
    title: 'Concordat Checkpoint',
    text: `A Concordat picket hails…`,
    pool: { factions: ['concordat'], weight: 3, hostile: false },
    choices: [ /* … */ ],
  },
];
export default events;
```

Pool selection: when a beacon is generated, the engine picks its faction from
the sector's weights, rolls hostile vs. peaceful from the sector's danger, then
picks a matching event: `pool.factions` includes the faction (or is absent =
any faction), `pool.sectors` includes the sector type (or is absent),
`minSector`/`maxSector` bound depth, `req` holds, `once` events unused.
`pool.kind` is `'event'` by default; `'distress'` events appear on distress
beacons, `'dark'` on beacons swallowed by the Collapse, `'hazard'` at hazard
beacons (set `hazard` on the event).

Fights in pool events should usually omit `faction` (the engine uses the
beacon's faction) unless the story requires a specific one.
