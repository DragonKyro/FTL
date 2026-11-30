import type { CampaignDef, Cond, Outcome } from '../../types';

// The Five Gardens — Seedvessel (Verdantis). Mirror of great_graft: there,
// Thale is the villain and Vashti Rel is Mosaic's former mentor; here, Thale
// is the patron and Vashti is the harvester. The vow has teeth: breaking it
// (five_gardens.vow_broken) changes Quartz, Rue, Thale and the endings.
//
// Shared with great_graft: the Bough Muster sails on the Splice Hall at Cerrow
// Reach; Bough-Knight Seyr commands the Thornward; Patchwork defends the Halls;
// Vashti's harvest library feeds the Great Graft.

const SEEDS = 'five_gardens.seeds';

/** The Grand Suture's harvest tender comes back for the clinic-barge (sector 5 set piece). */
const TENDER: Outcome = {
  fight: { faction: 'splice', template: 'cruiser', name: 'Kind Incision', strength: 2, surrender: true },
  win: {
    text: `The *Kind Incision* comes apart slowly, the way well-made things do — seam by seam, each one sealed behind it. Her crew take to the pods without a fight. They are surgeons and orderlies, not soldiers, and several of them are crying. Her cold-hold is intact.`,
    effects: { loot: 'mid', log: 'Broke the harvest tender Kind Incision at the clinic-barge.' },
    next: 'five_gardens.tender_hold',
  },
  surrender: {
    text: `The tender's surgeon-in-charge hails with her hands visible. "We'll give you the hold. We'll give you her route-book. Please — we only cut the ones who signed. Mostly." She transmits a list of buyers along with the routes. Some of the names on it are Splice Halls.`,
    effects: { loot: 'mid', flag: 'five_gardens.buyer_list' },
    next: 'five_gardens.tender_hold',
  },
};

// ── Sector 7: the Bough Muster sails on Cerrow Reach ──

/** Thale lets you fly with the Muster only if the vow is whole, or atoned for, or forgiven. */
const MAY_JOIN: Cond = {
  notFlag: 'five_gardens.cast_out',
  any: [{ notFlag: 'five_gardens.vow_broken' }, { flag: 'five_gardens.penance' }, { flag: 'five_gardens.forgiven' }],
};

const JOIN_PURGE: Outcome = {
  text: `You take your place in the line. The Muster comes out of the Gate above Cerrow Reach in a slow green wave, and the Hall's defenders rise to meet it: a single composite hull, six wrecks welded into one, the old names still showing through its paint. It flies straight at the Root of Silence. Seyr sends you to stop it.`,
  effects: { flag: 'five_gardens.joined_purge', rep: { verdantis: 3, splice: -5 } },
  fight: { faction: 'splice', template: 'gunship', name: 'Patchwork', strength: 3 },
  win: {
    text: `The composite hull breaks into its six old pieces and drifts. Behind it the fire-bloom pods open over Cerrow Reach, and the Hall burns. It burns for nine days. On the second, {sp:drevant} packs their heat-mask and one bag and leaves at the Muster's supply tender. "I map rooms by their warmth," they say. "I can't map this one any more."`,
    effects: { loseCrewNamed: 'Ember-Hand', loot: 'high', meta: 'five_gardens.joined_purge', log: 'Flew with the Muster. Cerrow Reach burned for nine days.' },
  },
  fled: {
    text: `You break from the line under fire and run. Behind you, the Muster closes over Cerrow Reach without you. Seyr names you deserter on every channel. It is, you suppose, accurate.`,
    effects: { unflag: 'five_gardens.joined_purge', flag: 'five_gardens.stood_aside', rep: { verdantis: -4 } },
  },
};

const OPPOSE_THALE: Outcome = {
  text: `You bring the Seedvessel about and put it between the Muster and Cerrow Reach. On the open channel the names keep coming, one after another. Seyr does not hesitate: the *Thornward* comes for you, thorned hull glittering, fire-bloom pods ripening along its flanks. Behind her the Root of Silence slows. Thale still has not said a word.`,
  effects: { flag: 'five_gardens.opposed_thale', meta: 'five_gardens.opposed_thale', rep: { verdantis: -4, splice: 3 } },
  fight: { faction: 'verdantis', template: 'cruiser', name: 'Thornward', strength: 3 },
  win: {
    text: `The *Thornward* drops out of the line burning, and its pods split harmlessly in empty space. The Muster's wedge falters. In that hour Cerrow Reach launches everything that can fly, packed with patients. Then Thale speaks, on a channel only you can hear: "I gave you the seed. I gave you the vow. I will take both back at Pellrun."`,
    effects: { loot: 'mid', log: 'Broke the Thornward at Cerrow Reach. The Hall evacuated.' },
  },
  fled: {
    text: `You run. Behind you the Muster closes over Cerrow Reach. You have made an enemy of the Boughspeaker and saved no one, and the Root of Silence has your drive signature now.`,
    effects: { rep: { verdantis: -1 } },
  },
};

const STAND_ASIDE: Outcome = {
  text: `You hold the Seedvessel at the edge of the Muster and let it pass — forty grown ships in a slow green wedge. Seyr calls you a coward on the open channel. Thale says nothing there. On a private channel she says: "Carry the seeds home, then. Someone should." Hours later, far behind you, the sky over Cerrow Reach turns the colour of a forge.`,
  effects: { flag: 'five_gardens.stood_aside', rep: { verdantis: -1 }, log: 'Stood aside while the Muster sailed on Cerrow Reach.' },
};

/** Inline beat while Thale decides (shared by the three persuasion paths). */
const WAVER_TEXT = `The channel stays open. For a long minute there is only breathing on it — an old woman's breath, ragged, like someone climbing a hill. Around the Root of Silence the Muster waits, forty ships with their fire-pods ripening, every captain in the line watching the flagship's leaves. Somewhere aboard it, Thale is deciding what she believes. You find you are holding your own breath.`;

const SEYR_BREAKS: Outcome = {
  text: `Thale is quiet for a very long time. Then, on every channel at once: "The Muster will hold." Forty grown ships slow in the dark. Not all of them. The *Thornward* keeps going — Seyr has decided that a Boughspeaker who hesitates is no Boughspeaker — and she is making for Cerrow Reach alone. You are the only ship close enough to stop her.`,
  effects: { flag: 'five_gardens.thale_wavered', rep: { splice: 2 } },
  fight: { faction: 'verdantis', template: 'cruiser', name: 'Thornward', strength: 2, surrender: true },
  win: {
    text: `The *Thornward* goes dark a thousand kilometres short of the Hall. Cerrow Reach spends the next day evacuating anyway; they have learned not to trust a hesitation. Thale sends you a single image with no words: her own shaking hand, open, palm up.`,
    effects: { loot: 'mid', rep: { verdantis: -1 }, log: 'Thale held the Muster. Seyr did not. You stopped her.' },
  },
  surrender: {
    text: `Seyr strikes her colours herself, which costs her more than the fight did. "You have taught her to doubt," she says. "I hope you can live with what doubt will cost us." She lets you tow the *Thornward* back to the Muster, where Thale is waiting.`,
    effects: { rep: { verdantis: -1 }, log: 'Thale held the Muster. Seyr surrendered to you.' },
  },
  fled: {
    text: `You break off. The *Thornward* reaches Cerrow Reach alone. One ship is not a Muster, and most of the Hall gets out in time — but not all of it. The census on the open channel stops at nineteen hundred names, and then it does not start again.`,
    effects: { rep: { splice: -1 } },
  },
};

