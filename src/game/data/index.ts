import type { CampaignDef, EventDef } from '../types';

export { SPECIES, SPECIES_LIST, PLAYABLE_SPECIES, CREW_NAMES } from './species';
export { SYSTEMS, SYSTEM_LIST, BUYABLE_SYSTEMS } from './systems';
export { WEAPONS, WEAPON_LIST } from './weapons';
export { DRONES, DRONE_LIST, AUGMENTS, AUGMENT_LIST } from './drones';
export { FACTIONS, FACTION_LIST } from './factions';
export { SECTOR_TYPES, SECTOR_TYPE_LIST, HAZARDS } from './sectors';
export { SHIPS, SHIP_LIST } from './ships';
export { ENEMY_TEMPLATES, ENEMY_TEMPLATE_LIST, BOSSES, BOSS_LIST } from './enemies';

// Story content is auto-registered: drop a file in campaigns/ (default export
// CampaignDef) or events/ (default export EventDef[]) and it is picked up.
const campaignMods = import.meta.glob<{ default: CampaignDef }>('./campaigns/*.ts', { eager: true });
const eventMods = import.meta.glob<{ default: EventDef[] }>('./events/*.ts', { eager: true });

export const CAMPAIGN_LIST: CampaignDef[] = Object.values(campaignMods)
  .map((m) => m.default)
  .filter(Boolean);
export const CAMPAIGNS: Record<string, CampaignDef> = Object.fromEntries(CAMPAIGN_LIST.map((c) => [c.id, c]));

/** Random-pool events, grouped by source file (e.g. "concordat"). */
export const EVENT_FILES: Record<string, EventDef[]> = Object.fromEntries(
  Object.entries(eventMods).map(([path, m]) => [path.replace(/^.*\/(.+)\.ts$/, '$1'), m.default ?? []]),
);
export const POOL_EVENTS: EventDef[] = Object.values(EVENT_FILES)
  .flat()
  .filter((e) => e.pool);

/** Every addressable event by id: pool files + campaign events (+ named inline events). */
export const EVENTS: Record<string, EventDef> = (() => {
  const out: Record<string, EventDef> = {};
  const add = (e: EventDef) => {
    out[e.id] = e;
  };
  for (const list of Object.values(EVENT_FILES)) list.forEach(add);
  for (const c of CAMPAIGN_LIST) c.events.forEach(add);
  return out;
})();
