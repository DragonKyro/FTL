# CLAUDE.md

This is the briefing for Claude sessions in this repo. Read it before changing anything, and keep it current: when you add or remove a module, update the "Where things live" table here and the layout in [README.md](README.md). Tick items off the README to-do list as they land.

## What this is

**Helixfall** is a story-driven starship roguelike for the browser. It plays like an FTL-style real-time-with-pause ship sim, but **every player ship has its own campaign**: picking a ship picks the story.

- 13 ships and 13 campaigns, each with 8 sectors, story beats, a finale boss and several endings. Plus about 200 random pool events by faction.
- Hosted on GitHub Pages at `https://dragonkyro.github.io/FTL/`, with cloud saves in the **shared** Firebase project (Firestore plus Google sign-in).

**History.** This repo began as a Python/Arcade prototype. It was rewritten in TypeScript in Nov 2026. The last Python version is commit `938c24a` (`git show 938c24a:<path>`). The repo is still named `FTL`; the game is *Helixfall*.

## Originality rule

FTL and FTL: Multiverse are **genre references only**. Never use their names, ships, species, factions, text, art or audio: no "Kestrel", "Federation", "Rebels", "Engi", "Zoltan", "Mantis", "Slug", "Rock", "Lanius", "Crystal", etc. Use this game's canon in [docs/STORY.md](docs/STORY.md) and [docs/lore/](docs/lore/). Mechanical archetypes are fine; invent the names and flavour. Where docs/lore disagrees with STORY.md, **STORY.md wins**.

## Tech stack (locked)

- TypeScript, Vite 6 and React 19 for menus and the HUD. Zustand for stores. Vitest for tests. Path alias `@/` → `src/`.
- Hand-rolled **Canvas 2D** renderers. There are **no image or audio files**: all art is procedural, and all SFX and music are WebAudio synthesis.
- Firebase (Auth with Google, plus Firestore Lite) is lazy-loaded. The main bundle carries only the config strings.

## Architecture: the one rule

**`src/game/` is pure TypeScript.** It has no DOM, canvas, React, network, `Math.random` or `Date.now`.

- **Combat.** `createCombat(playerSpec, enemySpec, opts)` (`sim/build.ts`) builds a `Combat` (`sim/state.ts`). `beginBattle(c)` powers both ships. `step(c)` (`sim/combat.ts`) advances it by a fixed 1/60 s. The functions in `sim/commands.ts` are the **only** way the player changes a battle. `c.events` carries sfx, crew deaths, phases, warnings and the end result; `c.fx` carries visual effects.
- **Voyage.** `RunState` (`run/state.ts`) is serialisable and is saved between beacons. The state machine in `run/voyage.ts` covers `newRun`, `jump`, `choose`, `fightSetup`/`finishCombat`, `nextSector` and endings. `run.pending` records what is happening at the current beacon.
- **Determinism.** Seeded RNG (`rng.ts`); a voyage stores `rngState`. Same seed plus same inputs gives the same result. The tests and the balance bot rely on this.

Check the firewall:

```bash
grep -rnE "from .react|document\.|window\.\w|Math\.random|Date\.now|firebase" src/game
# nothing should match
```

## Where things live