const campaign: CampaignDef = {
  id: 'five_gardens',
  ship: 'seedvessel',
  title: 'The Five Gardens',
  tagline: 'Carry five seeds home without becoming what you fear — or what you hate.',
  faction: 'verdantis',
  difficulty: 3,
  themes: 'What is a person? The Verdantis vow of bodily purity, tested by mercy, between the Splice harvest and the Verdantis purge.',
  intro: [
    `The Seedvessel is twelve years old and still puts out leaves. In the mornings its corridors smell of green sap and wet bark; at night the hull creaks the way an orchard creaks in wind. Verdantis ships are grown from a single seed over forty years. This one was grown in twelve, because there is no longer time for forty.`,
    `Boughspeaker Thale has given you the Five Keys pilgrimage. Five Crèche Worlds — Pellrun-Yth, Vol-Karran, Tholai, Inrith, Sothan-Vell — each holding the first-seed of a garden the Vyrnari planted ten thousand years ago. Gather all five, carry them home to Pellrun's wild soil, and a new Living Hull can be grown: a ship to carry the Verdantis inheritance through the Collapse, when the Gates have closed and the gardens are cut off from one another for good.`,
    `Someone else is gathering too. A renegade Splice ship called the *Grand Suture* has been cutting samples from the same worlds — from orchards, from sacred deeps, from living people — and selling them. Its surgeon-captain is Vashti Rel. Thale's hardliners want an answer in fire: burn the Splice Halls that trained her, and every Hall like them.`,
    `Your crew: Pellrun-Who-Remembers, a Loam colony older than the Council of Boughs; Quartz-Who-Waits, a Ferran who has never once been in a hurry; and Ember-Hand, a Drevant engineer who mapped every room of this ship by touch and talks to the heartwood when they think no one is listening. Before you leave Pellrun-Yth you will take the vow: *nothing made shall be grafted to ship or crew.* The vow is easy to take. It is meant to be. Keeping it is the pilgrimage.`,
  ],
  rules: {
    bannedSpecies: ['spliced', 'hollow'],
    bannedTags: ['cybernetic', 'lattice'],
    startRep: { verdantis: 3, splice: -3 },
  },
  sectors: [
    {
      name: 'Pellrun-Yth',
      types: ['verdantis_gardens'],
      beats: [
        { event: 'five_gardens.vow', place: 'near' },
        { event: 'five_gardens.cut_orchard', place: 'mid' },
        { event: 'five_gardens.first_seed', place: 'exit' },
      ],
    },
    {
      name: 'Vol-Karran',
      types: ['creche_worlds'],
      beats: [
        { event: 'five_gardens.mercy_wreck', place: 'mid' },
        { event: 'five_gardens.heavy_world', place: 'exit' },
      ],
    },
    {
      name: 'Tholai',
      types: ['creche_worlds'],
      beats: [
        { event: 'five_gardens.light_on_water', place: 'near' },
        { event: 'five_gardens.binding_rite', place: 'exit' },
      ],
    },
    {
      name: 'Inrith',
      types: ['creche_worlds'],
      beats: [
        { event: 'five_gardens.marrow_camp', place: 'mid' },
        { event: 'five_gardens.vor_graft', place: 'exit' },
      ],
    },
    {
      name: 'The Outer Verge Halls',
      types: ['splice_halls'],
      beats: [
        { event: 'five_gardens.vashti_hails', place: 'near' },
        { event: 'five_gardens.harvest_victims', place: 'exit' },
      ],
    },
    {
      name: 'Sothan-Vell',
      types: ['creche_worlds'],
      beats: [
        { event: 'five_gardens.quartz_waits', place: 'near', req: { flag: 'five_gardens.vow_broken', crewNamed: 'Quartz-Who-Waits' } },
        { event: 'five_gardens.ice_harvest', place: 'mid', req: { notFlag: 'five_gardens.vashti_deal' } },
        { event: 'five_gardens.garden_archive', place: 'exit' },
      ],
    },
    {
      name: 'The Bough Muster',
      types: ['verdantis_gardens'],
      beats: [
        { event: 'five_gardens.thale_inspects', place: 'near' },
        { event: 'five_gardens.thales_fleet', place: 'exit' },
      ],
    },
    {
      name: 'Pellrun',
      types: ['creche_worlds'],
      beats: [
        { event: 'five_gardens.wild_soil', place: 'near', req: { crewNamed: 'Pellrun-Who-Remembers' } },
        { event: 'five_gardens.last_harvest', place: 'mid', req: { notFlag: 'five_gardens.opposed_thale' } },
        { event: 'five_gardens.thorn_pursuit', place: 'mid', req: { flag: 'five_gardens.opposed_thale' } },
      ],
    },
  ],
  finale: {
    preEvent: 'five_gardens.planting',
    bosses: [
      {
        req: { flag: 'five_gardens.opposed_thale' },
        boss: 'root_of_silence',
        intro: `The Root of Silence breaks the cloud deck over Pellrun, four centuries of leaves smoking with re-entry heat. Boughspeaker Thale has come to take the seeds back from hands she no longer trusts — and to plant them, if she must, in your ashes.`,
      },
      {
        boss: 'grand_suture',
        intro: `The Grand Suture drops out of FTL above the spore-forest, scalpel-bright, drone bays unfolding like petals. Vashti Rel has come for the one thing she could never cut on her own: a complete Crèche garden, planted and growing.`,
      },
    ],
  },
  events: [
    // ───────────── Sector 1 · Pellrun-Yth ─────────────
    {
      id: 'five_gardens.vow',
      title: 'The Vow',
      speaker: { name: 'Boughspeaker Thale', species: 'sapien', faction: 'verdantis' },
      text: `The vow is taken under the Mother Bough, a tree so old its roots have broken the terrace stones to gravel. Boughspeaker Thale waits beneath it. She is a Sapien, small and upright, and her hands shake — a palsy any Consilium clinic could quiet with one pill. She has refused the pill for nine years.

"Captain. Say it after me, and mean it." Her voice carries without effort. "*Nothing made shall be grafted to this ship or to its crew. What the Vyrnari shaped, I keep as it was shaped.*"

Behind you, {sp:loam} shifts their weight. Loam do not fidget. Something in the words has caught on the colony's memory, the way a sleeve catches on a thorn.

The pilgrims on the terrace are watching. So are Thale's hardliners in their bark-grey cloaks, who have not smiled once since you landed.`,
      choices: [
        {
          text: 'Swear the vow as she speaks it.',
          then: {
            text: `You say the words. The Mother Bough's leaves turn in a wind you cannot feel, and Thale's shaking hand rests a moment on your shoulder — lightly, the way a gardener tests a graft that has taken. "Good," she says. "It will cost you. It is supposed to." The hardliners bow, which is more than they gave you when you landed.`,
            effects: { rep: { verdantis: 1 }, flag: 'five_gardens.sworn', log: "Swore the Boughspeaker's vow beneath the Mother Bough." },
          },
        },
        {
          text: '(Loam) Ask Pellrun-Who-Remembers what the colony remembers.',
          req: { species: 'loam', crewNamed: 'Pellrun-Who-Remembers' },
          then: {
            text: `{sp:loam} speaks slowly, in the voice Loam keep for things older than themselves. "The first vow was not this one. It said: *the body is a garden, and gardens are tended.* Pruned. Watered. Grafted, when a branch would die." The terrace goes quiet. Thale's mouth thins. "The Council revised it four hundred years ago, for good reasons." "Yes," says the Loam. "I was there. I remember the reasons." You swear the old words. Thale allows it. She does not touch your shoulder.`,
            effects: { flag: ['five_gardens.old_vow', 'five_gardens.sworn'], rep: { verdantis: -1 }, log: 'Swore the old vow: the body is a garden, and gardens are tended.' },
          },
        },
        {
          text: 'Ask her why she lets the hand shake.',
          then: {
            text: `Thale looks at her own hand as if it belongs to someone she is fond of and disappointed in. "Because it is mine. Because the day I let them quiet it, I will start asking what else could be quieter. My child asked that question. They went to the Halls at nineteen to answer it, and what came back wore their face and would not answer to their name." She holds the hand out, palm up, trembling. "Swear, Captain." You do. Her eyes are wet and entirely steady.`,
            effects: { flag: ['five_gardens.sworn', 'five_gardens.heard_thale'], log: 'Thale spoke of the child she lost to the Splice Halls.' },
          },
        },
      ],
    },
    {
      id: 'five_gardens.cut_orchard',
      title: 'The Cut Orchard',
      speaker: { name: 'Elder Fennick-of-the-Deep-Bed', species: 'loam', faction: 'verdantis' },
      text: `The terrace orchard at Low Yth has been cut. Not felled — *cut*: neat cores bored from the oldest trunks, each hole sealed with surgical gel that smells faintly of cloves. Among the trees a Loam elder sits in the furrow with one arm gone at the shoulder. The wound is very clean. Someone used a good scalpel.

"They were polite," says Elder Fennick-of-the-Deep-Bed. "They asked if it hurt. They paid." A purse of Verge scrip lies untouched in the dirt. "They took the part of me that remembers my first rain. It is in a jar now, on a ship. I can feel it being cold."

A Verdantis patrol skiff circles overhead, eager to give chase. The harvester's ion wake is still warm, and {sp:drevant} has their head tilted toward it like someone listening at a door.`,
      choices: [
        {
          text: 'Kneel in the furrow. Promise Fennick you will bring the cutting home.',
          then: {
            text: `Fennick closes their remaining hand over yours. Loam skin is cool and faintly springy, like moss over stone. "I will be patient," they say. "It is what we are best at." The patrol captain mutters that promises do not catch ships. Perhaps not. But the pilgrims on the terrace saw you kneel, and the story is already going up the valley ahead of you.`,
            effects: { flag: 'five_gardens.fennick_promise', rep: { verdantis: 1 } },
          },
        },
        {
          text: 'Join the patrol and run the harvester down.',
          then: {
            text: `The harvester is a narrow, quick little skiff with a refit drive, and it is not expecting a grown ship to keep pace. It turns to fight only when the patrol cuts off its run for the Gate.`,
            fight: { faction: 'splice', template: 'scout', name: 'Clove Needle', strength: -1, flee: true },
            win: {
              text: `The skiff's hold is empty but for gel and paperwork; the samples were transferred hours ago. One manifest line reads: *PELLRUN-YTH / LOAM / ELDER / "FIRST RAIN" — 1 cutting, cold store, for V.R.* You keep the manifest, and its routing codes. Fennick will want to know where their rain went.`,
              effects: { loot: 'low', flag: 'five_gardens.suture_trace', rep: { verdantis: 1 } },
            },
            fled: {
              text: `The skiff slips into the Gate's shimmer and is gone. The patrol captain is gracious about it, which is worse than if they were not. Somewhere ahead of you, a piece of Fennick is getting colder.`,
            },
          },
        },
        {
          text: '(Drevant) Have Ember-Hand read the harvester\'s wake.',
          req: { species: 'drevant', crewNamed: 'Ember-Hand' },
          then: {
            text: `{sp:drevant} stands in the furrow with all three hands raised, palms out, turning slowly. "Drive tuned warm. Two coils out of phase — a cheap refit on an expensive hull." They lower their hands. "I would know it again. I would know it in the dark." They press a palm to the Seedvessel's wall when you are back aboard, and the heartwood remembers the signature for them.`,
            effects: { flag: 'five_gardens.suture_trace', reveal: 'map' },
          },
        },
      ],
    },
    {
      id: 'five_gardens.first_seed',
      title: 'First Seed',
      speaker: { name: 'Boughspeaker Thale', species: 'sapien', faction: 'verdantis' },
      text: `The first-seed of Pellrun-Yth is the size of a child's fist and as heavy as a stone. Thale lays it in its casket herself, on a bed of living moss, while her hardliners stand in a ring and do not sing. Verdantis do not sing at partings. They plant.

"Four more," she says. "Vol-Karran. Tholai. Inrith. Sothan-Vell. Then home to Pellrun's wild soil, and we grow a hull that can outlive the Gates." She closes the casket. "I would like to send someone with you."

The someone steps forward: Acolyte Rue, a Sapien barely twenty, bark-grey cloak still creased from storage. "A vow-keeper," Thale says. "To witness. To help. To tell me, honestly, how the pilgrimage went." Rue blushes to the ears and tries to look like a spy and a helper at the same time, and fails at both.`,
      choices: [
        {
          text: 'Welcome Rue aboard.',
          then: {
            text: `Rue stows a single bag and a pruning knife older than they are. By the end of the first watch they know the corridors; by the second they are helping {crew} repot the oxygen ferns. They write to Thale every night and make no secret of it. You suspect they would be mortified to learn that anyone could keep such a secret.`,
            effects: { crew: { species: 'sapien', name: 'Rue' }, flag: 'five_gardens.rue_aboard', counter: { [SEEDS]: 1 }, rep: { verdantis: 1 } },
          },
        },
        {
          text: "Decline gently. The Seedvessel's crew is already whole.",
          then: {
            text: `Thale studies you, then nods once. "A garden knows its own beds." Rue looks relieved and crushed in equal measure. The hardliners exchange a glance you are not meant to see. As you lift off, one of them — a tall woman with a thorn brooch, Bough-Knight Seyr of the *Thornward* — is still watching the Seedvessel climb, like someone memorising a face.`,
            effects: { counter: { [SEEDS]: 1 }, flag: 'five_gardens.declined_rue' },
          },
        },
        {
          text: '(Ferran) Let Quartz-Who-Waits answer for the crew.',
          req: { species: 'ferran', crewNamed: 'Quartz-Who-Waits' },
          then: {
            text: `{sp:ferran} considers the question for long enough that a pilgrim coughs. "We will take the acolyte," the Ferran says at last, "and we will keep no secrets from them. If our pilgrimage is shameful, the Boughspeaker should know. If it is not, she should know that too." Thale actually smiles. Rue bows to the Ferran as to an elder, which, to be fair, is what they are.`,
            effects: { crew: { species: 'sapien', name: 'Rue' }, flag: ['five_gardens.rue_aboard', 'five_gardens.no_secrets'], counter: { [SEEDS]: 1 }, rep: { verdantis: 2 } },
          },
        },
      ],
    },
    // ───────────── Sector 2 · Vol-Karran ─────────────
    {
      id: 'five_gardens.mercy_wreck',
      title: 'The Mercy Wreck',
      speaker: { name: 'Medic Ansa Corrow', species: 'sapien', faction: 'consilium' },
      text: `A Consilium hospital frigate lies broken across a Vol-Karran moraine, three kilometres of white hull folded like paper under the planet's gravity. Its distress call is automated and very calm.

There are survivors: eleven, in a ward that still has air, kept alive by the ship's mending lattice — a silver nanite fog that knits torn tissue and props up failing lungs, breath by breath. Without it they die in hours. With it they can be moved.

The ward's last conscious medic, a Sapien with a ruined leg, grips your sleeve. "The fog travels with them. Take the pods aboard and they live. Leave the pods and they don't. I know what you people believe. I'm asking anyway."

{sp:ferran} looks at the silver mist, then at the Seedvessel's green walls, and says nothing at all.`,
      choices: [
        {
          text: 'Bring the pods aboard. The vow can bear eleven lives.',
          then: {
            text: `The pods come aboard humming. Wherever the silver fog seeps from their seals, the corridor moss browns and curls away. {sp:loam} sits with the survivors through the night, telling them about rain. You hand all eleven to a Consilium cutter two jumps later; its captain pays well and stares at the bare patches in your walls. They will grow back. Probably.`,
            effects: { flag: ['five_gardens.vow_broken', 'five_gardens.nanite_mercy'], rep: { consilium: 2, verdantis: -1 }, loot: 'mid', hull: -2, log: 'Carried a Consilium ward on nanite fog. The moss died where it touched.' },
          },
        },
        {
          text: "(Living Sap) Wean them off the fog on the ship's resin and patience.",
          req: { augment: 'living_sap' },
          random: [
            {
              weight: 2,
              text: `It is a long night. The sap-beds drink the silver out of their wounds a little at a time while {sp:drevant} rebalances the oxygen by hand. Nine of the eleven live. The medic is one of them. "Nine," she says. "You could have had eleven." Then, after a while: "Nine is a lot. Thank you."`,
              effects: { rep: { consilium: 1 }, loot: 'low', log: 'Saved nine of eleven Consilium wounded without breaking the vow.' },
            },
            {
              weight: 1,
              text: `The resin is slower than the fog and the wounds are worse than they looked. Six live. The medic does not thank you; she sits by the five covered shapes until the Consilium cutter comes, and when it does she does not look back at the Seedvessel at all.`,
              effects: { rep: { consilium: -1 }, log: 'Kept the vow at the mercy wreck. Five died.' },
            },
          ],
        },
        {
          text: 'Radio the Consilium and wait with them.',
          random: [
            {
              weight: 1,
              text: `The cutter is closer than you feared. It lands in a storm of grit nine hours later, and the fog keeps all eleven breathing until it does. You spent most of a day sitting in a dying ward, holding hands. That is not nothing.`,
              effects: { rep: { consilium: 1 }, fuel: -1 },
            },
            {
              weight: 2,
              text: `The cutter is a day out. The ward's power fails in the night and the fog thins with it. By the time the Consilium lands, four of the eleven are gone. The medic gives you a long, flat look. "I hope your gardens are worth it," she says, and she sounds as if she genuinely hopes so.`,
              effects: { rep: { consilium: -1 }, fuel: -1 },
            },
          ],
        },
      ],
    },
    {
      id: 'five_gardens.heavy_world',
      title: 'Heavy World',
      speaker: { name: 'Pilgrim-Speaker Basalt-Who-Kneels', species: 'ferran', faction: 'verdantis' },
      text: `Vol-Karran pulls at everything. Down there the air is thick as syrup and a dropped spanner punches a hole in the floor. Up here, a Ferran pilgrim-barge is losing its orbit one slow metre at a time.

Harvesters hit it an hour ago — the same clove-scented gel seals its torn hull. Its engines are dead. Aboard are forty Ferran pilgrims and the geode-seed of Vol-Karran, the second key, which they were bringing to you. In ninety minutes the barge reaches the pressure-line and is crushed into a bead.

"We are not afraid," the pilgrims' speaker transmits, in the unhurried Ferran way. "But we would prefer to arrive."

{sp:ferran} has already gone to the airlock.`,
      choices: [
        {
          text: '(Ferran) Let Quartz-Who-Waits walk the hull and hold the breach.',
          req: { species: 'ferran', crewNamed: 'Quartz-Who-Waits' },
          then: {
            text: `{sp:ferran} crosses on a tether, slow as a glacier, and presses themself into the barge's breach. Their lattice rings like a struck bell and the tear crystallises shut around them. For eighty minutes they hold it while you drag the barge up, metre by metre. The patch they leave behind is shaped exactly like a Ferran. The pilgrims will keep it. One of them, a young Ferran called Mica-Who-Climbs, asks to finish the pilgrimage aboard your ship, and carries the geode-seed in their own two hands.`,
            effects: { counter: { [SEEDS]: 1 }, crew: { species: 'ferran', name: 'Mica-Who-Climbs' }, rep: { verdantis: 2 } },
          },
        },
        {
          text: '(Engines 3) Burn hard and tow the barge out of the well.',
          req: { system: 'engines', systemLevel: 3 },
          then: {
            text: `The Seedvessel's engines are grown, not built, and they do not like being asked for this. You ask anyway. The tow-line sings; the hull groans; the barge comes up out of the gravity well like a stone out of mud. The engines will need a day of {sp:drevant}'s coaxing. A young pilgrim, Mica-Who-Climbs, brings you the geode-seed and asks to stay.`,
            effects: { counter: { [SEEDS]: 1 }, crew: { species: 'ferran', name: 'Mica-Who-Climbs' }, damageSystem: 'engines', fuel: -1, rep: { verdantis: 1 } },
          },
        },
        {
          text: 'Try the tow anyway.',
          random: [
            {
              weight: 1,
              text: `It should not work. It works. The hull screams the whole way up and something in the engine room tears with a sound like a branch in a storm, but the barge clears the pressure-line with nine minutes to spare. A young pilgrim, Mica-Who-Climbs, presses the geode-seed into your hands and asks to stay.`,
              effects: { counter: { [SEEDS]: 1 }, crew: { species: 'ferran', name: 'Mica-Who-Climbs' }, hull: -6, damageSystem: 'engines', rep: { verdantis: 1 } },
            },
            {
              weight: 1,
              text: `The tow-line parts at the forty-minute mark. You get eleven pilgrims across before the barge drops below the line. The geode-seed was in the barge's shrine-room, with the other twenty-nine. They go down without a word of complaint. Ferran do not sing. On the way down, these did.`,
              effects: { hull: -4, rep: { verdantis: -2 }, log: 'Twenty-nine Ferran pilgrims and the geode-seed of Vol-Karran were lost.' },
            },
          ],
        },
        {
          text: 'Take the seed and as many pilgrims as will fit.',
          then: {
            text: `Eleven Ferran fit aboard if nobody minds standing, and Ferran never mind standing. The barge takes the other twenty-nine down to the pressure-line. Their speaker's last transmission is a polite thank-you for the attempt. {sp:ferran} stands at the viewport until the barge's light goes out, then returns to their station and does not speak until Tholai.`,
            effects: { counter: { [SEEDS]: 1 }, rep: { verdantis: -1 }, log: 'Twenty-nine Ferran pilgrims were lost at Vol-Karran.' },
          },
        },
      ],
    },
    // ───────────── Sector 3 · Tholai ─────────────
    {
      id: 'five_gardens.light_on_water',
      title: 'Light on the Water',
      speaker: { name: 'Rite-Keeper Osse-of-the-Shallows', species: 'yssari', faction: 'verdantis' },
      text: `Tholai is all shallows: a planet-wide sea knee-deep and warm as blood, lit from beneath by a billion Yssari speaking in light. When the Seedvessel descends, the light goes still around it in a ring.

A rite-keeper wades out to meet you, skin pulsing a slow amber — courtesy, or caution. "Pilgrim-ship. You are welcome at the Binding, if you come clean of fire. Tell me there is none aboard you."

Yssari feel a lie the way you feel a draft. And fire, here, is not a weapon. It is the old horror, the thing that ended villages when the sky first opened, and the keeper's light has gone very pale as they wait for your answer.

Tholai's tide-seed is given only at a Binding, and only by the bound.`,
      choices: [
        {
          text: '(No fire weapons) Tell them, truthfully, that the ship carries no fire.',
          req: { not: { weaponFamily: 'fire' } },
          then: {
            text: `The keeper's light warms from pale to gold. "True," they say, and touch two fingers to your wrist — a greeting, and a reading. "Come down to the water, pilgrim. Stand where the bound can see you." The ring of light around the Seedvessel opens like a hand.`,
            effects: { flag: 'five_gardens.rite_welcome', rep: { verdantis: 1 } },
          },
        },
        {
          text: '(Fire weapon) Pull the firing coils and give them to the keeper to hold.',
          req: { weaponFamily: 'fire' },
          then: {
            text: `{sp:drevant} pulls the coils out of the weapons array with three careful hands and lays them, still warm, in the keeper's palms. The Yssari flinches, then steadies. "You would go unarmed among strangers, to come to us honestly." The weapons system will need repair. The ring of light opens to let you down.`,
            effects: { flag: 'five_gardens.rite_welcome', damageSystem: 'weapons', rep: { verdantis: 1 } },
          },
        },
        {
          text: '(Fire weapon) Tell them there is no fire aboard.',
          req: { weaponFamily: 'fire' },
          then: {
            text: `The keeper's light goes out entirely, the way a person goes quiet. "You may watch from the sky," they say, and wade back into the ring without another word. All across the shallows the light shifts and murmurs. You are being talked about, in a language you cannot hear, by ten thousand people.`,
            effects: { rep: { verdantis: -1 }, flag: 'five_gardens.lied_at_tholai' },
          },
        },
        {
          text: 'Watch from orbit. Do not intrude on their rite.',
          then: {
            text: `The keeper's light flickers in something like approval, or perhaps relief. "A considerate guest," they say. "The bound will know you were there." You hold station above the cloud deck, where the whole sea below looks like a city at night.`,
          },
        },
      ],
    },
    {
      id: 'five_gardens.binding_rite',
      title: 'The Binding Rite',
      text: `The Binding is two Yssari choosing to share one light for the rest of their lives. They stand chest-deep at the centre of a ring of thousands, and the ring pulses with them — amber, violet, a white so pure it hurts — until two patterns become one slow rhythm. It is the most intimate thing you have ever been allowed to see.

At the height of it, the harvesters come.

Three skiffs drop out of the cloud deck, low and fast, nets unfurling. They are not here to kill. They are here for the bound pair, whose merged nerve-light is worth more to a Splice buyer than this entire sea. On the shore the rite-keepers are shouting in colours.

Your guns are hot. Beneath the skiffs, ten thousand Yssari are standing in the water.`,
      choices: [
        {
          text: '(Spore) Seed a bloom across the skiffs\' intakes.',
          req: { weaponFamily: 'spore' },
          then: {
            text: `The sporecaster coughs a green cloud into the harvesters' path. The skiffs fly into it at speed and come out the other side choking, intakes furred with living spore. Two limp away. The third settles in the shallows, its crew climbing out with their hands up. No one in the water is hurt. The keepers watch the bloom drift down and dissolve, harmless to them, and their colours go soft. The bound pair bring you the tide-seed themselves. Their rite-keeper, Osse-of-the-Shallows, asks to witness the rest of your pilgrimage.`,
            effects: { counter: { [SEEDS]: 1 }, crew: { species: 'yssari', name: 'Osse-of-the-Shallows' }, rep: { verdantis: 2 }, flag: 'five_gardens.rite_saved' },
          },
        },
        {
          text: '(Fire weapon) Burn them out of the sky.',
          req: { weaponFamily: 'fire' },
          then: {
            text: `It works. Fire always works. Two skiffs fall burning into the shallows and the sea flashes white with ten thousand screams of light — not pain: horror, the oldest horror they have. The bound pair are safe. The rite is ruined. The keepers bring you the tide-seed afterwards because a promise is a promise, but they will not touch your hands, and no one on Tholai will speak to the Seedvessel in light again.`,
            effects: { counter: { [SEEDS]: 1 }, rep: { verdantis: -1 }, flag: 'five_gardens.fire_at_rite', loot: 'mid' },
          },
        },
        {
          text: '(Welcomed) Signal the ring to scatter. Break the light so the nets have nothing to find.',
          req: { flag: 'five_gardens.rite_welcome' },
          then: {
            text: `You wade in and shout, and Osse-of-the-Shallows understands at once. The ring goes dark. Ten thousand Yssari drop beneath the surface, and the skiffs sweep over a black, empty sea, nets trailing nothing. They circle twice and leave. The Binding is broken; the pair will have to begin again next season. They give you the tide-seed anyway. Osse asks to come with you, to see what kind of pilgrim breaks a rite to save it.`,
            effects: { counter: { [SEEDS]: 1 }, crew: { species: 'yssari', name: 'Osse-of-the-Shallows' }, rep: { verdantis: 1 }, flag: 'five_gardens.rite_saved' },
          },
        },
        {
          text: 'Engage the skiffs above the cloud deck, away from the water.',
          then: {
            text: `You climb hard and put the Seedvessel between the harvesters and the sea. Their lead skiff peels off to meet you, all nets and bravado, and its two companions hesitate.`,
            fight: { faction: 'splice', template: 'fighter', name: 'Netcaster', strength: 0, surrender: true },
            win: {
              text: `The *Netcaster* breaks apart above the clouds and its companions flee without their prize. Below, the Binding finishes in a single white pulse that lights the underside of the cloud deck like dawn. The bound pair bring the tide-seed up to you themselves, still glowing in unison.`,
              effects: { counter: { [SEEDS]: 1 }, rep: { verdantis: 1 }, flag: 'five_gardens.rite_saved' },
            },
            surrender: {
              text: `The skiff's pilot surrenders and, to save their crew, sends you everything: their routes, their cold-store codes, and a list of buyers for Grand Suture's harvest. Several of the buyers are Splice Halls. One is a Consilium hospital. Below, the Binding finishes, and the bound pair bring you the tide-seed.`,
              effects: { counter: { [SEEDS]: 1 }, flag: ['five_gardens.buyer_list', 'five_gardens.rite_saved'] },
            },
            fled: {
              text: `You break off. Behind you, the nets come down. When you return, the shallows are dark and one of the bound pair is gone. The tide-seed is given only by the bound, and there are no bound any more — only one Yssari standing alone in the water, with a light so dim you can barely see it.`,
              effects: { rep: { verdantis: -2 }, log: 'The harvesters took one of the bound pair at Tholai. No tide-seed was given.' },
            },
          },
        },
      ],
    },
    // ───────────── Sector 4 · Inrith ─────────────
    {
      id: 'five_gardens.marrow_camp',
      title: 'The Marrow Camp',
      speaker: { name: 'Surgeon Hadley Voss', species: 'spliced', faction: 'splice' },
      text: `Inrith's pulsar sweeps the system every 1.4 seconds, and every 1.4 seconds the hull ticks like a cooling stove. On the dark side of the inner moon you find a Splice camp: inflatable clinics, a long queue of Vor, and a banner in six languages: FAIR PRICE — FAST HEALING — NO QUESTIONS ABOUT FAITH.

The Vor in the queue are selling marrow. Each walks out with a bandaged hip and a crate of rations, back to a village that has not eaten well since the Gate at Inrith began to stutter. They seem — you have to admit it — grateful.

The lead surgeon is not Vashti Rel. But the cold-crates are stencilled *GRAND SUTURE — FOR V.R.*, and the surgeon goes pale when she sees the leaves on your hull.`,
      choices: [
        {
          text: 'Wreck the camp and the crates. Nothing cut here leaves Inrith.',
          then: {
            text: `The camp's guard-ship is a converted ambulance with two guns and a great deal of nerve. It comes up to meet you while the surgeons pack, and its captain broadcasts the same thing over and over: *we have patients aboard, we have patients aboard.*`,
            fight: { faction: 'splice', template: 'freighter', name: 'Fair Price', strength: -1, surrender: true },
            win: {
              text: `The crates burn on the moon's dark side, a small sad bonfire. The Vor in the queue watch it go. One of them, very old, says quietly, "That was our winter," and walks away. You did what the vow asks. The vow does not say what the village eats.`,
              effects: { rep: { verdantis: 1, splice: -1 }, loot: 'low', flag: 'five_gardens.camp_burned' },
            },
            surrender: {
              text: `The surgeon surrenders the crates and her clinic's scrap. "They chose this," she says as you take it. "You've just made their choice worth nothing." You burn the crates anyway.`,
              effects: { rep: { verdantis: 1, splice: -1 }, flag: 'five_gardens.camp_burned' },
            },
          },
        },
        {
          text: "Send the camp's coordinates to Thale.",
          then: {
            text: `Thale's reply comes within the hour, warm and brief: *Well done. The Bough will see to it.* You do not learn what "seeing to it" means until two jumps later, when a Vor refugee ship passes you packed to the hatches and its pilot spits on your hail. The camp is gone. So is the village that sold to it.`,
            effects: { rep: { verdantis: 2 }, flag: 'five_gardens.reported_camp', log: 'Reported the marrow camp. The Bough burned the village that sold to it.' },
          },
        },
        {
          text: 'Leave the camp be, and ask the Vor in the queue why they came.',
          then: {
            text: `An old Vor with a fresh bandage explains, patiently, as if to a child. The Gate stutters. The supply ships come late. The pulsar does not care. "She pays," they say. "Your Boughspeaker prays." They tell you where Old Cadence keeps the ember-seed, and that Cadence will talk more freely to someone who did not burn the queue. Behind you, the surgeon lets out a breath.`,
            effects: { flag: 'five_gardens.vor_trust', rep: { splice: 1 } },
          },
        },
      ],
    },
    {
      id: 'five_gardens.vor_graft',
      title: 'The Vor Graft',
      speaker: { name: 'Old Cadence', species: 'vor', faction: 'independent' },
      text: `Inrith's ember-seed grows in the pulsar's lash, in a garden of black glass where nothing else lives. Its keeper is a Pulsar-Drowned Vor — one of the old ones who stayed in the beam until the beam became home. Old Cadence speaks in perfectly measured pauses. Their eyes glow like coals someone keeps blowing on.

"Your ship is dying," Cadence says. They are right. Three jumps through Inrith's belts have scorched the heartwood; {sp:drevant} found brown rot behind the shield room this morning and did not want to say so.

"I can graft it. Vor marrow-culture, into the root. It will eat the radiation instead of being eaten." A pause, timed to the millisecond. "Your Council will call it modification. It is not. Every Crèche lineage once carried this. Your trees forgot. I am only reminding them. Restoration, not change."`,
      choices: [
        {
          text: 'Accept the graft.',
          then: {
            text: `Cadence works bare-handed in the root-space for six hours, humming in perfect time. When they finish, the rot has stopped and the heartwood is warm to the touch — warmer than it should be, faintly luminous along the grain. The Seedvessel feels different underfoot. Not wrong. Different. Cadence gives you the ember-seed in lead foil. "Your Boughspeaker will be angry," they say. "Tell her: so was her grandmother's grandmother, about something else."`,
            effects: { flag: ['five_gardens.graft', 'five_gardens.vow_broken'], upgrade: 'hullweave', mods: { systemResist: 0.1 }, counter: { [SEEDS]: 1 }, rep: { verdantis: -1 }, log: 'Took the Vor graft at Inrith. The heartwood glows now.' },
          },
        },
        {
          text: '(Old vow) Tend the garden, as the first vow allows: graft the dying branch.',
          req: { flag: 'five_gardens.old_vow' },
          then: {
            text: `"A garden is tended," you tell Cadence, and the moss in the floor seems to hum approval. Cadence grafts the root. The rot stops; the heartwood warms and glows. By the old words you have broken nothing. By the Council's, you have broken everything. The ember-seed comes to you in lead foil, and Cadence bows to the colony as to an elder.`,
            effects: { flag: 'five_gardens.graft', upgrade: 'hullweave', mods: { systemResist: 0.1 }, counter: { [SEEDS]: 1 }, log: 'Grafted the heartwood under the old vow at Inrith.' },
          },
        },
        {
          text: '(Drevant) Ask Ember-Hand to read the culture before anyone touches the root.',
          req: { species: 'drevant', crewNamed: 'Ember-Hand' },
          then: {
            text: `{sp:drevant} holds the culture-vial in three hands and goes very still. "This isn't old," they say quietly. "The sequence has edit-scars. Somebody made this — recently. Twenty years, maybe less." Cadence does not deny it. "I made it. From my own marrow, for my own grandchildren, when the supply ships stopped. Does that make it a lie? It will still keep your ship alive."`,
            choices: [
              {
                text: 'Accept it anyway, knowing what it is.',
                then: {
                  text: `"Good," Cadence says. "Then at least you are honest with yourself." The graft takes. The heartwood warms and glows. {sp:drevant} logs every detail of the procedure in their careful hand — not for the Council, they say. For whoever comes next and has to decide the same thing.`,
                  effects: { flag: ['five_gardens.graft', 'five_gardens.vow_broken', 'five_gardens.graft_known'], upgrade: 'hullweave', mods: { systemResist: 0.1 }, counter: { [SEEDS]: 1 }, rep: { verdantis: -1 } },
                },
              },
              {
                text: 'Refuse. Cut out the rot by hand.',
                then: {
                  text: `Cadence nods, unsurprised. It takes {sp:drevant} and {crew} a full day with pruning saws in the root-space. The heartwood bleeds sap. The ship is smaller afterwards, somehow. Cadence gives you the ember-seed anyway. "You will do this again at every star," they say. "You will cut until there is nothing left to save. I hope the vow is worth it."`,
                  effects: { flag: 'five_gardens.refused_graft', damageSystem: 'hullweave', hull: -4, counter: { [SEEDS]: 1 }, rep: { verdantis: 1 } },
                },
              },
            ],
          },
        },
        {
          text: 'Refuse. Cut out the rot by hand.',
          then: {
            text: `It takes {sp:drevant} and {crew} a full day with pruning saws in the root-space. The heartwood bleeds sap. The ship is smaller afterwards, somehow. Cadence watches without judgement and gives you the ember-seed anyway. "You will do this again at every star," they say. "You will cut until there is nothing left to save. That is the vow. I hope it is worth it."`,
            effects: { flag: 'five_gardens.refused_graft', damageSystem: 'hullweave', hull: -4, counter: { [SEEDS]: 1 }, rep: { verdantis: 1 } },
          },
        },
        {
          text: '(Vor trust) Ask Cadence what the village at the camp would want you to do.',
          req: { flag: 'five_gardens.vor_trust' },
          then: {
            text: `Cadence's pause runs long — almost two whole pulsar sweeps. "They would want you to take what keeps you alive and not apologise for it," they say. "And they would want you to remember they were not ashamed." They give you the ember-seed and a second gift: a phial of the culture, sealed in lead, to use or never use. "Your choice can wait. Rot is patient too, but not forever."`,
            effects: { counter: { [SEEDS]: 1 }, hull: -2, flag: 'five_gardens.graft_deferred', droneParts: 1 },
          },
        },
      ],
    },
    // ───────────── Sector 5 · The Outer Verge Halls ─────────────
    {
      id: 'five_gardens.vashti_hails',
      title: 'The Surgeon Hails',
      speaker: { name: 'Vashti Rel', species: 'spliced', faction: 'splice' },
      text: `The hail comes before you have even found a dock. The face on the screen is patchwork done by a master: Yssari chromatophores freckling the cheekbones, Vor-dark marrow-shadow beneath the eyes, a third hand — a slender Drevant hand — resting on the console beside the other two. She is beautiful the way a well-made tool is beautiful. She is also plainly ill; the graft-seams at her throat are red and swollen.

"Captain of the little green ship. I'm Vashti Rel. You've been following my work." She smiles. "Let's save each other time. You carry four first-seeds, or near enough. I need one complete Crèche library — a copy, nothing more. Give me a sliver of each and I stop cutting your gardens. Today. You have my word, and I have very little else left."

{sp:loam} has gone grey at the edges.`,
      choices: [
        {
          text: 'Agree. A sliver of each, and she leaves the gardens alone.',
          then: {
            text: `You shave a sliver from each seed while {sp:ferran} watches in silence. Vashti's courier takes them in a cold-box no bigger than a prayer book. "Thank you," she says, and seems to mean it. "You've just saved more of your gardens than your Boughspeaker's fleet ever will." The cuts in the seeds will heal. You are less sure about anything else.`,
            effects: { flag: 'five_gardens.vashti_deal', rep: { verdantis: -2, splice: 1 }, scrap: 30, log: "Gave Vashti Rel a copy of the seeds in exchange for her word." },
          },
        },
        {
          text: "(Promise to Fennick) Agree — if she returns Fennick's cutting first.",
          req: { flag: 'five_gardens.fennick_promise' },
          then: {
            text: `Vashti raises an eyebrow, then laughs. "The Loam elder at Low Yth. Of course." The cutting arrives by courier in a frosted jar labelled in her own slanting hand: FIRST RAIN. It stirs when you lift it, a slow uncurling, like something turning over in its sleep. You give her the slivers. "Sentimental," she says. "I like that in a pilgrim."`,
            effects: { flag: ['five_gardens.vashti_deal', 'five_gardens.fennick_returned'], rep: { verdantis: -1, splice: 1 }, log: "Traded Vashti a copy of the seeds for Fennick's cutting." },
          },
        },
        {
          text: 'Ask her what the genomes are for.',
          then: {
            text: `She laughs, and it turns into a cough. "For a body that can stand in the Outerlight and come back. The Vyrnari built something into the Crèche lines — a key, a handhold. If I can read it before the Gates close and the worlds are cut off, someone might survive what's coming." She wipes her mouth. "Your Boughspeaker wants the gardens kept as they were. They were never meant to be kept, Captain. They were meant to be *used*."`,
            choices: [
              {
                text: 'Give her the copy.',
                then: {
                  text: `"Thank you," she says, quietly this time. Her courier comes and goes. On the screen behind her you glimpse rows of cold-crates, each labelled in that same careful hand, and one marked NINE-BELOW, which she turns the camera away from a moment too late.`,
                  effects: { flag: 'five_gardens.vashti_deal', rep: { verdantis: -2, splice: 1 }, scrap: 30 },
                },
              },
              {
                text: 'Refuse her.',
                then: {
                  text: `"Then I'll take them the slow way," Vashti says, without heat. "I'm sorry. I am. I just don't have time to be sorry in any useful way." Within the hour three Hall harbours refuse you docking, and someone paints a pruning hook on the Seedvessel's flank in luminous Splice ink.`,
                  effects: { flag: 'five_gardens.refused_vashti', rep: { splice: -1 } },
                },
              },
            ],
          },
        },
        {
          text: 'Refuse her.',
          then: {
            text: `"Then I'll take them the slow way," Vashti says, without heat. "I'm sorry. I truly am. I just don't have time to be sorry in any useful way." The channel closes. Within the hour three Hall harbours refuse you docking, and someone paints a pruning hook on the Seedvessel's flank in luminous Splice ink.`,
            effects: { flag: 'five_gardens.refused_vashti', rep: { splice: -1 } },
          },
        },
      ],
    },
    {
      id: 'five_gardens.harvest_victims',
      title: 'Harvest Victims',
      text: `The Grand Suture's leftovers are dumped at a derelict clinic-barge on the edge of the Halls, where nobody is responsible for anything. The ward smells of clove-gel and old blood. Most of the beds are empty. In the last one is a child.

Eight years old, maybe nine. Sapien-born, but Vashti's work is all over them: seed-pods of foreign tissue stitched beneath the skin of both arms, each one labelled. A *jar*. She used a child as a jar, and when the samples were collected she left the jar behind. Now the grafts are failing, and the fever is climbing toward the kind that does not come down.

There is a graft-stabiliser in the barge's cabinet. It is a Splice graft. Fitting it would take ten minutes. The child is awake, and watching your face to see what you decide.

On the scope, a harvest tender is coming back for the barge.`,
      choices: [
        {
          text: 'Fit the stabiliser. Bring the child with you.',
          then: {
            text: `Ten minutes. {sp:drevant} holds the light; you hold the child's hand. The stabiliser goes in under the collarbone with a click you will hear for the rest of your life. The fever breaks within the hour. The child has no name they like, so the crew offers seeds until they choose Burr — because burrs hold on. Then the tender opens fire.`,
            effects: { flag: ['five_gardens.saved_child', 'five_gardens.vow_broken'], crew: { species: 'spliced', name: 'Burr' }, meta: 'five_gardens.child_saved', rep: { splice: 2, verdantis: -2 }, log: 'Fitted a Splice stabiliser to save a child. The vow is broken.' },
            ...TENDER,
          },
        },
        {
          text: "(Loam) Let Pellrun-Who-Remembers bridge the failing grafts with their own threads.",
          req: { species: 'loam', crewNamed: 'Pellrun-Who-Remembers' },
          then: {
            text: `{sp:loam} lays a hand on each of the child's arms and lets go of a part of themself. Fine white threads spread under the skin, binding the failing grafts the way roots bind a slope. "It is not a graft if it is me," they say. It is, and everyone in the room knows it, but the fever breaks. The child chooses the name Burr. The Loam moves slower afterwards, and does not seem to mind. Then the tender opens fire.`,
            effects: { flag: ['five_gardens.saved_child', 'five_gardens.vow_broken', 'five_gardens.loam_bridge'], crew: { species: 'spliced', name: 'Burr' }, meta: 'five_gardens.child_saved', hurtCrew: 15, rep: { verdantis: -1, splice: 1 }, log: 'A Loam bridged a Splice child\'s grafts with their own body.' },
            ...TENDER,
          },
        },
        {
          text: 'Carry the child to the nearest Hall without fitting it. Let the Splice decide.',
          random: [
            {
              weight: 1,
              text: `You wrap the child in moss-blankets and burn for the Hall at Cerrow Reach. The tender catches you halfway — but afterwards, at the Hall, surgeons meet you at the dock and take the child from your arms. "You could have fitted it yourself," one says. "We know," says another, not unkindly. "We know what you are." The child lives.`,
              effects: { rep: { splice: 1 }, flag: 'five_gardens.child_to_hall', meta: 'five_gardens.child_to_hall', log: 'Carried the jar-child to Cerrow Reach. They lived.' },
              ...TENDER,
            },
            {
              weight: 1,
              text: `You wrap the child in moss-blankets and burn for the Hall at Cerrow Reach. The tender catches you halfway. The fight costs an hour you did not have. The child dies in {crew}'s arms a jump short of the Hall, quietly, still watching your face.`,
              effects: { flag: 'five_gardens.child_died', hurtCrew: 5, log: 'The jar-child died a jump short of the Halls.' },
              ...TENDER,
            },
          ],
        },
        {
          text: 'Leave the child. The vow is the vow.',
          then: {
            text: `You leave water within reach and a blanket over the thin shoulders. The child does not cry. They have been left before. On your way out you pass {crew}, who will not look at you, and {sp:ferran}, who looks at you for a very long time. The tender's guns are already warming.`,
            effects: { flag: 'five_gardens.left_child', rep: { verdantis: 1, splice: -1 }, log: 'Left the jar-child on the clinic-barge.' },
            ...TENDER,
          },
        },
      ],
    },
    {
      id: 'five_gardens.tender_hold',
      title: 'The Cold Hold',
      text: `The *Kind Incision*'s hold is a cathedral of cold: rows of frost-white crates, each labelled in a careful, slanting hand — the same hand on every label, as if Vashti Rel insists on writing each one herself. PELLRUN-YTH. VOL-KARRAN. THOLAI. INRITH. One crate is marked NINE-BELOW, and {sp:ferran} opens it, looks inside, and closes it again without a word.

There is too much here to carry and too much to leave. Some of it was cut from the living. Some of it may be the last copy of something the Gates will never let anyone gather again.`,
      choices: [
        {
          text: "(Promise to Fennick) Search the rows for a jar marked FIRST RAIN.",
          req: { flag: 'five_gardens.fennick_promise', notFlag: 'five_gardens.fennick_returned' },
          then: {
            text: `It is in the third row, small as a fist, frosted over. When {crew} lifts it the cutting inside stirs — a slow uncurling, like something turning in its sleep. You wrap it in moss and keep it in the medbay, where it is warm. Somewhere a long way behind you, Fennick will feel it coming home.`,
            effects: { flag: 'five_gardens.fennick_returned', rep: { verdantis: 1 } },
          },
        },
        {
          text: 'Burn every crate. Nothing stolen leaves this hold.',
          then: {
            text: `You vent the hold and set the crates alight. The Nine-Below crate burns with the rest. Ten thousand years of Crèche inheritance, stolen a piece at a time, becomes a cloud of steam and ash. Some of it was cut from people who never agreed. Some of it was the only copy that will ever exist. You will never know which was which.`,
            effects: { rep: { verdantis: 2, splice: -1 }, flag: 'five_gardens.burned_hold' },
          },
        },
        {
          text: 'Take what can be sold. Someone will pay for this, and you need fuel.',
          then: {
            text: `{sp:drevant} helps you load the crates without speaking. A Black Vein broker at the edge of the Halls pays twice what you expected and asks no questions, which is how you know exactly what you have just done. {sp:ferran} spends the night in the hold, alone, with the lights off.`,
            effects: { loot: 'high', fuel: 2, rep: { verdantis: -2 }, flag: 'five_gardens.sold_harvest' },
          },
        },
      ],
    },
    // ───────────── Sector 6 · Sothan-Vell ─────────────
    {
      id: 'five_gardens.quartz_waits',
      title: 'Quartz Waits',
      speaker: { name: 'Quartz-Who-Waits', species: 'ferran', faction: 'verdantis' },
      text: `{sp:ferran} has not spoken in two days. For a Ferran this is not unusual. For a Ferran standing in the corridor outside your cabin, perfectly still, for both of those days, it is.

"I have been waiting," they say, when you finally open the door, "to see whether I would stop being angry. I have not stopped. So now I will say it." Their lattice ticks, cooling. "You swore. I heard you. I do not say the reasons were bad. I say the vow was made precisely so that good reasons would not be enough."

Down the corridor the ship is making a sound it did not make when you left Pellrun-Yth. The Ferran is asking whether you can hear it.`,
      choices: [
        {
          text: '(Burr aboard) "Burr stays. If the vow cannot hold a child, the vow is wrong."',
          req: { flag: 'five_gardens.saved_child', crewNamed: 'Burr' },
          then: {
            text: `The Ferran is silent for a long time. Then: "Perhaps it is wrong. I am four hundred years old, Captain. I have been wrong before, slowly." Down the corridor, Burr is laughing at something {crew} said. "I will stay," Quartz says, "and see which of us is wrong. One of us will have to change. Ferran are not good at that. Neither, I think, are you."`,
            effects: { flag: 'five_gardens.quartz_doubts' },
          },
        },
        {
          text: '(Burr aboard) Leave Burr with the Drevant fosterers of Sothan-Vell.',
          req: { flag: 'five_gardens.saved_child', crewNamed: 'Burr' },
          then: {
            text: `The fosterers of the Warm Vent take Burr without a single question about grafts; on Sothan-Vell they care whether a child is warm, and Burr is. Burr does not cry. Burr holds {crew}'s sleeve until the last possible second and then lets go, the way burrs don't. The vow is no less broken. It is only further away.`,
            effects: { loseCrewNamed: 'Burr', flag: 'five_gardens.burr_fostered', rep: { verdantis: 1 }, log: 'Left Burr with the fosterers of Sothan-Vell.' },
          },
        },
        {
          text: '(Rue aboard) Ask Acolyte Rue what they have written to Thale.',
          req: { flag: 'five_gardens.rue_aboard', crewNamed: 'Rue' },
          then: {
            text: `Rue goes red and then white, and hands you the letter. *Boughspeaker. The Captain broke the vow. I watched it happen and I did not stop it, because I would have done the same, and I am ashamed that I would have. I am not sure I am ashamed of the right thing.* Quartz reads it over your shoulder, slowly. "Send it," the Ferran says. "It is honest. That is the only thing about this that is."`,
            effects: { flag: 'five_gardens.rue_testifies' },
          },
        },
        {
          text: '"Once. I bent it once. It will not happen again."',
          then: {
            text: `Quartz considers this with the whole of their attention. "Once is a graft," they say at last. "Twice is a different tree." They return to their station. For the rest of the voyage the Ferran watches every choice you make the way they watch the hull for cracks — not unkindly. Carefully. As if you might, at any moment, break along a seam.`,
            effects: { flag: 'five_gardens.promised_quartz', rep: { verdantis: 1 } },
          },
        },
      ],
    },
    {
      id: 'five_gardens.ice_harvest',
      title: 'The Deep Nursery',
      text: `Sothan-Vell is a moon of black ice under a lid of cloud, lit only by the heat of the living. On your thermal scope the Drevant settlements glow like embers in a grate. One of them is being cut.

A harvester crawler is drilling through the shelf above the Deep Nursery, where the Drevant keep their egg-banks warm in geothermal vents. The drill is slow and careful. Vashti's people do not want to crack the eggs. They want the eggs.

{sp:drevant} is standing very close to the scope, all three hands flat against it, reading the heat-shapes of the nursery as if reading a face they know. "My sister's clutch is in there," they say. "Captain. Please."`,
      choices: [
        {
          text: "Strike the crawler's support ship from orbit.",
          then: {
            text: `The support ship is a heavy, patient thing, built to sit still for weeks. It was not built to be interrupted. Its captain swings it round to face you with the ponderous dignity of a cow, and opens fire with surprising accuracy.`,
            fight: { faction: 'splice', template: 'bomber', name: 'Patient Drill', strength: 1, surrender: true },
            win: {
              text: `With its ship gone, the crawler stops drilling and its crew walk out onto the ice with their hands raised. Drevant come up out of the vents in their heat-masks and lead them away, not roughly. An hour later a heat-signal blooms on the scope from the nursery: a pattern {sp:drevant} reads aloud, voice unsteady. *All warm. All warm. All warm.*`,
              effects: { flag: 'five_gardens.nursery_saved', rep: { verdantis: 1 }, loot: 'mid' },
            },
            surrender: {
              text: `The drill-master surrenders and pulls the crawler back from the shelf. "We'd have put them back," she insists. "Mostly." The Drevant take the crawler apart for parts before her crew have finished climbing out of it.`,
              effects: { flag: 'five_gardens.nursery_saved', loot: 'low' },
            },
          },
        },
        {
          text: '(Harvester trace) Ember-Hand knows that drive. Ambush the supply run instead.',
          req: { flag: 'five_gardens.suture_trace', species: 'drevant', crewNamed: 'Ember-Hand' },
          then: {
            text: `{sp:drevant} finds the warm, out-of-phase drive signature in the cloud deck within minutes. The supply tender never sees you coming. It is sitting in the cloud deck with its running lights on, its crew playing cards, a kettle visibly boiling on the bridge.`,
            fight: { faction: 'splice', template: 'freighter', name: 'Cold Courier', strength: -1, surrender: true },
            win: {
              text: `Without its supplies the crawler's crew abandon the drill before it reaches the nursery. In the tender's hold you find coolant, rations and spare Splice drone-parts — and a schedule with every stop the Grand Suture plans to make between here and Pellrun.`,
              effects: { flag: ['five_gardens.nursery_saved', 'five_gardens.suture_vector'], loot: 'high', droneParts: 2 },
            },
          },
        },
        {
          text: "(Ion) Lock the drill's power with an ion strike and let the Drevant do the rest.",
          req: { weaponFamily: 'ion' },
          then: {
            text: `One ion bolt, placed with care, and the crawler goes dark and silent on the ice. Before its crew can restart it, a hundred Drevant come up out of the vents with their heat-masks on and their three hands full of tools. By morning there is no crawler. There is a very large pile of carefully sorted parts.`,
            effects: { flag: 'five_gardens.nursery_saved', rep: { verdantis: 1 }, scrap: 20 },
          },
        },
      ],
    },
    {
      id: 'five_gardens.garden_archive',
      title: 'The Garden Archive',
      speaker: { name: 'Elder Thrum-of-the-Warm-Vent', species: 'drevant', faction: 'verdantis' },
      text: `The Drevant elders take you down. Down through the ice, past the vents, into a dark so complete your eyes invent colours to fill it. The Drevant need no light. They lead you by the hand.

At the bottom is a Vyrnari room. It is warm. It has been warm for ten thousand years. The walls are covered in what {sp:drevant} calls *writing in heat* — patterns that show only on the thermal scope — and when you raise the scope, the walls are full of bodies. Ferran lattices. Loam threads. Yssari light-organs, Vor marrow, Drevant hands. Every Crèche species drawn in layers, the way a gardener sketches a graft before making the cut.

Beneath them runs one line, repeated in every Vyrnari script the elders know:

*We made them to come after us. We made them to hold the door.*`,
      choices: [
        {
          text: 'Copy the archive for Thale. She has to see this.',
          then: {
            text: `{sp:drevant} takes the heat-patterns in their palms, one wall at a time, and presses them into the Seedvessel's heartwood. The elders allow it. "Your Boughspeaker will not thank you," says the eldest. "The bodies she guards were grafted — by the hands she worships." They give you Sothan-Vell's seed, warm and black, and a cutting of the living hull-weave their grandparents grew.`,
            effects: { codex: 'truth.2', flag: 'five_gardens.archive_carried', counter: { [SEEDS]: 1 }, augment: 'weave_seeds', log: 'Carried a copy of the Garden Archive out of Sothan-Vell.' },
          },
        },
        {
          text: 'Leave it sealed. Some truths belong to the people who live beside them.',
          then: {
            text: `The elders hum, a sound like a kettle settling. "We have kept it ten thousand years," the eldest says. "We are good at keeping." They give you Sothan-Vell's seed, warm and black, and a cutting of living hull-weave. On the way up {sp:drevant} walks with one hand on the ice wall the whole way, as if steadying it, or themself.`,
            effects: { codex: 'truth.2', flag: 'five_gardens.archive_sealed', counter: { [SEEDS]: 1 }, augment: 'weave_seeds' },
          },
        },
        {
          text: '(Loam) Ask Pellrun-Who-Remembers whether the colony has seen this before.',
          req: { species: 'loam', crewNamed: 'Pellrun-Who-Remembers' },
          then: {
            text: `{sp:loam} stands before the wall of bodies for a long time. "No," they say. "But I remember the forgetting. Four hundred years ago a Drevant delegation came up from the ice with something to show the Council. The Council came down here. They went back up and rewrote the vow within the week." Their frame creaks. "They knew, Captain. They saw this, and they made the vow *stricter*." The elders do not contradict them. You leave with the seed, the hull-weave, and the copy.`,
            effects: { codex: 'truth.2', flag: ['five_gardens.archive_carried', 'five_gardens.council_knew'], counter: { [SEEDS]: 1 }, augment: 'weave_seeds', log: 'Learned the Council of Boughs saw the Garden Archive and tightened the vow.' },
          },
        },
      ],
    },
    // ───────────── Sector 7 · The Bough Muster ─────────────
    {
      id: 'five_gardens.thale_inspects',
      title: 'The Inspection',
      speaker: { name: 'Boughspeaker Thale', species: 'sapien', faction: 'verdantis' },
      text: `Thale comes aboard herself. She walks the Seedvessel's corridors slowly, one shaking hand trailing along the walls, reading the ship the way a gardener reads a bed: by touch, by smell, by what has grown where it should not. She opens the seed-caskets one by one and holds each seed to her ear as if it might tell her where it has been.

Outside, the Bough Muster fills the sky — forty grown ships, the Root of Silence vast among them, its hull dark with four centuries of leaves. They sail for the Splice Halls tomorrow.

At the end of the inspection she stops in the medbay doorway and is quiet for a long time.

"Tell me, Captain," she says. "Tell me what you kept, and what you did not."`,
      choices: [
        {
          text: '"All of it. The vow is whole."',
          req: { notFlag: ['five_gardens.vow_broken', 'five_gardens.graft'] },
          then: {
            text: `She believes you; she has already checked. Something in her shoulders lets go. "Seedbearer," she says, testing the word, and then again, as a title: "Seedbearer. Fly at the Root's right hand tomorrow. I want them to see what a kept vow looks like." Her hand is shaking badly. She does not hide it. She seems, for a moment, almost young.`,
            effects: { flag: 'five_gardens.seedbearer', rep: { verdantis: 2 }, log: 'Thale named you Seedbearer.' },
          },
        },
        {
          text: '(Graft) "The heartwood took a Vor graft at Inrith. The ship would have died."',
          req: { flag: 'five_gardens.graft' },
          then: {
            text: `Thale lays her palm flat on the warm, faintly glowing wall and closes her eyes. "I felt it from the dock," she says. "It is very well done. That is what frightens me." She opens her eyes. "Cut it out. Tonight. My gardeners will help. The ship will be weaker, and it will be *yours* again."`,
            choices: [
              {
                text: 'Let her gardeners cut out the graft.',
                then: {
                  text: `It takes all night. Thale's gardeners are gentle and thorough, and the heartwood screams in a frequency only {sp:drevant} can hear. By dawn the glow is gone and the rot is back, a little, at the edges. "Penance," Thale says, "is supposed to cost exactly this much." She kisses the bare wood like a mother.`,
                  effects: { unflag: 'five_gardens.graft', flag: 'five_gardens.penance', damageSystem: 'hullweave', hull: -4, rep: { verdantis: 2 }, log: "Thale's gardeners cut the Vor graft from the heartwood." },
                },
              },
              {
                text: '"No. The ship lives because of it. So do we."',
                then: {
                  text: `Thale takes her hand from the wall. "Then you are no Seedbearer," she says, very gently, "and I am a fool who should have sent someone older." She leaves the seeds — she will not take what the Vyrnari made from anyone, even you — but your blessing goes with her down the ramp, and the Muster's ships turn their leaves away as you pass.`,
                  effects: { flag: 'five_gardens.cast_out', rep: { verdantis: -3 }, log: 'Refused penance. Thale cast you out.' },
                },
              },
            ],
          },
        },
        {
          text: '(Burr aboard) Bring Burr out of the medbay.',
          req: { flag: 'five_gardens.saved_child', crewNamed: 'Burr' },
          then: {
            text: `Thale looks at Burr for a long time. Burr looks back. "My child was nineteen," she says at last, to no one. "This one is nine." Then, to you: "The Root has a pruning-house. They will take the grafts out, gently. The child will be whole." {sp:drevant}, very quietly: "The grafts are holding their organs together." Thale does not look away from Burr. "Then the child will be whole in the soil."`,
            choices: [
              {
                text: 'Give Burr to the pruning-house.',
                then: {
                  text: `Burr does not fight. Burr has been handed from one adult to another all their life and knows how it goes. Thale carries them down the ramp herself, one shaking arm around them, humming something old. You do not see Burr again. The vow, Thale tells you afterwards, has been made whole. It does not feel whole.`,
                  effects: { loseCrewNamed: 'Burr', unflag: 'five_gardens.saved_child', flag: ['five_gardens.penance', 'five_gardens.burr_surrendered'], rep: { verdantis: 2 }, log: "Gave Burr to the Root's pruning-house." },
                },
              },
              {
                text: '(Rue testifies) Ask Acolyte Rue to read Thale their letter.',
                req: { flag: 'five_gardens.rue_testifies', crewNamed: 'Rue' },
                then: {
                  text: `Rue reads it aloud, voice cracking on *I am not sure I am ashamed of the right thing.* Thale listens without moving. When it is finished she stops being a Boughspeaker for the length of one breath. "Keep the child," she says. "Keep them off my ship." She leaves. Behind her, Rue is shaking, and Burr has taken Rue's hand.`,
                  effects: { flag: ['five_gardens.forgiven', 'five_gardens.thale_spared_burr'], rep: { verdantis: -1 }, log: 'Rue read their letter. Thale let Burr stay.' },
                },
              },
              {
                text: '"No. Burr stays with us."',
                then: {
                  text: `"Then you are no Seedbearer," Thale says, almost kindly, "and the child will die of your mercy instead of mine, a little later." She leaves the seeds — she will not take what the Vyrnari made from anyone — but your blessing goes with her down the ramp. Burr watches her go and asks if the old lady is sad. Yes, you tell them. Yes, she is.`,
                  effects: { flag: 'five_gardens.cast_out', rep: { verdantis: -3 }, log: 'Refused to give Burr up. Thale cast you out.' },
                },
              },
            ],
          },
        },
        {
          text: '(Nanite mercy) "We carried a Consilium ward on nanite fog. Eleven people."',
          req: { flag: 'five_gardens.nanite_mercy' },
          then: {
            text: `Thale kneels by a bare patch in the corridor moss and touches the brown edges where the fog killed it. "Eleven," she says. "And then they left the ship?" They did. She stands, knees cracking. "The moss will grow back. That one I forgive." She says it as though she is surprised to find she still can.`,
            effects: { flag: 'five_gardens.forgiven', rep: { verdantis: 1 } },
          },
        },
        {
          text: '(Vashti deal) Tell her about the copy you gave Vashti Rel.',
          req: { flag: 'five_gardens.vashti_deal' },
          random: [
            {
              weight: 1,
              text: `Thale's face does not change for a long moment. "You sold her a sliver of the gardens," she says, "to keep her knives out of the rest." She breathes out. "I would have burned her. You bought her off. I cannot say which of us was wiser. I can say which of us will be thanked." You are not cast out. You are not thanked.`,
              effects: { rep: { verdantis: -1 } },
            },
            {
              weight: 2,
              text: `"You *sold* the gardens." Thale's voice does not rise. It does not need to. "To her. To the hand that cut Fennick and jarred a child." She leaves the seeds; she will not take what the Vyrnari made from anyone. Your blessing goes with her down the ramp, and the Muster turns its leaves away as you pass.`,
              effects: { flag: 'five_gardens.cast_out', rep: { verdantis: -3 }, log: 'Thale cast you out for dealing with Vashti Rel.' },
            },
          ],
        },
        {
          text: '(Vow broken) Lie. Tell her the vow is whole.',
          req: { flag: 'five_gardens.vow_broken' },
          then: {
            text: `Thale smiles at you with great sadness. "I have been reading walls since before your parents met," she says. "I felt it from the dock." She leaves the seeds; she will not take what the Vyrnari made from anyone. She takes your blessing instead, and the Muster turns its leaves away as you pass.`,
            effects: { flag: 'five_gardens.cast_out', rep: { verdantis: -3 } },
          },
        },
        {
          text: 'Ask her to come and see the Halls before she burns them.',
          then: {
            text: `"I have seen them." Thale sits on the edge of a medbay cot; the shaking is worse when she is tired. "I went to bring my child home. There was a garden in the courtyard — real soil, real roses, grafted onto Vor rootstock so they would bloom in the radiation. My child was proud of it. They showed me every graft." She stands. "It was beautiful. That is the problem, Captain. It is always beautiful."`,
            effects: { flag: 'five_gardens.heard_thale' },
          },
        },
      ],
    },
    {
      id: 'five_gardens.thales_fleet',
      title: "Thale's Fleet",
      text: `The Bough Muster sails at dawn, which in the Garden Worlds is a colour, not a time. Forty grown ships in a slow green wedge, and at its point the Root of Silence, Thale's purifier-ark, older than most nations, fire-bloom pods ripening along its flanks.

The target is the Splice Hall at Cerrow Reach — and after it every Hall in the Outer Verge, until there is nowhere left where a body can be cut and sold.

Bough-Knight Seyr hails you from the *Thornward*. "Pilgrim. Your place is in the line." On the open channel behind her, the Hall at Cerrow Reach is broadcasting its patient census in six languages: two thousand, one hundred and forty names. Most of them have never met Vashti Rel.

Thale is listening too. She has said nothing at all.`,
      choices: [
        {
          text: 'Take your place in the line.',
          req: MAY_JOIN,
          show: true,
          then: JOIN_PURGE,
        },
        {
          text: '(Council knew) Tell Thale the Council saw the Garden Archive and tightened the vow.',
          req: { flag: 'five_gardens.council_knew' },
          then: {
            text: `You send it on a private channel: the heat-writing, the wall of bodies, the colony's memory of a Council that went down into the ice and came back up and rewrote the vow within a week. For a long time there is nothing. Then the Root of Silence's leaves shiver along its whole length, like a forest in a sudden wind.`,
            next: { id: 'five_gardens.thales_fleet.waver', text: WAVER_TEXT, then: SEYR_BREAKS },
          },
        },
        {
          text: '(Drevant) Show Thale what the Vyrnari drew beneath Sothan-Vell.',
          req: { flag: 'five_gardens.archive_carried', species: 'drevant' },
          random: [
            {
              weight: 1,
              text: `{sp:drevant} plays the heat-patterns across the Root of Silence's own sensor walls. Every Crèche body, drawn as a graft. *We made them to hold the door.* Thale's breath catches on the channel, an old woman's breath. "Then they were artists," she whispers, "and we are the canvas." The Root's leaves shiver along its whole length.`,
              next: { id: 'five_gardens.thales_fleet.archive_waver', text: WAVER_TEXT, then: SEYR_BREAKS },
            },
            {
              weight: 1,
              text: `{sp:drevant} plays the heat-patterns across the Root of Silence's sensor walls. Thale watches every one. "Then they were artists," she says at last, "and we are the canvas. And a canvas does not repaint itself, Captain. It is *kept*." The fire-bloom pods keep ripening. Seyr is waiting for your answer.`,
              choices: [
                { text: 'Take your place in the line.', req: MAY_JOIN, show: true, then: JOIN_PURGE },
                { text: 'Turn your guns on the Thornward.', then: OPPOSE_THALE },
                { text: 'Hold back and let them pass.', then: STAND_ASIDE },
              ],
            },
          ],
        },
        {
          text: '(Buyer list) Give Thale the harvesters\' buyer list. Courts, not fire.',
          req: { flag: 'five_gardens.buyer_list' },
          random: [
            {
              weight: 1,
              text: `Thale reads the list for a long time. Cerrow Reach is not on it. "Names," she says slowly. "Not a people. Names." She sends the list to the Council's advocates, and to the Consilium courts, and to the Halls themselves. Then she opens the Muster channel.`,
              next: { id: 'five_gardens.thales_fleet.list_waver', text: WAVER_TEXT, then: SEYR_BREAKS },
            },
            {
              weight: 1,
              text: `Thale reads the list for a long time. "Thank you," she says. "This is a start." She forwards it to Seyr, who adds the names to the target list beneath Cerrow Reach. The fire-bloom pods keep ripening. Seyr is waiting for your answer.`,
              choices: [
                { text: 'Take your place in the line.', req: MAY_JOIN, show: true, then: JOIN_PURGE },
                { text: 'Turn your guns on the Thornward.', then: OPPOSE_THALE },
                { text: 'Hold back and let them pass.', then: STAND_ASIDE },
              ],
            },
          ],
        },
        {
          text: '(Small Mercies) Ask Seyr how many of her farmers came home from the Hall of Small Mercies.',
          req: { meta: 'great_graft.mob_spared' },
          then: {
            text: `Seyr is silent long enough that the census on the open channel reaches the next hundred names. "All of them," she says at last. "Ninety. Burns treated, by the people we went there to prune." Along the Muster's line, gunners who were at that Hall go very still at their stations. Seyr closes the channel. The fire-bloom pods keep ripening — slower now.`,
            effects: { rep: { splice: 1 } },
            choices: [
              { text: 'Take your place in the line.', req: MAY_JOIN, show: true, then: JOIN_PURGE },
              { text: 'Turn your guns on the Thornward.', then: OPPOSE_THALE },
              { text: 'Hold back and let them pass.', then: STAND_ASIDE },
            ],
          },
        },
        {
          text: 'Turn your guns on the Thornward. Stand with the Halls.',
          then: OPPOSE_THALE,
        },
        {
          text: 'Hold back. The pilgrimage is not a war.',
          then: STAND_ASIDE,
        },
      ],
    },
    // ───────────── Sector 8 · Pellrun ─────────────
    {
      id: 'five_gardens.wild_soil',
      title: 'The Wild Soil',
      text: `Pellrun is not a garden. That is the first surprise. Pellrun-Yth, a moon away, is all terraces and clipped hedges; Pellrun itself is wild — rot and bloom, toadstool forests taller than towers, rain that never quite stops. Every breath you take here, something takes root in your lungs and dies, harmlessly, a hundred times an hour.

This is where the Loam came from. This is where the Living Hull will be planted.

{sp:loam} stands at the open airlock for a long time, breathing. Then they turn to you with an expression you have never seen on a Loam. They look young.

"They are calling me," they say. "The deep-bed. All of me that ever was. They want me to come down and be part of it again." A pause. "I could stay. After. Or now. If you would let me."`,
      choices: [
        {
          text: 'Go home. You have earned the soil.',
          then: {
            text: `{sp:loam} walks down the ramp into the rain and does not look back; Loam do not need to, because they will remember this from every angle at once. An hour later the forest around the landing site fruits in rings, white and gold. The deep-bed is saying thank you. Its spores drift in through the vents and settle in the Seedvessel's walls, and the walls drink them. You have one fewer pair of hands for what is coming.`,
            effects: { loseCrewNamed: 'Pellrun-Who-Remembers', flag: 'five_gardens.loam_home', hull: 8, mods: { crewHeal: 25 }, log: 'Pellrun-Who-Remembers went home to the deep-bed.' },
          },
        },
        {
          text: '"Stay with us until it is done."',
          then: {
            text: `"Until it is done," the Loam agrees, and closes the airlock with their own hand. That night you find them in the medbay with the seed-caskets, humming in the colony way — a sound like rain on leaves. They are not sad. Loam have waited centuries for less. But every so often they turn their head toward the forest, the way a sleeper turns toward a voice.`,
            effects: { flag: 'five_gardens.loam_stayed' },
          },
        },
        {
          text: "(Fennick's cutting) Plant Fennick's first rain at the forest's edge.",
          req: { flag: 'five_gardens.fennick_returned' },
          then: {
            text: `You bury the cutting in black soil at the edge of the toadstool forest. Within a minute it has put out threads. Within an hour the threads have found the deep-bed. Across a moon's distance, on Pellrun-Yth, an old Loam sitting in a cut orchard lifts their head and laughs. {sp:loam} watches the threads go down. "A piece of us came home," they say. "That is enough. I will stay until it is done."`,
            effects: { flag: 'five_gardens.loam_stayed', rep: { verdantis: 2 }, hull: 6, log: "Returned Fennick's first rain to Pellrun's soil." },
          },
        },
      ],
    },
    {
      id: 'five_gardens.last_harvest',
      title: 'The Last Harvest',
      text: `Vashti's advance skiffs reached Pellrun before you. You find them at the edge of the deep-bed, coring the oldest living thing on the planet: a Loam colony so vast it has no frame at all, only a mat of white thread under forty square kilometres of forest. It does not scream. It does not have the shape for screaming. Around the drill site the toadstools are going grey.

The skiff crews are frightened people with good equipment. One of them, a young Spliced with Karrukai-striped forearms, keeps saying into the comm: "It's moving. Doctor, it's *moving* —"

Somewhere above the cloud deck, the Grand Suture is coming.`,
      choices: [
        {
          text: 'Drive the skiffs off the deep-bed.',
          then: {
            text: `The skiffs' escort turns to meet you, guns warm, crew shouting at each other on an open channel they have forgotten to close. Most of what they are shouting is about the drill. Some of it is about how much Vashti is paying them, and whether it is enough.`,
            fight: { faction: 'splice', template: 'fighter', name: 'Root Probe', strength: 1, flee: true },
            win: {
              text: `The drills stop. The grey stops spreading. Over the next hour, white threads come up out of the soil around the drill holes and close them, slowly, like a hand closing over a wound. The deep-bed does not say thank you. It simply goes on being alive.`,
              effects: { flag: 'five_gardens.deepbed_saved', loot: 'mid', rep: { verdantis: 1 } },
            },
            fled: {
              text: `You pull back. The skiffs finish their cores and lift off, heavy with the oldest thing on Pellrun. Below, the grey keeps spreading for a long time before it stops.`,
            },
          },
        },
        {
          text: '(Spore) Wake the forest: fire the sporecaster into the canopy.',
          req: { weaponFamily: 'spore' },
          then: {
            text: `The sporecaster's bloom lands in the canopy and Pellrun answers. Every toadstool in a kilometre opens at once. The skiff crews come stumbling out of the trees coughing, eyes streaming, alive, their drills choked solid with living spore. The deep-bed closes over the holes. The young Spliced with the striped forearms is sitting in the mud, laughing and crying at the same time.`,
            effects: { flag: 'five_gardens.deepbed_saved', rep: { verdantis: 1, splice: 1 } },
          },
        },
        {
          text: '(Vashti deal) Hail Vashti. She gave you her word.',
          req: { flag: 'five_gardens.vashti_deal' },
          then: {
            text: `Her answer comes as text, not voice. *Your five gardens, Captain. Pellrun-Yth was one. Pellrun is not. Read the deal again.* A moment later: *I'm sorry. I am running out of time faster than you are running out of gardens.* The skiffs keep drilling. The young Spliced on the comm has stopped saying anything at all.`,
            fight: { faction: 'splice', template: 'fighter', name: 'Root Probe', strength: 1, flee: true },
            win: {
              text: `The drills stop. The deep-bed closes over the holes with white threads, slowly, like a hand over a wound. Vashti does not hail again. You think she is saving her breath.`,
              effects: { flag: 'five_gardens.deepbed_saved', loot: 'mid' },
            },
          },
        },
        {
          text: 'Pull the skiff crews out of the threads first.',
          then: {
            text: `The deep-bed is fighting back the only way it can: by growing. The drill crews are tangled to the waist. You cut them free with pruning knives while {crew} keeps the drills shut down. They surrender to you gratefully — anything rather than the threads. Their pilot gives you the Grand Suture's approach vector without being asked. "She'll come out of FTL right on top of you," he says. "She always does."`,
            effects: { flag: 'five_gardens.suture_vector', rep: { splice: 1 }, hull: -2 },
          },
        },
      ],
    },
    {
      id: 'five_gardens.thorn_pursuit',
      title: 'Thorns',
      text: `The Root of Silence is a day behind you. Its outriders are not. Two grown cutters drop out of Pellrun's cloud deck, hulls thorned like briar, and one of them is broadcasting on an open channel in Thale's own voice — a recording, made long ago, for pilgrims. *Welcome home, child of the garden. Rest. You are safe here.*

They are playing it on purpose.

{crew} turns the speaker off. Then, after a moment, turns it back on, very low. It was a kind voice once. It is hard to stop wanting to hear it.`,
      choices: [
        {
          text: 'Fight the outriders.',
          then: {
            text: `The cutters split and come at you from both sides, thorns first. They are fast, devout, and very young, and the recording never stops playing, even when their guns open up: *Rest. You are safe here.*`,
            fight: { faction: 'verdantis', template: 'fighter', name: 'Briar Psalm', strength: 1, surrender: true },
            win: {
              text: `The *Briar Psalm* goes down into the spore-forest and its companion breaks off. The recording keeps playing from the wreck for an hour after its crew are gone: *Rest. You are safe here.*`,
              effects: { loot: 'mid' },
            },
            surrender: {
              text: `The cutter's captain surrenders, weeping, and asks whether it is true that you saved Splice children at Cerrow Reach. You tell them it is. They are quiet for a while. Then they turn the recording off themselves.`,
              effects: { loot: 'low', rep: { verdantis: 1 } },
            },
          },
        },
        {
          text: '(Rue aboard) Let Acolyte Rue answer the recording.',
          req: { flag: 'five_gardens.rue_aboard', crewNamed: 'Rue' },
          random: [
            {
              weight: 1,
              text: `Rue takes the comm with both hands. "This is Acolyte Rue. I learned to read from that recording." A pause. "The Captain kept the seeds. I watched. Tell her I watched." Silence. Then the outriders peel away into the cloud, one after the other, and the recording stops mid-word.`,
              effects: { rep: { verdantis: 1 }, flag: 'five_gardens.rue_stood' },
            },
            {
              weight: 1,
              text: `Rue listens to the recording all the way through, twice. Then they say, "I have to tell her myself. In person. She deserves that." They go across to the lead outrider in a suit two sizes too big, carrying their pruning knife and a stack of letters. The cutters withdraw. Rue does not look back, because they are trying very hard not to cry.`,
              effects: { loseCrewNamed: 'Rue', flag: 'five_gardens.rue_returned', log: 'Rue went back to Thale to testify in person.' },
            },
          ],
        },
        {
          text: '(Ferran) Seal the ship in crystal and dive into the spore-canopy.',
          req: { species: 'ferran' },
          then: {
            text: `{sp:ferran} lays both palms on the hull and the hatches ring shut in crystal. You drop into Pellrun's forest at a speed that makes the Seedvessel's branches thrash. Spores swallow your heat; the toadstools swallow your shape. The outriders sweep over twice and lose you. When you finally climb out, the hull is furred white with spore and {sp:ferran} is humming.`,
            effects: { hull: -2, fuel: -1 },
          },
        },
      ],
    },
    {
      id: 'five_gardens.planting',
      title: 'The Planting',
      text: `Five holes in black, wet soil at the edge of Pellrun's oldest forest. The seeds go in one by one — as many as you kept: Pellrun-Yth's fist-heavy kernel, Vol-Karran's geode, Tholai's tide-seed still damp after all these jumps, Inrith's ember in its lead foil, Sothan-Vell's warm black pip.

The first root comes up out of the soil before you have filled the last hole. It is as thick as your wrist, and it is reaching for the Seedvessel.

{crew} says, very quietly, "It wants to feed. It wants the ship." Then the sensors light up, because you were never going to be allowed to finish this alone.`,
      choices: [
        {
          text: 'Let it drink. Feed the Living Hull from the Seedvessel.',
          then: {
            text: `Roots climb the landing struts and push into the heartwood. The Seedvessel shudders — and then its hull knits tighter, thicker, as if the new ship is armouring the old one while it grows. You lift off trailing roots like a comet's tail.`,
            effects: { hull: 10 },
          },
        },
        {
          text: '(Graft) Open the grafted heartwood and let the radiation-eater feed it.',
          req: { flag: 'five_gardens.graft' },
          then: {
            text: `The Vor culture in the heartwood flares as the root touches it, and the light runs down into the soil like water. The new hull drinks it. Across the Seedvessel the shields hum louder, and the walls glow along the grain. The Living Hull will be born grafted. You decided that at Inrith. Now it is decided for good.`,
            effects: { hull: 6, mods: { shieldRecharge: 15 } },
          },
        },
        {
          text: "(Cadence's phial) Pour the Vor culture into the root after all.",
          req: { flag: 'five_gardens.graft_deferred' },
          then: {
            text: `You break the lead seal. The culture is warm in your hand, faintly luminous, and it smells like Inrith — hot metal and something sweet. You pour it over the root. The root drinks, and glows, and grows twice as fast. The vow breaks very quietly, in the rain, with only your crew to see.`,
            effects: { flag: ['five_gardens.graft', 'five_gardens.vow_broken'], hull: 8, mods: { shieldRecharge: 15 }, log: "Poured Cadence's culture into the Living Hull's first root." },
          },
        },
        {
          text: '(Loam) Ask the Loam to sing to the root.',
          req: { species: 'loam' },
          then: {
            text: `{sp:loam} kneels in the mud and hums the colony song, the one like rain on leaves. The root stops reaching for the ship and turns toward the sound instead. Under the forest, something enormous hums back. When you lift off, the deep-bed's song is still in the walls, and your crew work faster with it in their ears.`,
            effects: { mods: { repairSpeed: 30 }, hull: 4 },
          },
        },
        {
          text: '(Approach vector) You know exactly where the Grand Suture will come out of FTL.',
          req: { flag: 'five_gardens.suture_vector', notFlag: 'five_gardens.opposed_thale' },
          then: {
            text: `You leave the root and take the Seedvessel up to the exact point the drill crew gave you, guns charged, and wait. When the Grand Suture drops out of FTL, it drops out directly in front of you. Vashti Rel has time to say one word. It is not polite.`,
            effects: { mods: { preCharge: 0.6 } },
          },
        },
        {
          text: 'Leave the root. Get into the sky.',
          then: {
            text: `You pull the struts free of the reaching root and climb. Below, the five seeds sit in the rain, alone, doing what seeds do. Whatever happens up here, they will keep growing for a while. Possibly for ten thousand years.`,
          },
        },
      ],
    },
  ],
  endings: [
    {
      id: 'root_and_ash',
      title: 'Root and Ash',
      req: { flag: 'five_gardens.joined_purge' },
      tone: 'dark',
      meta: ['five_gardens.halls_burned'],
      text: [
        `The Living Hull grows on Pellrun in a ring of burned forest, where the Grand Suture came down in pieces. It will take forty years to finish. The Council of Boughs names it *Unbroken* and sends you its first leaf, pressed flat, in a letter sealed with Thale's thorn.`,
        `Cerrow Reach burned for nine days. The Muster burned four more Halls after it, then eleven, and by the end of the season there was no clinic left in the Outer Verge that would admit to the name. The surgeons went underground. The patients went wherever patients go when the clinic is ash. Thale called it a pruning. The Consilium called it a massacre and did nothing. The Splice did not call it anything. They were busy counting.`,
        `Vashti Rel's library burned with her ship. Somewhere in that fire were the only copies of things the Gates will never let anyone gather again. You tell yourself they were stolen. They were. You tell yourself that is the end of the argument. Some nights it is.`,
        `The vow holds on the Seedvessel, absolute and clean. You keep it every day. Some nights you walk the corridors with your palm on the walls, the way your Drevant engineer used to before they left, and the heartwood is warm, and whole. You try to remember what that was supposed to feel like.`,
      ],
    },
    {
      id: 'grafted_garden',
      title: 'The Grafted Garden',
      req: { any: [{ flag: 'five_gardens.saved_child' }, { flag: 'five_gardens.graft' }] },
      tone: 'bittersweet',
      meta: ['five_gardens.grafted'],
      text: [
        `The Living Hull comes up out of Pellrun's soil wrong. That is the word the Council's gardeners use when they come to inspect it: *wrong.* Its heartwood glows faintly along the grain. Its roots took something from the Seedvessel that the Seedvessel had taken from somewhere else, and instead of rejecting it, the new hull grew around it, the way a tree grows around a fence.`,
        `The Council strips your blessing. You expected that. What you did not expect was the pilgrims. They come anyway — first a few, then hundreds. Verdantis with illnesses they were told not to treat. Parents of children with failing hearts. An old Loam who wants to know what the vow said before the Council revised it, and who laughs until their frame shakes when someone finally tells them.`,
        `They call themselves the Tended. The Council calls them a heresy. The heresy grows slowly, the way gardens do, and it does not burn anything. The pilgrims sing about the Seedvessel's graft — a Vor's marrow in the heartwood, or a Splice child's stitches in the crew; the songs disagree, as songs do, and you never correct them.`,
        `On the Living Hull's first leaf someone carves a line that nobody will admit to writing: *A garden is not a museum.* The Council has it sanded off. It grows back.`,
      ],
    },
    {
      id: 'bough_breaks',
      title: 'When the Bough Breaks',
      req: { flag: 'five_gardens.opposed_thale' },
      tone: 'bittersweet',
      meta: ['five_gardens.thale_fallen'],
      text: [
        `The Root of Silence came down on Pellrun in the rain, and it did not get up again. Its four centuries of leaves smouldered in the toadstool forest for a week. When the fires were out, the Loam of the deep-bed sent their white threads up into the wreck — slowly, patiently — and began to take it back.`,
        `Thale was found in the Root's heart-chamber, alive, both hands shaking. She would not let your medics touch her. Her own people carried her to Pellrun-Yth, and the Council of Boughs sat for forty days, and at the end of it the Verdantis were two peoples: those who sailed with the Muster, and those who did not.`,
        `You kept the vow. Nothing was grafted; nothing was made. You also broke a Boughspeaker's fleet over the Splice Halls, and half the Verdantis will never forgive you for either. The Halls send a gift to Pellrun-Yth: a crate of medicines, unopened, with a note — *for whoever wants them.* The Council does not reply. Some of the crates come back empty.`,
      ],
    },
    {
      id: 'unpruned',
      title: 'Unpruned',
      req: { notFlag: 'five_gardens.vow_broken', counter: { [SEEDS]: 4 } },
      tone: 'triumph',
      meta: ['five_gardens.unpruned'],
      text: [
        `Vashti Rel is pulled from the Grand Suture's wreck with her grafts failing one by one. She asks for a stabiliser. You do not carry any. She dies in your medbay on a bed of moss, talking about keys and doors and how little time there is, and at the very end she asks what the seeds smell like. Somebody tells her. She seems satisfied.`,
        `The Living Hull grows on Pellrun from five clean seeds, exactly as the Vyrnari shaped them. It is the most beautiful thing you have ever seen. Pilgrims weep at its roots. The Council of Boughs names it *Unpruned*, because nothing was cut from it and nothing was added, and it is the first such hull in four hundred years.`,
        `The Muster's business at Cerrow Reach is the Council's shame or the Council's glory, depending on who is telling it. The Seedvessel's guns were not part of it, and you have stopped apologising for that, or explaining it. You kept the vow. You kept it when it was easy and when it cost you, and the hull growing on Pellrun is proof that it could be done.`,
        `Whether it *should* have been done is a question you will be asked for the rest of your life. On good days you have an answer.`,
      ],
    },
    {
      id: 'seed_returns',
      title: 'The Seed Returns',
      tone: 'bittersweet',
      text: [
        `The Living Hull grows on Pellrun from what you carried home — fewer seeds than Thale hoped, or more compromises than she would have allowed, or both. It grows crooked. It grows slowly. It grows.`,
        `The Council of Boughs receives your account of the pilgrimage in silence and files it with the others. There have been Five Keys pilgrimages before. Most of them came back with less than they left with. Yours is not the worst. It is not the best. It is, the archivist tells you kindly, extremely typical.`,
        `You stay on Pellrun for a season, watching the hull put out its first true leaves. The Gates keep failing. The Splice keep cutting. The Muster keeps arguing about fire. And the thing you planted in the rain keeps growing, indifferent to all of it — the way the Vyrnari's gardens grew for ten thousand years after the Vyrnari were gone.`,
      ],
    },
  ],
};

export default campaign;
