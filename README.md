# Helixfall

**▶ Play: https://dragonkyro.github.io/FTL/**

A story-driven starship roguelike for the browser. Real-time-with-pause ship
combat in the tradition of FTL: Faster Than Light, but **every ship is the
protagonist of its own campaign**: choosing a ship chooses whose story you live.

> Ten thousand years after the Vyrnari vanished, the Helix Gates they left
> behind are failing one by one — and something is coming through.

## What's in it

- **13 ships, 13 campaigns.** Each has an 8-sector authored storyline with
  branching choices, crew who react (and quit, or die), mid-campaign set
  pieces, a campaign-specific final boss and 3–5 endings. The same events are
  seen from different sides: the shrine one ship defends is the shrine another
  is sent to burn.
- **A galaxy-wide mystery.** Seven fragments of the truth about the Gates are
  scattered across the campaigns. No single voyage tells you everything.
- **21 playable species** (+2 enemy-only), each with mechanical quirks:
  oxygen-draining metal-eaters, phase-walkers who ignore walls, fire-born
  embers, symbiotes that heal by feeding, pacifist healers, Vyrnari automata,
  telepaths, precogs, crystalline lockdown specialists and more.
- **74 weapons in 20 families**: pulse, heavy, ion, beam, missile, swarm, bomb,
  flak, kinetic (shield-piercing), chain (accelerating), charge (stored
  volleys), cryo, radiation, gravity, spore, harmonic (resonance), siphon
  (power drain), phase (shield-skipping), fire and lance.
- **23 ship systems**, including seven new ones: Echo Lens (foresight
  evasion), Hull Weave (self-repair), Ward Projector (damage-soaking ward),
  Grav Anchor (stop enemies fleeing), Siphon Core (steal reactor power),
  Fabricator (build ammo) and Armory (crew combat).
- **17 factions** with reputation, rivalries, stores and event pools, from the
  Consilium of Stars and Iron Concordat to the Quarantine Wardens and the
  Outerlight.
- **The Collapse**: a front of failing Gates sweeps across each sector map.
  Beacons it swallows go dark, and dark beacons are dangerous.
- 14 drones, 34 augments, 10 enemy hull classes dressed by faction, 13
  three-phase bosses, 20 sector types and 8 environmental hazards.
- All art is procedural Canvas (hulls grown from room layouts, animated crew),
  and all audio is synthesized WebAudio. There are no asset files.
- Cloud saves (Google sign-in) in a shared Firebase project, plus a Codex of
  species, factions, ships, arsenal, systems and truth fragments.

## How to play

| | |
|---|---|
| Star map | Click a linked beacon to jump (1 fuel). Story beacons glow in your campaign's colour. |
| Power | Left-click a system icon to add a bar, right-click to remove one. |
| Weapons | Click a weapon card (or `1`–`4`), then click an enemy room. Beams: press on a room and drag. |
| Crew | Click or drag-select crew; right-click a room to send them. |
| Doors | Click a door to hold it open/shut; **Vent** opens the airlocks too. |
| Time | `Space` pauses (orders still work), `F` fast-forward, `J` jump when FTL is charged. |

## Development

```bash
npm install          # then: npm run fix-lock (keep the lockfile on registry.npmjs.org)
npm run dev          # http://localhost:5173/FTL/
npm run test:run     # sim tests, every ship fights, content validation
npm run validate     # content linter (cross-references in every event/campaign)
npm run balance      # bot fights per ship at sectors 1/3/5/7
npm run build        # tsc + vite build → dist/
```

Dev URL shortcuts: `?dev=<shipId>` (start a voyage), `&fight=2` (straight into a
fight), `&boss=<bossId>`, `?unlock` (all ships), `?gallery=ships|bosses|enemies|crew`.

Pushing `main` deploys to GitHub Pages via [.github/workflows/deploy.yml](.github/workflows/deploy.yml)
(validate → test → build → Pages).

### Layout

```
src/game/        pure TypeScript game (no DOM): types, data, sim (combat), run (voyage)
  data/          species, systems, weapons, drones+augments, factions, sectors, ships, enemies+bosses, codex
  data/campaigns one file per campaign (auto-registered)
  data/events    random-event pools by faction (auto-registered)
  sim/           combat: build, power, damage, crew, combat step, AI, commands
  run/           voyage: state, map, events runtime, loot, stores, enemy/boss specs, voyage state machine
src/render/      procedural art: ship hulls, crew sprites, backdrops, icons, battle + map renderers
src/ui/          React screens (title, hangar, intro, map, events, store, ship, combat, endings, codex, settings)
src/store/       save document (meta, codex, unlocks, voyage), prefs
src/net/         Firebase cloud sync (lazy-loaded)
src/audio/       synthesized SFX and ambient score
docs/            STORY.md (story bible), CAMPAIGNS.md, STORY_FORMAT.md, lore/
scripts/         validate, balance, headless browser driver
```

## To-do

- [x] Rewrite from the Python/Arcade prototype to TypeScript + Vite + React + Canvas
- [x] Combat sim: power, shields, evasion, weapons (20 families), beams/lances, drones, crew, fires, breaches, oxygen, doors, boarding, hacking, mind control, cloaking, bosses
- [x] Voyage: sector maps, the Collapse front, event runtime, stores, upgrades, loadout, campaign beats and finales, endings
- [x] Content: 21 species, 74 weapons, 23 systems, 17 factions, 13 ships, 13 bosses, 20 sector types
- [x] Story: 13 ship campaigns (294 events, 62 endings) + 204 faction/generic pool events, truth fragments, codex — about 260,000 words
- [x] Procedural art and animation; synthesized audio
- [x] Local saves + cloud sync code; GitHub Pages workflow
- [x] Use the shared Firebase project's "FTL" web app (`appId` in `src/net/firebaseConfig.ts`)
- [ ] Deploy the updated `firestore.rules` (with the `helixfall` block) after syncing it to the other repos' copies
- [ ] Enable GitHub Pages (Source: GitHub Actions) on the repo
- [ ] Balance pass with real playtests (enemy scaling past sector 5; boss difficulty per campaign)
- [ ] Tutorial voyage / first-run hints
- [ ] Touch / small-screen controls
- [ ] More art polish: per-weapon turret models, hull damage decals, boss-specific silhouettes
- [ ] Music: per-campaign themes
- [ ] More pool events per sector type; more cross-campaign callbacks via meta flags
- [ ] Achievements and per-campaign ending gallery

## Originality

Helixfall takes genre inspiration from FTL: Faster Than Light (Subset Games)
and the FTL: Multiverse mod. It uses none of their names, ships, species,
text, art or audio. All setting, story, species and content are original.