| Concern | Location |
| --- | --- |
| Content types (species, systems, weapons, ships, bosses, events, campaigns, `Cond`, `Effects`) | [src/game/types.ts](src/game/types.ts) |
| Species (21 + 2 enemy-only), crew name pools | [src/game/data/species.ts](src/game/data/species.ts) |
| Systems / rooms (23) | [src/game/data/systems.ts](src/game/data/systems.ts) |
| Weapons (74, 20 families) | [src/game/data/weapons.ts](src/game/data/weapons.ts) |
| Drones (14) and augments (34) | [src/game/data/drones.ts](src/game/data/drones.ts) |
| Factions (17), sector types (20), hazards (8) | [src/game/data/factions.ts](src/game/data/factions.ts), [src/game/data/sectors.ts](src/game/data/sectors.ts) |
| Player ships (13, ASCII layouts) | [src/game/data/ships.ts](src/game/data/ships.ts) |
| Enemy templates (10) and bosses (13, three phases each) | [src/game/data/enemies.ts](src/game/data/enemies.ts) |
| Truth fragments (codex) | [src/game/data/codex.ts](src/game/data/codex.ts) |
| Campaigns (auto-registered, one per ship) | `src/game/data/campaigns/*.ts` |
| Pool events (auto-registered, by faction) | `src/game/data/events/*.ts` |
| Registry (`CAMPAIGNS`, `EVENTS`, `POOL_EVENTS`, …) | [src/game/data/index.ts](src/game/data/index.ts) |
| ASCII layout parser | [src/game/layout.ts](src/game/layout.ts) |
| Doors, airlocks, tile ownership | [src/game/sim/layoutGeom.ts](src/game/sim/layoutGeom.ts) |
| Power, manning, skills, evasion | [src/game/sim/power.ts](src/game/sim/power.ts) |
| Hit pipeline (evasion, ward, shields, payload effects) | [src/game/sim/damage.ts](src/game/sim/damage.ts) |
| Crew (movement, tasks, melee, environment, species traits) | [src/game/sim/crew.ts](src/game/sim/crew.ts) |
| Combat step (systems, weapons, projectiles, beams, drones, hazards, bosses, end) | [src/game/sim/combat.ts](src/game/sim/combat.ts) |
| Enemy AI | [src/game/sim/ai.ts](src/game/sim/ai.ts) |
| Player/AI commands, `beginBattle` | [src/game/sim/commands.ts](src/game/sim/commands.ts) |
| Event runtime (conditions, effects, tokens, choice views) | [src/game/run/events.ts](src/game/run/events.ts) |
| Sector map generation and the Collapse front | [src/game/run/map.ts](src/game/run/map.ts) |
| Enemy/boss/player ShipSpecs (faction dressing, mirror boss) | [src/game/run/ships.ts](src/game/run/ships.ts) |
| Stores, upgrades, equipment | [src/game/run/store.ts](src/game/run/store.ts) |
| Loot and salvage | [src/game/run/loot.ts](src/game/run/loot.ts) |
| Voyage state machine | [src/game/run/voyage.ts](src/game/run/voyage.ts) |
| Content linter, bot, tests | [src/game/validate.ts](src/game/validate.ts), [src/game/bot.ts](src/game/bot.ts), [src/game/sim.test.ts](src/game/sim.test.ts) |
| Art kit, icons, backdrops | [src/render/kit.ts](src/render/kit.ts), [src/render/icons.ts](src/render/icons.ts), [src/render/background.ts](src/render/background.ts) |
| Hull painter (20 styles) | [src/render/shipArt.ts](src/render/shipArt.ts) |
| Crew sprites and portraits | [src/render/crewArt.ts](src/render/crewArt.ts) |
| Battle renderer and hit-testing | [src/render/combatView.ts](src/render/combatView.ts) |
| Star map renderer | [src/render/mapView.ts](src/render/mapView.ts) |
| UI controller (screens, voyage wrappers, saving) | [src/ui/game.ts](src/ui/game.ts) |
| Screens | [src/ui/screens/](src/ui/screens/) |
| Save document (meta, codex, wins, history, voyage, settings) | [src/store/saveStore.ts](src/store/saveStore.ts) |
| Device prefs | [src/store/prefs.ts](src/store/prefs.ts) |
| Cloud sync | [src/net/cloud.ts](src/net/cloud.ts), [src/net/firebaseConfig.ts](src/net/firebaseConfig.ts) |
| Audio | [src/audio/audio.ts](src/audio/audio.ts) |
| Story bible, campaign outlines, authoring format, lore | [docs/STORY.md](docs/STORY.md), [docs/CAMPAIGNS.md](docs/CAMPAIGNS.md), [docs/STORY_FORMAT.md](docs/STORY_FORMAT.md), [docs/lore/](docs/lore/) |

## Per-frame flow (battle)

`Battle` in [src/ui/screens/Combat.tsx](src/ui/screens/Combat.tsx) accumulates real dt × speed (1× or 2×) and runs up to 10 fixed `step`s per frame. It drains `c.events` into audio, banners and the log, then calls `CombatView.draw`. React re-renders the HUD at about 10 Hz from the live `Combat` object.

## Commands

- `npm run dev`. For headless checks use the no-HMR server: `npx vite --config scripts/vite.nohmr.mjs --port 5321`. **Restart it after adding campaign or event files**, because the `import.meta.glob` list is cached.
- `npm run test:run`: sim tests, every ship fights to a result, the content validator passes.
- `npm run validate`: the content linter. It must report **0 errors**.
- `npm run balance [-- shipId …]`: bot fights at sectors 1, 3, 5 and 7 (`SEEDS=6`). The probe doesn't buy anything, so late-sector numbers understate real play.
- Browser checks: `BASE=http://127.0.0.1:5321/FTL/ QUERY="?dev=wayfarer&fight=1" node scripts/drive.mjs playtests/x wait:3000 shot:a`. Screenshots land in `playtests/` (gitignored). Steps are documented at the top of the script.
- Art: `QUERY="?gallery=ships|bosses|enemies|crew"`.
- `npm run fix-lock`: **run after any `npm install`.** This machine installs through a corporate Artifactory mirror that GitHub Actions can't reach, so the lockfile must contain only registry.npmjs.org URLs.
- `npm run deploy:rules` deploys `firestore.rules`. **Ask the user first** (it's a shared project).

## Data and Firebase (shared project)

The project is `github-games-e7c7d`, shared with Realmguard, Oath of Thorns, Bridge Master, BlackJack, Poker, dating-sim and others. This game's web app is **"FTL"** (`appId 1:879254296864:web:38d8915188a6a1068f1f45`), named after the repo like the other games' apps.

- Data is **prefixed**: the Firestore collection is `helixfall` and localStorage keys are `helixfall.*`.
- The document is `helixfall/{uid}` = `{ save, version, updated }`. `save` is a `SaveDoc` from `src/store/saveStore.ts`.
- `firestore.rules` is the **whole project's** rule set, copied from tower-defense-game with the `helixfall` block added. **Not deployed yet**, and the other repos' copies don't have the block. Change every copy, then deploy from any one, **after asking the user**.

## Adding content

1. **Event or campaign:** follow [docs/STORY_FORMAT.md](docs/STORY_FORMAT.md). Drop the file in `data/events/` or `data/campaigns/`, then run `npm run validate` and `npm run test:run`.
2. **Weapon, drone or augment:** add a row in its data file. New *behaviour* (a new effect field) goes in `sim/damage.ts` `applyHit` and `types.ts` `WeaponDef`.
3. **Species:** add a row in `species.ts`. New traits go in `TraitId` plus `sim/crew.ts`. New silhouettes go in `CrewArt.shape` plus `render/crewArt.ts`.
4. **System:** add a row in `systems.ts` and `SystemId`, behaviour in `sim/combat.ts` `systems()` or `commands.ts`, a glyph in `render/icons.ts`, and HUD wiring in `Combat.tsx`.
5. **Ship:** add an ASCII layout in `ships.ts`, set its `campaign`, and write that campaign. Check it with `?gallery=ships` and `npm run validate` (connectivity and system rooms).
6. **Save shape changes:** bump `SAVE_VERSION` / `RUN_VERSION`, extend `normalize()`, and never silently break a save.

## Conventions

- `src/game/` never imports from `src/render`, `src/ui`, `src/store` or `src/net`. The UI imports downward.
- Painters only draw; they don't mutate game state.
- Pronouns: the cast table in docs/STORY.md is canonical (Iolen, Augur, Sabe and Mosaic are they/them). The player is always "Captain", never named or gendered.
- Don't commit or push unless asked. Pushing `main` deploys.
