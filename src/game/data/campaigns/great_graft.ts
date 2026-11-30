import type { CampaignDef, ChoiceDef, Outcome } from '../../types';

// The Great Graft — Patchwork (Splice). Mirror of five_gardens: there, Thale
// is the patron and Vashti Rel the harvester; here, Thale is the purifier and
// Vashti is Mosaic's former mentor. Mosaic is Thale's estranged child.
//
// Shared with five_gardens: the Bough Muster sails on Cerrow Reach; Bough-
// Knight Seyr commands the Thornward; Quilt reads the Reach's patient census
// on the open channel; Vashti's Crèche library is the one she cut from the
// five gardens. Cross-voyage nods key off five_gardens.* meta flags.

const SAMPLES = 'great_graft.samples';

/** The Hall's founding question, asked in sector 1 (shared by several routes into it). */
const CHARTER: ChoiceDef[] = [
  {
    text: "Swear the Hall's charter: no sample without a name and a yes.",
    then: {
      text: `Corr hands you the charter, a single page worn soft from being read aloud. *Every donor named. Every donor asked. Every donor free to say no, and to change their mind.* Quilt copies it into the front of their notebook. "We'll be slow," Suture says. "Slow is a kind of honest," says Corr, and Mosaic, very quietly, says nothing at all.`,
      effects: { flag: 'great_graft.charter', rep: { splice: 1 }, log: "Swore the Hall of Open Doors' consent charter." },
    },
  },
  {
    text: '"The Gates are failing faster than the charter can keep up. We do what it takes."',
    then: {
      text: `Corr does not argue; she has had this argument before, with the woman who wrote the list. "Then write down what it takes," she says. "All of it. So whoever comes after you knows the price." Quilt opens their notebook to a fresh page and labels it, in careful capitals, COST. Suture grins. Mosaic does not.`,
      effects: { flag: 'great_graft.whatever_it_takes', log: 'Told the Hall you would do whatever it takes.' },
    },
  },
];

// ── Sector 5: Vashti's offer, aboard the Grand Suture ──

const JOIN_VASHTI: Outcome = {
  text: `Mosaic says nothing for a long time. Then: "Show me the Nine-Below notes." Vashti does, and Mosaic reads every page with their ungrafted hands flat on the table. "Fine," they say at last, in a voice you don't recognise. "Fine." Vashti's drones begin loading her library into Patchwork's vats. Quilt walks out of the theatre and does not come back until you undock.`,
  effects: { flag: 'great_graft.joined_vashti', counter: { [SAMPLES]: 3 }, rep: { splice: -2 }, log: 'Joined Vashti Rel. Her library is in your vats.' },
};

const STEAL_RESEARCH: Outcome = {
  text: `Mosaic keeps her talking — about the old days, the Hall, the first graft she ever let them cut — while Suture's slate drinks her archive through a maintenance port behind the cold-crates. It takes eleven minutes. Vashti notices at minute ten. She doesn't shout. She just looks at Mosaic with enormous, exhausted pride and says, "There you are." Then her escort powers up.`,
  effects: { flag: 'great_graft.stole_research', counter: { [SAMPLES]: 3 }, log: "Stole Vashti Rel's research from the Grand Suture." },
  fight: { faction: 'splice', template: 'cruiser', name: 'Lancet', strength: 1 },
  win: {
    text: `The *Lancet* falls behind, venting, and the Grand Suture does not follow — not yet. Vashti's voice comes once on Mosaic's private channel: "Keep it cold, little one. I'll be along for it." In the vat room, three lines of the graft list are suddenly filled in, in her slanting hand.`,
    effects: { loot: 'mid' },
  },
  fled: {
    text: `You run with the archive and the *Lancet*'s guns at your back. Vashti doesn't chase. She doesn't need to. Everyone in the Exchange knows where the Halls are, and Vashti has never once in her life lost track of something she wanted back.`,
  },
};

const WALK_AWAY: Outcome = {
  text: `You walk out of the theatre. Behind you Vashti laughs, softly, and coughs. "You'll be back," she calls after Mosaic. "Or you won't, and then it won't matter." In the airlock Mosaic leans against the wall with both hands over their face. When they take them away they look ten years younger, or ten years older. It is hard to tell.`,
  effects: { flag: 'great_graft.walked_away', rep: { splice: 1 } },
};

const VASHTI_CHOICES: ChoiceDef[] = [
  { text: 'Join her.', then: JOIN_VASHTI },
  { text: 'Keep her talking while Suture copies her archive.', then: STEAL_RESEARCH },
  { text: 'Walk away.', then: WALK_AWAY },
];

// ── Sector 7: the Muster's vanguard hits the outer wards of Cerrow Reach ──

const HOLD_WARDS: Outcome = {
  text: `You put Patchwork across the wards' docking ring and tell Corr to keep the vats running. The *Thornward* comes in thorns-first, fire-bloom pods ripening, and Bough-Knight Seyr recites the vow on the open channel over the top of Quilt's list — two voices at once, one reading the living, one reading the law.`,
  effects: { flag: 'great_graft.held' },
  fight: { faction: 'verdantis', template: 'cruiser', name: 'Thornward', strength: 3 },
  win: {
    text: `The *Thornward* drops out of the line burning, and the Muster's wedge slows to see what it has lost. In the wards the vats are still running. Three fire-pods got through before you broke her; one ward is ash. Quilt reads the names of its dead last of all, slowly, and does not skip a single one.`,
    effects: { loot: 'mid', rep: { verdantis: -2, splice: 2 }, log: 'Held the outer wards of Cerrow Reach against the Thornward.' },
  },
  fled: {
    text: `You break off. Behind you the fire-pods open over the wards, and the open channel fills with a sound Quilt will not describe afterwards. Most of the patients die in their beds. The ones who live will not forgive the ship that ran.`,
    effects: { unflag: 'great_graft.held', rep: { splice: -3 } },
  },
};

const EVACUATE_WARDS: Outcome = {
  text: `You tell Corr to empty the wards. Two hours: every shuttle, barge and gurney-sled the Reach owns, streaming inward toward the Hall of Open Doors, and Patchwork weaving between them and the *Thornward*, drawing fire. Seyr is not interested in shuttles. She is interested in you.`,
  effects: { flag: 'great_graft.evacuated' },
  fight: { faction: 'verdantis', template: 'cruiser', name: 'Thornward', strength: 2, surrender: true },
  win: {
    text: `Every shuttle reaches the Hall of Open Doors. Behind you the empty wards burn — eleven years of murals, the moss-walls, a fountain of glowing fish — and nobody is inside. Quilt keeps reading until the last name docks, then sets the comm down and sleeps for the first time in three days.`,
    effects: { loot: 'mid', rep: { splice: 3, verdantis: -1 }, log: 'Evacuated the outer wards. They burned empty.' },
  },
  surrender: {
    text: `Seyr strikes her colours with her own hand. "Spared by abominations," she says. "The Boughspeaker will want to hear that." She withdraws to the Muster, and the last shuttles dock in silence. The wards burn behind them, empty.`,
    effects: { rep: { splice: 3 }, log: 'Evacuated the outer wards. Seyr surrendered to you.' },
  },
  fled: {
    text: `You run for the inner Hall with the shuttles. Not all of them make it. Quilt reads the names of the ones that didn't in a voice gone flat as glass.`,
    effects: { rep: { splice: -1 } },
  },
};

const campaign: CampaignDef = {
  id: 'great_graft',
  ship: 'patchwork',
  title: 'The Great Graft',
  tagline: 'Build a body that can survive the light — and decide whose bodies it is built from.',
  faction: 'splice',
  difficulty: 3,
  themes: 'What is a person? The Splice freedom to remake the body, against consent, against the Verdantis purge, and against the light at the end of the Gates.',
  intro: [
    `Patchwork was assembled in the Splice Halls from six wrecks, and you can still read their names under the paint: a Consilium tug, a Drift ark's lifeboat, two Black Vein runners, a Verge courier and something nobody has identified. The Halls believe a body is a draft. So, apparently, is a ship.`,
    `The Gates are failing, and something comes through the failing ones: a light that falls the wrong way. Crews that meet it come back intact and empty, or do not come back. The Halls of Cerrow Reach have decided that someone must change faster than the galaxy breaks. They call it the Great Graft — a body that can survive the Outerlight's touch — and they need eight samples, from across the galaxy, to build it.`,
    `Your crew are Spliced. Mosaic, the lead surgeon, has been remaking their body for twenty years and has never once grafted their own hands. Suture used to run cargo in the Veins and still prices everything by reflex. Quilt took their first graft eight months ago and keeps a notebook with the name of everyone who has ever given the Halls a piece of themselves.`,
    `Two people stand in your way. Boughspeaker Thale of the Verdantis is gathering a Muster of grown ships to burn the Halls for what they do to bodies. And Vashti Rel — who wrote the graft list, who taught Mosaic everything, who left the Halls with a hold full of things nobody gave her permission to take — has the research the Halls never finished. Both of them, in their own ways, believe they are saving people. Usually, they are.`,
  ],
  rules: {
    hunters: 'verdantis',
    startRep: { splice: 3, verdantis: -5 },
  },
  sectors: [
    {
      name: 'Cerrow Reach',
      types: ['splice_halls'],
      beats: [
        { event: 'great_graft.open_doors', place: 'near' },
        { event: 'great_graft.first_sample', place: 'exit' },
      ],
    },
    {
      name: 'Vol-Karran',
      types: ['creche_worlds'],
      beats: [
        { event: 'great_graft.green_customs', place: 'near' },
        { event: 'great_graft.ferran_lattice', place: 'exit' },
      ],
    },
    {
      name: 'The Veins',
      types: ['blackvein_veins'],
      beats: [
        { event: 'great_graft.repossession', place: 'mid' },
        { event: 'great_graft.cheap_samples', place: 'exit' },
      ],
    },
    {
      name: 'The Hall of Small Mercies',
      types: ['splice_halls'],
      beats: [
        { event: 'great_graft.small_mercies', place: 'near' },
        { event: 'great_graft.the_mob', place: 'exit' },
      ],
    },
    {
      name: 'The Shadow Exchange',
      types: ['andrachen_shadow'],
      beats: [
        { event: 'great_graft.auction', place: 'near' },
        { event: 'great_graft.vashti', place: 'exit' },
      ],
    },
    {
      name: 'The Rift',
      types: ['outerlight_rift'],
      beats: [
        { event: 'great_graft.tally_leaves', place: 'near', req: { flag: 'great_graft.joined_vashti', crewNamed: 'Tally' } },
        { event: 'great_graft.hushed_ship', place: 'mid' },
        { event: 'great_graft.the_trial', place: 'exit' },
      ],
    },
    {
      name: 'The Cerrow Approaches',
      types: ['splice_halls'],
      beats: [
        { event: 'great_graft.choir_refuge', place: 'near' },
        { event: 'great_graft.purifier_comes', place: 'exit' },
      ],
    },
    {
      name: 'The Hall of Open Doors',
      types: ['splice_halls'],
      beats: [
        { event: 'great_graft.last_night', place: 'near' },
        { event: 'great_graft.pruning_teams', place: 'mid', req: { notFlag: 'great_graft.stole_research' } },
        { event: 'great_graft.vashti_returns', place: 'mid', req: { flag: 'great_graft.stole_research' } },
      ],
    },
  ],
  finale: {
    preEvent: 'great_graft.graft_table',
    bosses: [
      {
        req: { flag: 'great_graft.stole_research' },
        boss: 'grand_suture',
        intro: `The Grand Suture comes out of FTL above the Hall of Open Doors with every drone bay open. Vashti Rel wants her work back, and she wants it from the student who took it — before her body finishes failing around her.`,
      },
      {
        boss: 'root_of_silence',
        intro: `The Root of Silence fills the sky over Cerrow Reach, four centuries of leaves, fire-bloom pods split and ready. Boughspeaker Thale has come to burn the Hall of Open Doors clean, and to bring her child home in whatever shape is left.`,
      },
    ],
  },
  events: [
    // ───────────── Sector 1 · Cerrow Reach ─────────────
    {
      id: 'great_graft.open_doors',
      title: 'The Hall of Open Doors',
      speaker: { name: 'Surgeon-Elder Abiah Corr', species: 'spliced', faction: 'splice' },
      text: `The Hall of Open Doors has no doors. That is its first rule and its oldest: anyone may walk in, at any hour, and ask to be changed — or changed back. Its corridors are living art: a moss-wall threaded with Yssari light, a fountain where Vor-marrow fish glow in the leak from a cracked reactor shield someone decided to keep.

Surgeon-Elder Abiah Corr unrolls the graft list on the table between you. Eight lines. Ferran lattice. Vor marrow. Yssari chromatophores. Loam thread. Drevant field-organs. Halene skin. Choir hearing. The eighth line is blank except for four words in a slanting hand: *whatever the light leaves.*

Mosaic goes very still. "That's her handwriting. Vashti wrote this list." Corr does not deny it. "She wrote it here, before she left us. The Halls never finished it. Now we have to."`,
      choices: [
        ...CHARTER,
        {
          text: 'Ask Mosaic about Vashti before you decide anything.',
          then: {
            text: `Mosaic is quiet for a while. "Twelve years. She took me in at nineteen, when I came to the Halls with nothing but a body my mother called sacred. My lungs are her work. Half my spine." Yssari light flushes violet along their collarbones. "Then she came back from a station called Nine-Below with a hold full of *stock*, and I got off at the next port." Corr waits. The list waits.`,
            effects: { flag: 'great_graft.heard_mosaic' },
            choices: CHARTER,
          },
        },
        {
          text: '(Seed-stitched child) Ask Corr about the child a grown pilgrim-ship carried in.',
          req: { meta: 'five_gardens.child_to_hall' },
          then: {
            text: `Corr's face softens. "You heard about that? A Verdantis pilgrim-ship, of all things, with leaves on its hull, carrying one of Vashti's jars wrapped in moss-blankets. The captain wouldn't fit the stabiliser — wouldn't, or couldn't. We did." She nods toward the east ward. "They're learning to read. They want to be a gardener." She turns back to the list. "So. Will you finish this, and how?"`,
            choices: CHARTER,
          },
        },
      ],
    },
    {
      id: 'great_graft.first_sample',
      title: 'First Sample',
      speaker: { name: 'Ilvane Aud', species: 'halene', faction: 'independent' },
      text: `The first donor on the list is waiting in the Hall's quiet ward: Ilvane Aud, a Halene, two hundred years old and nearly translucent with it. Halene skin turns starlight into current; hers has been feeding the ward's lamps all week. She is dying, gently, and she wants the Graft to have her skin when she is done with it.

Her family does not. They stand at the foot of the bed in silver mourning-cloth — a granddaughter, two great-grandsons — and the granddaughter's voice is very calm. "Halene go back to the light whole. That is the rite. You cannot give her to the light in pieces."

"I can," says Ilvane, "and I'm going to." She looks at you. "Unless the Captain is a coward."`,
      choices: [
        {
          text: 'Honour her consent. Take the sample when the time comes.',
          then: {
            text: `Ilvane dies three days later mid-sentence, laughing at something Suture said. Mosaic takes the sample with their own hands — the only ungrafted part of them, Sapien and steady. The family leaves without a word. At the door the granddaughter stops in front of Mosaic and says, "I hope it's worth it," and means it as a curse and a prayer at once.`,
            effects: { counter: { [SAMPLES]: 1 }, flag: 'great_graft.aud_grief', rep: { splice: 1 } },
          },
        },
        {
          text: '(Clone Vat) Offer the family a body for the rite: grow Ilvane a second one.',
          req: { system: 'clonebay' },
          random: [
            {
              weight: 1,
              text: `The granddaughter stares at you, then at the vat, then at her grandmother. "The rite needs a body," she says slowly. "Not — her." Ilvane laughs until she coughs. They grow the copy in four days: blank-eyed, breathing, Ilvane's face without Ilvane in it. The family carry it home to the light. They take the real Ilvane's sample to the Graft themselves.`,
              effects: { counter: { [SAMPLES]: 1 }, flag: 'great_graft.aud_clone', rep: { splice: 1 }, log: 'Grew a body for a Halene rite so the original could be given to the Graft.' },
            },
            {
              weight: 1,
              text: `The granddaughter slaps you, very precisely, across the face. "You would give us a doll and call it our grandmother." Ilvane, from the bed: "That's my girl." She dies two days later, and the sample is taken as she asked, and her family never speak to the Halls again. Quilt writes both names in the notebook: hers, and the granddaughter's.`,
              effects: { counter: { [SAMPLES]: 1 }, flag: 'great_graft.aud_grief' },
            },
          ],
        },
        {
          text: 'Ask Ilvane to make peace with her family first. It may cost you the sample.',
          random: [
            {
              weight: 2,
              text: `It takes two of her last three days. There is shouting, and then crying, and then a very long silence. In the end the granddaughter consents — not to the sample, to her grandmother. "Fine. Give her back to the light in whatever shape she likes." Ilvane dies holding her hand. The sample is taken with the whole family in the room.`,
              effects: { counter: { [SAMPLES]: 1 }, flag: 'great_graft.aud_blessing', rep: { splice: 2 } },
            },
            {
              weight: 1,
              text: `Ilvane dies on the second night, before the family has finished arguing. By Halene law the body is theirs now, and they carry it home to the light whole. They are not cruel about it. They thank you for trying. Quilt writes Ilvane's name in the notebook anyway, with a small mark beside it that means *she said yes.*`,
              effects: { rep: { splice: 1 } },
            },
          ],
        },
        {
          text: "Decline. One sample isn't worth a family's grief.",
          then: {
            text: `Ilvane is furious, in the thin, bright way of the very old. "Two hundred years," she says, "and I still don't get to decide what happens to me." Her family carry her home whole a week later. Mosaic doesn't argue with you. Quilt writes her name in the notebook with the mark that means *she said yes*, and underlines it twice.`,
            effects: { flag: 'great_graft.declined_aud' },
          },
        },
      ],
    },
    // ───────────── Sector 2 · Vol-Karran ─────────────
    {
      id: 'great_graft.green_customs',
      title: 'Green Customs',
      speaker: { name: 'Warden-Gardener Hollis', species: 'sapien', faction: 'verdantis' },
      text: `Vol-Karran is Verdantis-tended, and the Verdantis do not like what you are. A grown picket-ship hangs over the only safe descent corridor, hull bristling with thorn-arrays, and its warden's hail is polite and absolute.

"Splice vessel. Your crew will not set foot on a Crèche World. You may hold orbit twelve hours to refuel, under watch, and then you will go."

Behind the warden, on the picket's bridge, a Ferran child is pressed against a viewport, staring at Patchwork with open fascination. The warden notices you noticing and closes the shutter.

Suture is already pricing a fight. Quilt is already writing down the picket's name. Mosaic is looking past all of it, at the planet.`,
      choices: [
        {
          text: 'Hold orbit, under watch, as they ask.',
          then: {
            text: `Twelve hours of thorn-arrays tracking every move you make. Near the end, a Ferran shuttle comes up to "deliver fuel," and the old Ferran flying it slips a crystal chip into the fuel manifest without a word. On it, etched in tiny careful lines: *Come to the Shedding Deep. I want to talk. — Feldspar-Who-Counts.*`,
            effects: { fuel: 1, flag: 'great_graft.feldspar_invite' },
          },
        },
        {
          text: 'Slip down through the storm-belt, under their sensors.',
          random: [
            {
              weight: 1,
              text: `Vol-Karran's storms are thick enough to hide a moon. Suture flies them like a smuggler, which they were, and Patchwork's six old hulls groan in six different keys. You come out under the cloud deck with the picket none the wiser and the hull scraped raw.`,
              effects: { hull: -3 },
            },
            {
              weight: 1,
              text: `Halfway down the storm-belt the picket's thorn-arrays find you. The warden's voice is no longer polite. "You were warned, abomination." The picket dives after you into the storm, thorn-arrays crackling with static, and Suture swears in four languages at once.`,
              fight: { faction: 'verdantis', template: 'gunship', name: 'Watchful Bough', strength: 0, surrender: true },
              win: { text: `The *Watchful Bough* limps back to orbit trailing sap. Nobody on Vol-Karran will forget that a Splice ship fired on a Verdantis warden. Suture is very pleased. Quilt writes down the names of the picket's injured, as best they can get them.`, effects: { loot: 'low', rep: { verdantis: -1 } } },
            },
          ],
        },
        {
          text: "Fight the picket. You didn't come this far to be scanned.",
          then: {
            text: `Suture opens the gun ports before you have finished the order. The warden sighs on the open channel, as if this is what they expected all along, and brings the thorn-arrays to bear.`,
            fight: { faction: 'verdantis', template: 'gunship', name: 'Watchful Bough', strength: 0, surrender: true },
            win: {
              text: `The picket breaks off, sap boiling from a dozen wounds in its grown hull. The descent corridor is open. On the open channel, Vol-Karran's Verdantis enclaves are already telling each other what the Splice did at their door.`,
              effects: { loot: 'mid', rep: { verdantis: -2 }, flag: 'great_graft.fought_picket' },
            },
            surrender: {
              text: `The warden surrenders the corridor rather than lose the ship. "Go down, then," they say. "See how welcome you are." The Ferran child is back at the viewport, waving with both hands, until an adult pulls them away.`,
              effects: { loot: 'low', rep: { verdantis: -1 } },
            },
          },
        },
      ],
    },
    {
      id: 'great_graft.ferran_lattice',
      title: 'The Shedding Deep',
      speaker: { name: 'Feldspar-Who-Counts', species: 'ferran', faction: 'verdantis' },
      text: `The Shedding Deep is where the Ferran of Vol-Karran come to grow old. As a Ferran ages, their lattice sheds thin slivers of crystal that drift down through the dense air and settle in the Deep like snow. Ten thousand years of it. The floor of the Deep is a cathedral of shed lattice, sacred and silent and absolutely full of the sample you need.

Feldspar-Who-Counts meets you at its edge, so old their facets have gone milky. "You may have lattice. I will grow you a living shard myself. But I want something." Behind them stands their apprentice, young and bright-faceted and trembling: Tourmaline-Who-Leaves. "Take them with you. They want to see the galaxy before it closes. Here, they will only ever be allowed to wait."

High above the Deep, the Verdantis picket is circling lower.`,
      choices: [
        {
          text: 'Accept. Take the living shard, and Tourmaline with it.',
          then: {
            text: `Feldspar grows the shard over an hour, humming, and presses it into Mosaic's ungrafted hands. Tourmaline steps aboard Patchwork with a single bag of polished stones and turns in a slow circle in the hold, overwhelmed. Then the picket sees a Ferran board a Splice ship, and its thorn-arrays light up.`,
            effects: { counter: { [SAMPLES]: 1 }, crew: { species: 'ferran', name: 'Tourmaline-Who-Leaves' }, flag: 'great_graft.ferran_promise' },
            fight: { faction: 'verdantis', template: 'gunship', name: 'Watchful Bough', strength: 1, flee: true },
            win: { text: `The picket falls back toward orbit and does not come again. Tourmaline watches it go through a viewport with both hands flat on the glass, the way the Ferran child did. "They will say you stole me," they say. "Let them. I left."`, effects: { loot: 'low', rep: { verdantis: -1 } } },
          },
        },
        {
          text: '(Drones) Send a drone down into the Deep to gather shed slivers. No one need know.',
          req: { system: 'drones' },
          then: {
            text: `The drone noses through ten thousand years of shed lattice and comes back with a whole crop. Feldspar watches it rise from the Deep. "The shed is the dead's," they say. "You did not ask them." "They're dead," says Suture. "Yes," says Feldspar. "That is why you should have asked us." They walk away. Tourmaline stays at the edge of the Deep, watching you leave.`,
            effects: { counter: { [SAMPLES]: 1 }, flag: 'great_graft.shed_taken', rep: { verdantis: -1 } },
          },
        },
        {
          text: "Buy lattice from the deep-miners at the rim. It's cut from a dead pilgrim; it's cheap.",
          req: { scrap: 15 },
          then: {
            text: `The miners have a whole Ferran in their hold, broken in a rockfall years ago, and they sell you a slab of lattice like a cut of meat. Quick, clean, no picket. Quilt asks the pilgrim's name. The miners don't know. Quilt writes *Unknown, Vol-Karran, crushed* and stares at it for a long time.`,
            effects: { counter: { [SAMPLES]: 1 }, scrap: -15, flag: 'great_graft.corpse_lattice' },
          },
        },
        {
          text: "(Feldspar's invitation) Show them the crystal chip. You came because they asked.",
          req: { flag: 'great_graft.feldspar_invite' },
          then: {
            text: `Feldspar turns the chip over in their milky fingers. "You waited twelve hours under thorns to come when you were called," they say. "That is a Ferran kindness." They grow the shard without bargaining. Tourmaline asks to come anyway — "not as a price, as a choice" — and Feldspar lets them. The picket overhead does not see a thing; Feldspar timed your visit to its blind turn.`,
            effects: { counter: { [SAMPLES]: 1 }, crew: { species: 'ferran', name: 'Tourmaline-Who-Leaves' }, flag: 'great_graft.ferran_promise', rep: { verdantis: 1 } },
          },
        },
        {
          text: 'Refuse their price. Tourmaline belongs to their own people.',
          then: {
            text: `Feldspar's facets dim. "Then you are kinder than I hoped, and less useful. I will not grow a shard for strangers who will not do me one kindness." Tourmaline turns away so you won't see their face, but Ferran faces are crystal, and you can see it through the back of their head. You leave the Deep with nothing.`,
            effects: { rep: { verdantis: 1 }, flag: 'great_graft.left_tourmaline' },
          },
        },
      ],
    },
    // ───────────── Sector 3 · The Veins ─────────────
    {
      id: 'great_graft.repossession',
      title: 'Repossession',
      speaker: { name: 'Old Gristle', species: 'sapien', faction: 'blackvein' },
      text: `Old Gristle's ship docks beside yours without asking, which in the Veins is how you say hello. Gristle is enormous, genial, and holding a contract. "Suture, my love. Eight years. The reflex graft in your arms — Karrukai-grade, bought on credit, payments stopped the day you went respectable." They tap the contract. "I'm not unreasonable. Pay the balance, or I take back what's mine."

Suture's forearms are twitching: not fear, the graft. Their reflexes have always been faster than their temper. "It's *in* me, Gristle. It's been in me eight years. It's mine."

"Is it?" Gristle asks, honestly curious. "Then what were you paying me for?"`,
      choices: [
        {
          text: 'Pay the balance.',
          req: { scrap: 40 },
          then: {
            text: `Gristle counts it twice and tears up the contract with real regret. "Always liked you, Suture. Always liked those arms." Suture doesn't speak until Gristle's ship is gone. Then they flex their hands, slowly, as if checking that they still work — as if, for eight years, they had not been sure whose they were.`,
            effects: { scrap: -40 },
          },
        },
        {
          text: '(Clone Vat) Grow Gristle a fresh reflex bundle in the vat instead.',
          req: { system: 'clonebay' },
          then: {
            text: `The clone vat grows a Karrukai reflex bundle overnight from Suture's own graft-cells. Gristle holds it up to the light, turning it, fascinated. "Same thing," they say. "Not the same thing." But they take it, and tear up the contract, and leave. Suture spends the next watch sitting beside the vat with a hand on the glass.`,
            effects: { droneParts: -2, flag: 'great_graft.suture_paid' },
          },
        },
        {
          text: "Tell Gristle to leave. Suture's body isn't collateral.",
          then: {
            text: `Gristle sighs like a disappointed uncle. "Collateral is exactly what bodies are, my love. That's the whole Splice idea, isn't it? Everything's a part." Their boarding clamps fire, and Gristle's repossession crew come through the lock with bone-saws and an itemised invoice.`,
            fight: { faction: 'blackvein', template: 'boarder', name: 'Fair Collection', strength: 0, surrender: true },
            win: { text: `Gristle's ship breaks off with its clamps torn away. The contract is still out there, in a ledger somewhere in the Veins, and Suture will be looking over their shoulder for years. They seem cheerful about it. "Worth it," they say, flexing their hands.`, effects: { loot: 'mid', rep: { blackvein: -1 } } },
            surrender: { text: `Gristle surrenders with great good humour and tears up the contract in front of the camera. "Fair's fair. You won the argument." Then, to Suture: "Look after those arms. They were always too good for you." Suture laughs for the first time in a week.`, effects: { loot: 'low' } },
          },
        },
        {
          text: 'Let Gristle take it. It was bought on credit.',
          then: {
            text: `Suture goes white, then laughs, a high, strange sound. Gristle's surgeon is quick and not unkind. Afterwards Suture's hands are slow — merely Sapien-slow, which to them is like moving through water. "It's fine," they say, fumbling a console for the third time that day. "It's fine. It was only ever on loan." Quilt writes something in the notebook and doesn't show anyone.`,
            effects: { mods: { weaponCharge: -5 }, flag: 'great_graft.suture_repossessed', log: "Let a Black Vein creditor take back Suture's reflex graft." },
          },
        },
      ],
    },
    {
      id: 'great_graft.cheap_samples',
      title: 'Cheap Samples',
      speaker: { name: 'Kittering Moss', species: 'sapien', faction: 'blackvein' },
      text: `Kittering Moss runs a cold-room in a hollowed asteroid where three smuggling lanes cross, and their prices are the best in the Veins. "Vor marrow. Yssari chromatophores. Drevant field-organs." They lay out three frosted cases like a jeweller. "Fresh. Verified. Three lines off your list for the price of one."

Quilt asks where they came from. Moss smiles. "Refugees from the sealed Gate at Harrowmere. Desperate people. They signed." A beat. "Well — they were sedated, so their thumbs signed. But they were paid. In fuel."

Suture leans in to your ear. "Nobody asks a scalpel where it's been, Captain. Three samples. We could be done by Cerrow."

Quilt's pen has stopped moving.`,
      choices: [
        {
          text: 'Buy all three.',
          req: { scrap: 25 },
          then: {
            text: `Moss wraps the cases in thermal cloth with the tenderness of a florist. Suture whistles. Quilt writes three lines in the notebook — *Unknown, Harrowmere. Unknown, Harrowmere. Unknown, Harrowmere.* — then closes it and does not open it again for the rest of the day. Mosaic stores the cases in the vat room and does not look at them.`,
            effects: { counter: { [SAMPLES]: 3 }, scrap: -25, flag: 'great_graft.tainted', log: 'Bought three samples cut from sedated refugees.' },
          },
        },
        {
          text: '(Bomb) Remind Moss a mote bomb fits very neatly in a cold-room. Ask where the donors are.',
          req: { weaponFamily: 'bomb' },
          then: {
            text: `Moss considers the mote bomb on your weapons display, then considers their cold-room, then smiles without warmth. "The hulk at the lane-cross. Go and look, if you like. They'll still be groggy." At the hulk you find forty refugees in a cargo bay, shivering and blinking. You release them. Most run. Three stay to ask what the samples were for — and then, awake, choose to give them.`,
            effects: { counter: { [SAMPLES]: 1 }, crew: { species: 'vor', name: 'Second Hour' }, flag: 'great_graft.freed_donors', rep: { blackvein: -1 }, log: 'Freed the Harrowmere donors. One joined the crew.' },
          },
        },
        {
          text: 'Find the donors. Moss will tell you where the pen is, one way or another.',
          then: {
            text: `Moss stops smiling. "That's bad for business," they say, and a gunship detaches from the asteroid's shadow. Behind you, Quilt's pen starts moving again — writing down the gunship's name, in case its crew have to be listed somewhere later.`,
            fight: { faction: 'blackvein', template: 'gunship', name: 'Cold Comfort', strength: 1, surrender: true },
            win: {
              text: `In the gunship's logs you find the pen: a cargo hulk at the lane-cross. Forty refugees in a freezing bay, groggy and frightened. Most run. Three stay to ask what the samples were for and, awake this time, give them freely. One of them — a Vor who calls themself Second Hour — asks to come with you.`,
              effects: { counter: { [SAMPLES]: 1 }, crew: { species: 'vor', name: 'Second Hour' }, flag: 'great_graft.freed_donors', rep: { blackvein: -2 }, loot: 'low' },
            },
            surrender: {
              text: `Moss surrenders the pen's location to save their gunship. At the cargo hulk, forty refugees blink at you from a freezing bay. Three, awake now, choose to give samples. A Vor called Second Hour asks to come with you.`,
              effects: { counter: { [SAMPLES]: 1 }, crew: { species: 'vor', name: 'Second Hour' }, flag: 'great_graft.freed_donors', rep: { blackvein: -1 } },
            },
          },
        },
        {
          text: 'Refuse and leave.',
          then: {
            text: `Moss shrugs, unoffended. "Somebody else will buy them, sweetheart. Somebody always does." You will find out later who. On the way out Suture says nothing at all, which for Suture is a speech. Quilt's pen starts moving again.`,
            effects: { flag: 'great_graft.refused_moss' },
          },
        },
      ],
    },
    // ───────────── Sector 4 · The Hall of Small Mercies ─────────────
    {
      id: 'great_graft.small_mercies',
      title: 'Small Mercies',
      speaker: { name: 'Ama Trell', species: 'sapien', faction: 'verdantis' },
      text: `The Hall of Small Mercies is a hospital first and an art-house second, and its waiting room is full of people who would never say so in public. A Consilium magistrate with a failing liver. Two Concordat deserters having their unit marks grafted over with moss. And a Verdantis woman in a bark-grey shawl, sitting very straight, who has waited four days and refused each day to give her name.

When she sees Mosaic she stands. "You're Spliced. You're a surgeon." Her hands are curling inward at the knuckles: a wasting disease the Verdantis do not treat, because the cure is a graft. "I need it done quietly. No one can know. And —" she swallows. "There is something you should know in return. They are coming here. Tomorrow."`,
      choices: [
        {
          text: 'Treat her. Quietly.',
          then: {
            text: `Mosaic works through the night. In the morning her hands open fully for the first time in three years, and she weeps over them. Her name is Ama Trell. She tells you everything: Bough-Knight Seyr has been preaching in the enclaves; a grain-hauler called the *Heartwood* is full of farmers with spore-guns, and it comes at dawn. Then she asks, very formally, whether the Graft would like a sample of a Verdantis body that chose.`,
            effects: { counter: { [SAMPLES]: 1 }, flag: ['great_graft.forewarned', 'great_graft.treated_ama'], rep: { splice: 1 } },
          },
        },
        {
          text: '(Clone Vat) Regrow her joints from her own cells. Nothing foreign; nothing borrowed.',
          req: { system: 'clonebay' },
          then: {
            text: `It takes the vat two days to grow new cartilage from her own marrow. "Is it a graft," she asks, watching it, "if it is me?" Mosaic says that depends who you ask. Ama decides it isn't. Her hands open; she warns you about the *Heartwood* and the dawn; and she gives the Graft a sample, laughing, "from a Verdantis who is still a Verdantis."`,
            effects: { counter: { [SAMPLES]: 1 }, flag: ['great_graft.forewarned', 'great_graft.treated_ama'], rep: { splice: 1, verdantis: 1 } },
          },
        },
        {
          text: 'Turn her away. One Verdantis secret could bring her whole enclave down on this Hall.',
          then: {
            text: `She nods as if she expected nothing else, and wraps the shawl tighter over her curling hands. She leaves her warning anyway, on a scrap of bark at the reception desk, in a Verdantis script only Mosaic can read: *Heartwood. Dawn. Seyr. Forgive me for asking.* Mosaic folds it very small and keeps it.`,
            effects: { flag: 'great_graft.forewarned' },
          },
        },
      ],
    },
    {
      id: 'great_graft.the_mob',
      title: 'The Mob',
      speaker: { name: 'Bough-Knight Seyr', species: 'sapien', faction: 'verdantis' },
      text: `They come at dawn: a converted grain-hauler called the *Heartwood*, hull grown over with thorns, hold full of farmers from the enclaves with spore-guns, pruning hooks, and their children's names painted on their sleeves. Behind it, at a careful distance, sits the *Thornward* — Bough-Knight Seyr's own ship, which will not fire a shot. It is here to watch.

"Hall of Small Mercies," Seyr broadcasts. "Release the Verdantis you hold, burn your vats, and you will be spared." Then her gaze finds Mosaic on your bridge feed, and her voice changes. "The Boughspeaker's child. She told me you might be here."

Mosaic does not move. Quilt does: they turn, very slowly, to look at Mosaic.

The *Heartwood* is coming in to dock by force. The Hall has four hundred patients.`,
      choices: [
        {
          text: 'Defend the Hall. Whatever it takes.',
          then: {
            text: `Suture arms everything Patchwork has. "They brought pruning hooks to a hospital," they say. "Let's see how they like surgery." Nobody laughs. The *Heartwood* is already swinging toward the docking ring, and on its hull someone has painted, very carefully, the names of their children.`,
            effects: { flag: 'great_graft.lethal' },
            fight: { faction: 'verdantis', template: 'boarder', name: 'Heartwood', strength: 2 },
            win: {
              text: `The *Heartwood* breaks open against the docking ring, and the farmers inside die the way farmers do in space: quickly, surprised. Thirty-one of them. Seyr withdraws without firing a shot. She got what she came for: a massacre to show the Muster. The Hall is safe. Quilt does not write down the farmers' names. They try, and find they cannot.`,
              effects: { loot: 'mid', rep: { verdantis: -3, splice: 1 }, log: 'Defended the Hall of Small Mercies. Thirty-one farmers died.' },
              next: 'great_graft.loam_fragment',
            },
          },
        },
        {
          text: '(Antiboard drone) Hold the corridors with the bulldog and stunners. Take them alive.',
          req: { droneKind: 'antiboard' },
          then: {
            text: `You set the bulldog loose in the docking ring, fill the corridors with stun-gas, and tell everyone with a weapon to aim low. It is much harder than killing them. The *Heartwood* is coming in anyway.`,
            effects: { flag: 'great_graft.mercy', meta: 'great_graft.mob_spared' },
            fight: { faction: 'verdantis', template: 'boarder', name: 'Heartwood', strength: 2 },
            win: {
              text: `By noon there are ninety farmers zip-tied in the Hall's atrium, groggy and furious and alive. The Hall's surgeons treat their burns. Several refuse treatment and have to be treated anyway, screaming about abominations, while Splice nurses hold their hands. Seyr withdraws. She will tell the Muster about this too, and it will be harder for her to tell.`,
              effects: { loot: 'low', rep: { verdantis: -1, splice: 2, choral: 1 }, log: 'Took the Heartwood mob alive at the Hall of Small Mercies.' },
              next: 'great_graft.loam_fragment',
            },
          },
        },
        {
          text: "(Ion) Lock the Heartwood's docking clamps before it hits.",
          req: { weaponFamily: 'ion' },
          then: {
            text: `One ion volley into the *Heartwood*'s clamp-array and it hits the docking ring like a thrown brick instead of a boarding ship — no seal, no way in. The farmers spill out in suits and come at Patchwork instead, and their grain-hauler turns its guns on you.`,
            effects: { flag: 'great_graft.mercy', meta: 'great_graft.mob_spared' },
            fight: { faction: 'verdantis', template: 'boarder', name: 'Heartwood', strength: 1 },
            win: {
              text: `The *Heartwood* surrenders its engines before its crew. The Hall's shuttles collect ninety farmers drifting in suits outside the docking ring, cold and alive. Seyr withdraws, and on the open channel someone in the enclaves starts asking, very quietly, why the abominations didn't kill them.`,
              effects: { loot: 'low', rep: { verdantis: -1, splice: 2 } },
              next: 'great_graft.loam_fragment',
            },
          },
        },
        {
          text: '(Forewarned) Empty the docking ring overnight. Let them board a hall with nobody in it.',
          req: { flag: 'great_graft.forewarned' },
          then: {
            text: `You spend the night moving four hundred patients into the Hall's inner wards and welding the bulkheads shut. At dawn the farmers board an empty ring and find nothing to burn but art: the moss-walls, a mural of two hundred faces, a fountain of glowing fish. They burn all of it. Nobody dies. In the ashes, where one of the Loam farmers fell through a scorched floor plate, something is moving.`,
            effects: { flag: 'great_graft.mercy', meta: 'great_graft.mob_spared', rep: { verdantis: -1, splice: 1 } },
            next: 'great_graft.loam_fragment',
          },
        },
      ],
    },
    {
      id: 'great_graft.loam_fragment',
      title: 'What Is Left on the Floor',
      text: `When it is over, the docking ring is a mess of spore-residue and broken pruning hooks. In the middle of the floor, where a Loam farmer fell, there is a fragment of white thread the size of a fist. It is moving.

Loam regrow from a fragment; everyone knows that. What everyone forgets is that a fragment cut off from its colony does not regrow *into* the colony. It becomes a new one. A new person, maybe, in a few weeks, if it decides to organise. A mat of fungus, if it doesn't.

Mosaic kneels beside it, ungrafted hands hovering. "Loam thread," they say quietly. "Line four on the list." Quilt says, "Is it a person?" and nobody answers.`,
      choices: [
        {
          text: 'Culture it for the Graft.',
          then: {
            text: `Mosaic lifts it into a dish with a care that looks almost like apology. In the vat room it grows into a fine, obedient culture, exactly what the list asked for. Quilt writes: *Unnamed. Loam. Could not be asked.* After a moment they add: *Might have said yes.* After another moment they cross that out.`,
            effects: { counter: { [SAMPLES]: 1 }, flag: 'great_graft.fragment_cultured' },
          },
        },
        {
          text: "Return it to Seyr's people. It belongs to the farmer's colony.",
          then: {
            text: `You seal the fragment in a jar of damp soil and send it across to the *Thornward* in a shuttle with no guns. Seyr receives it in person. For a long moment she just holds the jar. Then she says, on an open channel, to nobody in particular, "Thank you," and the *Thornward* jumps away.`,
            effects: { rep: { verdantis: 2 }, flag: 'great_graft.fragment_returned' },
          },
        },
        {
          text: '(Clone Vat) Put it in the clone vat and let it decide what it wants to be.',
          req: { system: 'clonebay' },
          then: {
            text: `For three weeks the thread grows in the vat's warm green light, and everyone finds reasons to walk past it. It organises slowly into a small, lumpy frame. Its first word is *no*. Its second, a week later, is *why*. Its third, after Quilt explains the Graft to it for an entire night, is *yes*. It names itself Sprig, and gives the Graft one thread of itself, on purpose.`,
            effects: { counter: { [SAMPLES]: 1 }, crew: { species: 'loam', name: 'Sprig' }, flag: 'great_graft.sprig', log: 'A Loam fragment organised in the clone vat and chose the name Sprig.' },
          },
        },
      ],
    },
    // ───────────── Sector 5 · The Shadow Exchange ─────────────
    {
      id: 'great_graft.auction',
      title: "The Auditor's Auction",
      speaker: { name: 'Senior Auditor Ostrel Andrachen', species: 'sapien', faction: 'andrachen' },
      text: `The Shadow Exchange holds its quiet auctions in a bank-vault the size of a cathedral, all brass and velvet and soft, attentive light. Tonight's lot is listed as *biological inventory, Nine-Below provenance, vigorous.* The bidders sit in curtained booths. One of them has three hands.

The auctioneer is Senior Auditor Ostrel Andrachen himself — a mild, grey Sapien with a voice like a family doctor. "Lot nine. Three Mhirsa youths, sixteen to nineteen, excellent health. Nine-Below was a *family*, you understand. These children were raised with love. They will go to a good house."

The youths stand on the dais in clean clothes. The middle one is staring straight at your booth, as if they know exactly what Patchwork is.

Quilt's knuckles are white around their notebook. Behind a curtain, Vashti Rel raises her bid.`,
      choices: [
        {
          text: 'Outbid her.',
          req: { scrap: 60 },
          then: {
            text: `You win at sixty. Ostrel congratulates you warmly and means it. At the dock you open the lot's restraints; two of the youths run and do not look back. The middle one stays. "Where would I go? I've only ever been inventory." They choose a name from Quilt's notebook, the word at the top of a column of numbers: Tally.`,
            effects: { scrap: -60, crew: { species: 'mhirsa', name: 'Tally' }, flag: 'great_graft.tally_freed', rep: { andrachen: 1 } },
          },
        },
        {
          text: 'Tip off the Mhirsa Compact. Let the Yokebreakers come.',
          then: {
            text: `You send the Exchange's coordinates to a Compact relay and wait. The Exchange's security notices before the Yokebreakers arrive — a discreet, very expensive cruiser that slides out of the vault's shadow to discuss your manners.`,
            fight: { faction: 'andrachen', template: 'cruiser', name: 'Discreet Ledger', strength: 1, surrender: true },
            win: {
              text: `Yokebreaker squadrons drop out of FTL into the wreckage, and the auction ends in a way the Shadow Exchange will not advertise. Ostrel is gone before the first boarding party lands; he always is. The three youths are freed. Two go with the Compact. The middle one asks to stay with you, and picks the name Tally out of Quilt's notebook.`,
              effects: { crew: { species: 'mhirsa', name: 'Tally' }, flag: 'great_graft.tally_freed', rep: { mhirsa: 2, andrachen: -3 }, loot: 'mid' },
            },
            surrender: {
              text: `The *Discreet Ledger* surrenders with impeccable courtesy just as the Yokebreakers arrive. The three youths are freed. The middle one chooses to come with you and takes the name Tally from Quilt's notebook. Ostrel sends you a note of congratulation. It is handwritten.`,
              effects: { crew: { species: 'mhirsa', name: 'Tally' }, flag: 'great_graft.tally_freed', rep: { mhirsa: 2, andrachen: -2 } },
            },
          },
        },
        {
          text: 'Let it go. You came here for Vashti, not for this.',
          then: {
            text: `Vashti wins the lot at forty. The youths are led off the dais toward her booth, and the middle one looks back at yours the whole way. Quilt gets up and leaves. They do not come back for an hour, and when they do, their eyes are red and the notebook has a new page in it, headed with a number instead of a name.`,
            effects: { flag: 'great_graft.auction_ignored', log: 'Let Vashti Rel buy three Mhirsa youths at auction.' },
          },
        },
      ],
    },
    {
      id: 'great_graft.vashti',
      title: 'Vashti',
      speaker: { name: 'Vashti Rel', species: 'spliced', faction: 'splice' },
      text: `The Grand Suture is docked at the Exchange's far ring, and Vashti Rel receives you aboard herself, in an operating theatre that smells of clove-gel and cold metal. She is thinner than Mosaic remembers. The seams at her throat are inflamed, and her third hand — a borrowed Drevant hand — trembles when she isn't using it.

"Little one," she says to Mosaic, and Mosaic flinches. "You came back."

On the wall behind her is everything the Halls never finished: the Crèche library, five gardens' worth, cut by her own people; the Nine-Below lines; her notes on the door-keys she believes the Vyrnari wrote into every uplift body. Three lines off your list at least.

"Join me," she says. "Finish it with me. I haven't long, and you are the best I ever trained. Or take your conscience home and watch the Gates close."`,
      choices: [
        ...VASHTI_CHOICES,
        {
          text: '(Clone Vat) Offer to grow her a new body before hers fails.',
          req: { system: 'clonebay' },
          then: {
            text: `Vashti actually laughs. "Oh, little one. Of course I've thought of it. A body without me in it is just a sister I'd never meet." She is quiet for a moment. Then she takes a slate from a drawer — the eighth line, *whatever the light leaves*, her notes on the Rift — and puts it in Mosaic's hands. "For the kindness. Nobody's offered me one in years." She waits for your answer.`,
            effects: { flag: 'great_graft.eighth_line' },
            choices: VASHTI_CHOICES,
          },
        },
        {
          text: '(Lot nine) Ask her what she did with the three youths she bought.',
          req: { flag: 'great_graft.auction_ignored' },
          then: {
            text: `"They're in my clinic, being paid a wage, eating better than they have in their lives," Vashti says. "I'm not Ostrel. I don't own them. I *employ* them." A pause. "Their marrow is very useful." Behind you, Quilt makes a sound like something tearing. Vashti looks at them with honest curiosity. "Would you rather I'd let him sell them to someone worse?"`,
            choices: VASHTI_CHOICES,
          },
        },
        {
          text: 'Burn her library where it hangs.',
          then: {
            text: `Suture's cutting charge goes off in the cold-crates before Vashti can reach the console. Frost and fire. The Crèche library, the Nine-Below lines, the door-keys — gone in a white roar. Vashti stands in the smoke, staring at it. "That was the only copy," she says. "Do you understand? That was the *only* —" Her escort's guns are already turning.`,
            effects: { flag: ['great_graft.purged_research', 'great_graft.stole_research'], rep: { splice: 1, mhirsa: 1 }, log: "Burned Vashti Rel's library aboard the Grand Suture." },
            fight: { faction: 'splice', template: 'cruiser', name: 'Lancet', strength: 2 },
            win: {
              text: `The *Lancet* falls away burning. On Mosaic's private channel Vashti speaks once, very calm. "I'm going to come and take whatever's left of it out of your vats, little one. And then out of you." Mosaic closes the channel. Their hands are perfectly steady.`,
              effects: { loot: 'mid' },
            },
          },
        },
      ],
    },
    // ───────────── Sector 6 · The Rift ─────────────
    {
      id: 'great_graft.tally_leaves',
      title: "Tally's Number",
      speaker: { name: 'Tally', species: 'mhirsa', faction: 'independent' },
      text: `Tally finds you in the vat room, where the light is green and the air tastes of salt. They are holding a slate. On it is a page of Vashti's library — the Nine-Below lines, labelled in her careful slanting hand. One of the labels is a number Tally knows. It was theirs, before they had a name.

"She bought my clutch-siblings," Tally says. "The year before me. They're in here. In this." They set the slate down very gently, as if it might bruise. "You said you'd make it mean something else. I believed you. Then you joined her."

They are not angry. Mhirsa raised at Nine-Below were not allowed to be angry, and Tally has not learned how yet. That is somehow worse.`,
      choices: [
        {
          text: 'Ask them to stay and help you make it mean something else.',
          random: [
            {
              weight: 1,
              text: `Tally looks at the slate for a long time. "Then I want to be the one who reads every line," they say. "Every name she didn't write. If you're going to use them, someone who knew them should be in the room." They pick the slate back up. Their hands are steady. Quilt, in the doorway, starts to cry and pretends it's the salt.`,
              effects: { flag: 'great_graft.tally_stays' },
            },
            {
              weight: 1,
              text: `"No," Tally says, and seems astonished to have said it. They say it again, to hear it. "No." At the next beacon they walk off Patchwork with a bag of rations and Quilt's spare notebook, toward a Compact relay that will take them somewhere nobody has ever sold anyone. They do not look back. You hope they never have to.`,
              effects: { loseCrewNamed: 'Tally', log: 'Tally left the ship after you joined Vashti.' },
            },
          ],
        },
        {
          text: 'Let them go — with fuel, scrap, and a Compact beacon.',
          then: {
            text: `You give Tally everything you can spare and the coordinates of a Compact relay. They take it all with the careful, slightly bewildered gratitude of someone who has never owned anything. At the airlock they stop. "Thank you for buying me," they say, and then hear what they've said, and go out quickly before you can answer.`,
            effects: { loseCrewNamed: 'Tally', scrap: -20, rep: { mhirsa: 1 }, log: 'Tally left the ship with a Compact beacon.' },
          },
        },
        {
          text: '"I joined her to get close to it. I will take it away from her."',
          then: {
            text: `Tally studies your face the way they studied your booth at the auction. "That's what people say," they tell you, "right before they don't." But they stay. And they leave the slate on your console, open to their number, where you will see it every time you sit down.`,
            effects: { flag: 'great_graft.promised_tally' },
          },
        },
      ],
    },
    {
      id: 'great_graft.hushed_ship',
      title: 'The Quiet Crew',
      text: `At the edge of the Rift, where the light starts going wrong, a mining hauler drifts with its engines cold and its airlocks open. Its crew are all aboard. All alive. They sit at their stations with their eyes open and their hands in their laps, breathing slowly, and none of them reacts when you walk in.

They are Hushed: intact, and empty. Or intact, and somewhere else.

Mosaic takes one wrist and finds a pulse, steady as a clock. "Their tissue's been in the light. Days of exposure. If any samples could tell us what the eighth line is, it's these." Quilt is standing in the doorway, not coming in. "They can't say yes," Quilt says. "They can't say anything."`,
      choices: [
        {
          text: "Take the samples. They can't miss what they can't feel.",
          then: {
            text: `Mosaic takes the samples quickly and cleanly: skin, marrow, a sliver of optic nerve. The miners do not flinch. As you leave, the nearest one turns its head — slowly, precisely — and watches Mosaic go, the way a plant turns toward a window. Nobody mentions it. Quilt writes eleven lines: *Unknown, Hushed. Could not be asked. Was looking.*`,
            effects: { counter: { [SAMPLES]: 1 }, flag: 'great_graft.hushed_taken' },
          },
        },
        {
          text: 'Tow the hauler to the Consilium hospital buoy at the edge of the Rift.',
          then: {
            text: `It costs a jump's worth of fuel and most of a day. The buoy is staffed by two exhausted Consilium medics who have eighty Hushed already in their care and no idea what to do with any of them. "They just sit," one says. "They eat if you feed them. Sometimes they smile at the same time. All of them, at once."`,
            effects: { fuel: -1, rep: { consilium: 1 } },
          },
        },
        {
          text: '(Clone Vat) Lay one of the miners in the vat and try to wake the body.',
          req: { system: 'clonebay' },
          random: [
            {
              weight: 1,
              text: `The vat's stimulants run for six hours. Then the miner sits up, gasping, and screams, and does not stop screaming until Suture sedates her. When she wakes again she remembers her name, and her children's names, and nothing at all about the last month. She weeps with relief. You drop her at the hospital buoy, holding a photograph.`,
              effects: { rep: { consilium: 1 }, droneParts: -1 },
            },
            {
              weight: 1,
              text: `The vat's stimulants run for six hours. Then the miner opens her eyes, looks straight at Mosaic, and says in a voice that is not hers: "*We remember you.*" Then she closes them again, and her pulse stops, gently, like a clock someone has decided not to wind. Mosaic sits with the body for a long time.`,
              effects: { droneParts: -1, flag: 'great_graft.heard_the_light' },
            },
          ],
        },
        {
          text: 'Leave them in peace.',
          then: {
            text: `You close the hauler's airlocks behind you, so at least they will keep their air, and log the coordinates for whoever comes next. On the way back to Patchwork Mosaic is quiet, and then says, "They looked *happy*. Did you see? They looked like people who'd just heard good news."`,
          },
        },
      ],
    },
    {
      id: 'great_graft.the_trial',
      title: 'The Trial',
      text: `The Rift is a Gate that failed open. From a safe distance it looks like a wound in the sky, edged with a light that falls on you from the wrong direction. From close up it does not look like anything; your eyes simply decline.

The eighth line on the list — *whatever the light leaves* — can only be written here. Someone has to go into the light on a tether, and come back, and let Mosaic take samples from whatever has changed.

Mosaic is already suited. "It's my list," they say, before you can speak. "It was always my list. She wrote it; I'm finishing it." Behind them, a volunteer from the Hall — Lantern, an old Spliced dying slowly of graft-rejection — has their own suit on, and is smiling. "Let the dying go," Lantern says. "That's what we're for."`,
      choices: [
        {
          text: 'Mosaic goes.',
          then: {
            text: `Ninety seconds. The tether goes slack at forty and taut at sixty, and at ninety you haul Mosaic out with their visor frosted from the inside. They are breathing. They are laughing, very softly. "It knew me. It knew everyone I've ever been — every graft, every name my mother gave me and every name I took. It wasn't hungry, Captain. It was *glad*." Their eyes are wet. "It said *we remember you.* It said *come home.*"`,
            effects: { codex: 'truth.7', counter: { [SAMPLES]: 1 }, flag: ['great_graft.mosaic_touched', 'great_graft.trial_known'], log: 'Mosaic went into the light and came back.' },
          },
        },
        {
          text: 'Lantern goes.',
          random: [
            {
              weight: 1,
              text: `Lantern comes back at ninety seconds, visor clear, and takes off their helmet in the airlock without being asked. Their graft-scars have closed. "I'm not dying any more," they say, puzzled. "I don't think I'm anything any more. I think I'm *everyone*." They let Mosaic take every sample they want. They hum while it happens, in harmony with something nobody else can hear.`,
              effects: { codex: 'truth.7', counter: { [SAMPLES]: 1 }, flag: ['great_graft.lantern_went', 'great_graft.trial_known'] },
            },
            {
              weight: 1,
              text: `The tether comes back. Lantern does not. On the comm, for a moment, their voice — not afraid, not in pain. "Oh," they say. "Oh, it's *us*. It's just us, later." Then nothing. The end of the tether has been changed into something that is not quite metal, and Mosaic takes the eighth line from that, in silence.`,
              effects: { codex: 'truth.7', counter: { [SAMPLES]: 1 }, flag: ['great_graft.lantern_went', 'great_graft.trial_known'], log: 'Lantern went into the light and did not come back.' },
            },
          ],
        },
        {
          text: "(Vashti's notes) Send a vat-grown tissue culture in on a probe, the way she planned it.",
          req: { flag: 'great_graft.eighth_line' },
          then: {
            text: `Vashti's notes are exact. The probe goes in with a living culture and comes back nine minutes later with the culture reorganised into a pattern Mosaic recognises at once: a map of every body that ever crossed — every Vyrnari, every lost crew — remembered and kept. "She knew," Mosaic whispers. "She knew it *remembers*. She just never said what it remembers for."`,
            effects: { codex: 'truth.7', counter: { [SAMPLES]: 1 }, flag: 'great_graft.trial_known' },
          },
        },
        {
          text: 'Abort. Nobody goes into that.',
          then: {
            text: `Mosaic doesn't argue. They take the suit off one piece at a time, very carefully, and fold it, and put it away. Then they say, "Then what was any of it for?" in a voice so quiet that only you hear it, and go to the vat room and stay there until you leave the Rift.`,
            effects: { flag: 'great_graft.trial_aborted' },
          },
        },
      ],
    },
    // ───────────── Sector 7 · The Cerrow Approaches ─────────────
    {
      id: 'great_graft.choir_refuge',
      title: 'Refuge',
      speaker: { name: 'Cantor Ollin', species: 'choir', faction: 'choral' },
      text: `Cerrow Reach is filling with ships fleeing ahead of the Muster, and not all of them are Splice. A Choral pilgrim-barge has taken shelter in the Hall's shadow — forty Choir and their cantor, who were passing through when the news broke and have nowhere else to go. The Verdantis have no quarrel with the Choral Order. They have a quarrel with fire, and fire does not check papers.

Cantor Ollin is old, and their voice comes out of them in three tones at once. "We will sing for your Hall, if you want it. Or —" they hesitate. "Your surgeon's list. Line seven. Choir hearing. I would give it, if you take my people out past the Muster's line first. They are very afraid of fire."

Running the pilgrims out means a jump you can't spare and a picket you'd rather not meet. The Muster arrives tomorrow.`,
      choices: [
        {
          text: "Run the pilgrims out past the Muster's line.",
          then: {
            text: `You take the barge in tow and burn for the edge of the Reach. The Muster's picket line is thin out here — one grown cutter, watching the lanes — and it moves to block you, thorn-arrays bright.`,
            effects: { fuel: -1 },
            fight: { faction: 'verdantis', template: 'fighter', name: 'Green Vigil', strength: 1, flee: true },
            win: {
              text: `The barge slips through behind you. On the far side of the line forty Choir sing you a parting note that rattles every loose plate in Patchwork's six old hulls. Then Ollin comes across in a suit and gives line seven, awake and smiling. "Listen well," they say. "That is all hearing is."`,
              effects: { counter: { [SAMPLES]: 1 }, flag: 'great_graft.choir_sample', rep: { choral: 2 } },
            },
            fled: {
              text: `You break back toward the Hall and the barge breaks with you. The pilgrims will have to ride out the Muster in the Hall's shadow after all. Ollin does not reproach you. They simply begin, very quietly, to rehearse.`,
            },
          },
        },
        {
          text: 'Ask them to sing for the Hall instead.',
          then: {
            text: `Forty Choir stand on the Hall's roof garden among the radiation-roses and sing. It goes on all night. The patients sleep for the first time in days. Something in the Echo answers — you feel it in your back teeth — and in the morning Patchwork's shield emitters are humming in a key they did not hum in yesterday. Ollin is hoarse and very pleased.`,
            effects: { mods: { shieldRecharge: 10 }, rep: { choral: 1 }, flag: 'great_graft.choir_sang' },
          },
        },
        {
          text: "Take the sample now. Escort them after, if there's an after.",
          then: {
            text: `Ollin looks at you for a long moment, three tones of disappointment in a single breath. Then they hold out their arm. Mosaic takes the sample gently. The pilgrims huddle in the Hall's lowest ward to wait out the fire. Quilt sits with them and writes down all forty names, because nobody else thinks to.`,
            effects: { counter: { [SAMPLES]: 1 }, flag: 'great_graft.choir_sample', rep: { choral: -1 } },
          },
        },
      ],
    },
    {
      id: 'great_graft.purifier_comes',
      title: 'The Purifier Comes',
      text: `The Bough Muster comes out of the Gate above Cerrow Reach at dawn — forty grown ships in a slow green wedge, and at its point the Root of Silence, four centuries old, fire-bloom pods ripening along its flanks. Ahead of it, thorns first, comes the *Thornward*.

The outer wards of the Reach hold eleven hundred patients. Quilt is on the open channel, reading the census in six languages, one name after another: two thousand, one hundred and forty, across every Hall in the Reach. It is the only weapon the Halls have that the Verdantis might respect.

Surgeon-Elder Corr is on the other line. "We can't hold the wards *and* get them out. Choose, Captain. Hold the docking ring so we can keep the vats running — or cover the evacuation, and let them burn an empty building."`,
      choices: [
        { text: 'Hold the wards.', then: HOLD_WARDS },
        { text: 'Cover the evacuation.', then: EVACUATE_WARDS },
        {
          text: '(A grown-ship breaks the line) Hail the young pilgrim-ship turning its guns on the Thornward.',
          req: { meta: 'five_gardens.opposed_thale' },
          then: {
            text: `A young grown-ship, leaves still on its hull, breaks from the Muster's wedge and opens fire on the *Thornward*'s flank. Its captain does not answer your hail. You don't need them to. Between the two of you, the *Thornward* has nowhere to turn, and Corr's evacuation has all the time it needs.`,
            effects: { flag: ['great_graft.held', 'great_graft.evacuated'] },
            fight: { faction: 'verdantis', template: 'cruiser', name: 'Thornward', strength: 1, surrender: true },
            win: {
              text: `The *Thornward* drops out of the line, burning. The grown-ship that broke ranks turns away into the Muster's confusion and is gone before you can thank it. The wards empty in good order. Quilt reads the last name, then adds one more line to the notebook: *A Verdantis ship. Unnamed. Said no.*`,
              effects: { loot: 'mid', rep: { splice: 3, verdantis: -1 } },
            },
            surrender: {
              text: `Seyr strikes her colours between two fires. "Two of you," she says. "One of them ours." She sounds less angry than bewildered. The wards empty in good order, and the grown-ship that broke the line is gone before anyone can thank it.`,
              effects: { rep: { splice: 3 } },
            },
          },
        },
        {
          text: "(Vashti's partner) Let Vashti's drones take the Thornward — at her price.",
          req: { flag: 'great_graft.joined_vashti' },
          then: {
            text: `Vashti's price is the Hall's archive — every record, every donor, every line in every vat. Corr hands it over with a face like stone. In return the Grand Suture's drones fall on the *Thornward* like wasps on fruit, and Seyr's ship is gutted before it can open a single pod. The wards stand. Nobody on Patchwork says well done.`,
            effects: { flag: 'great_graft.held', counter: { [SAMPLES]: 1 }, rep: { splice: -3, verdantis: -2 }, log: "Sold the Hall's archive to Vashti for the Grand Suture's guns." },
          },
        },
        {
          text: "(Vashti's partner) Break with Vashti now. Copy her library through the open link and cut it.",
          req: { flag: 'great_graft.joined_vashti' },
          then: {
            text: `The Grand Suture's data-link has been open to Patchwork's vats since the Exchange. Suture drains it in four minutes and burns the handshake behind them. On Mosaic's channel Vashti says, very softly, "Ah," as if a surgery has gone exactly as she feared. The Grand Suture peels away from the line. The *Thornward* is still coming.`,
            effects: { unflag: 'great_graft.joined_vashti', flag: 'great_graft.stole_research', counter: { [SAMPLES]: 1 }, log: 'Broke with Vashti Rel and took her library.' },
            choices: [
              { text: 'Hold the wards.', then: HOLD_WARDS },
              { text: 'Cover the evacuation.', then: EVACUATE_WARDS },
            ],
          },
        },
      ],
    },
    // ───────────── Sector 8 · The Hall of Open Doors ─────────────
    {
      id: 'great_graft.last_night',
      title: 'The Last Night',
      text: `The Hall of Open Doors has never had doors. Tonight Surgeon-Elder Corr has them welded over every entrance anyway, and nobody argues. The enemy is a day out.

You find Mosaic in the roof garden, where roses grow on Vor rootstock and bloom in the leak from the cracked shielding. They are looking at their hands — the only part of them they never grafted.

"She used to hold them," they say. "When I was small and couldn't sleep. Her hands were already starting to shake." They turn them over. "I kept them because a surgeon needs to feel. That's what I tell people. Really I kept them because they're the only part of me she'd still recognise." A long pause. "I could hail her. Tonight. As her child. She might listen to me. She might not."

Below, Suture is teaching patients to load spore-guns. Quilt is still reading names.`,
      choices: [
        {
          text: 'Hail her. Once, as her child.',
          then: {
            text: `Thale answers on the first chime, as if she has been sitting beside the comm for twenty years. She says a name. Mosaic doesn't answer to it. Then she says, very quietly: "Come home. Let the gardeners make you whole, and I will turn the Muster around. You have my word." Mosaic closes the channel without replying. Their hands are shaking. "I didn't say no," they tell you. "Did you notice? I didn't say no."`,
            effects: { flag: 'great_graft.thale_offer', log: "Mosaic hailed their mother. Thale offered to spare the Hall for her child's body." },
          },
        },
        {
          text: '"Don\'t. She\'ll only use it. Stay here with us."',
          then: {
            text: `Mosaic breathes out, long and slow, the Argonite lungs whistling faintly. "You're right. Probably." They sit with you among the roses until the shielding-leak dims for the night-cycle. Then they go down to the theatre and spend the rest of the night sharpening instruments, which is the most hopeful thing a surgeon can do.`,
            effects: { mods: { repairSpeed: 10, crewHeal: 15 } },
          },
        },
        {
          text: '(Touched by the light) Ask what the light said about her.',
          req: { flag: 'great_graft.mosaic_touched' },
          then: {
            text: `Mosaic smiles, which you were not expecting. "It knew her too. It knows everyone, eventually. It said she'll come through one day, the way everyone does, and it'll be glad of her." They look at the sky. "She's spent her whole life afraid of being changed. And at the end of everything, it's going to *welcome* her." They hail Thale, and tell her exactly that. Thale is silent a long time. Then: "Come home. I'll turn the Muster around." Mosaic does not say no.`,
            effects: { flag: ['great_graft.thale_offer', 'great_graft.told_thale_light'] },
          },
        },
      ],
    },
    {
      id: 'great_graft.pruning_teams',
      title: 'Pruning Teams',
      text: `The Muster sends its pruning-teams ahead of the Root: small grown cutters that latch onto stations and put gardeners aboard with saws and spore-tanks, to cut away whatever has been grafted. They do not kill, if they can help it. They *prune*.

A clinic-barge at the edge of the Reach is already crawling with them, and its patients are screaming — not from wounds. From the cutting. A Yssari girl's borrowed eyes. An old Sapien's Vor-marrow hip. A man's Karrukai legs, which he waited forty years to afford.

The cutter at the barge's lock is called the *Kindly Shears*. Its gardeners are singing while they work.`,
      choices: [
        {
          text: 'Board the barge and drive them off.',
          then: {
            text: `Suture is first through the lock, moving faster than any Sapien should — whatever they have left in their arms. The *Kindly Shears* cuts loose from the barge to deal with Patchwork directly.`,
            fight: { faction: 'verdantis', template: 'boarder', name: 'Kindly Shears', strength: 1, surrender: true },
            win: {
              text: `The gardeners flee in their pods. On the barge, Mosaic and the Hall's surgeons work through the day re-attaching what can be re-attached. The man with the Karrukai legs gets them back. The Yssari girl does not. Quilt sits with her and describes the colours of the Reach until she falls asleep.`,
              effects: { loot: 'mid', rep: { splice: 1 } },
            },
            surrender: {
              text: `The gardeners surrender, still holding their saws, and look honestly confused when the Splice surgeons start treating their burns. "Why?" one asks. "Because you're hurt," Mosaic says, not looking up.`,
              effects: { loot: 'low', rep: { splice: 1, verdantis: 1 } },
            },
          },
        },
        {
          text: '(Ferran) Lock the barge\'s corridors down in crystal, with the gardeners inside.',
          req: { species: 'ferran' },
          then: {
            text: `{sp:ferran} lays both palms on the barge's hull and sings it shut, room by room, crystal blooming across every hatch. The gardeners find themselves sealed in with the patients they came to prune, and nobody to sing for. After an hour they ask, politely, to be let out. You let them out into their cutter, and they go.`,
            effects: { rep: { verdantis: -1, splice: 1 } },
          },
        },
        {
          text: '(Loam) Let the Loam aboard speak to the gardeners — Loam to Loam.',
          req: { species: 'loam', crewNamed: 'Sprig' },
          then: {
            text: `{sp:loam} walks onto the barge unarmed. The gardeners stop singing. Verdantis revere the Loam, and here is one standing among the cut patients, frame lumpy and new. "I was cut off a farmer at the Hall of Small Mercies," the Loam says. "The Splice let me decide what I was. What are you deciding?" The *Kindly Shears* leaves without another cut.`,
            effects: { rep: { verdantis: 1, splice: 2 }, flag: 'great_graft.loam_spoke' },
          },
        },
        {
          text: 'Let them prune. Save your hull for the Root.',
          then: {
            text: `You hold Patchwork back and listen to the barge on the open channel until Quilt switches it off. When the *Kindly Shears* leaves, the barge drifts on, quiet. The patients are alive. They are what they were born as. Several of them will not speak to anyone from the Halls again, because the Halls did not come.`,
            effects: { rep: { splice: -2 }, hull: 3, flag: 'great_graft.let_prune' },
          },
        },
      ],
    },
    {
      id: 'great_graft.vashti_returns',
      title: 'The Surgeon Returns',
      speaker: { name: 'Vashti Rel', species: 'spliced', faction: 'splice' },
      text: `Vashti hails on a channel only Mosaic has the key to. Her face is worse. The seams at her throat have opened; someone has packed them with gauze.

"Little one. You took my work." She almost laughs. "Of course you did. I taught you to take what you need."

"I'm coming for it. Not because I'm angry — I haven't the time to be angry. Because it's the only thing I've made that's worth anything, and I would like to be holding it when I die." A cough. "Give it back, and I'll leave your Hall alone. You have my word, and I have very little else."

Behind her, through the Grand Suture's viewport, you can see the Muster's green wedge on the horizon. Everyone is coming to the Hall of Open Doors.`,
      choices: [
        {
          text: 'Give it back.',
          req: { notFlag: 'great_graft.purged_research' },
          then: {
            text: `Suture transfers the library in a cold-box on a drone. Vashti watches it come with an expression you cannot read. "Thank you," she says, and then, to Mosaic only: "You were always the kind one. It's going to get you killed." The Grand Suture turns away. Over the horizon, the Root of Silence does not.`,
            effects: { unflag: 'great_graft.stole_research', flag: 'great_graft.returned_research', counter: { [SAMPLES]: -3 }, log: "Gave Vashti Rel her research back." },
          },
        },
        {
          text: "No. It's the Hall's now.",
          req: { notFlag: 'great_graft.purged_research' },
          then: {
            text: `"Then I'll be along," Vashti says, and there is something almost relieved in it — as if she was afraid you'd say yes. "Keep it cold, little one. It spoils." The channel closes. Mosaic stands by the comm for a long time with their ungrafted hands flat against the console, as if feeling for a pulse.`,
            effects: { flag: 'great_graft.kept_research' },
          },
        },
        {
          text: 'Burn it while she watches.',
          req: { notFlag: 'great_graft.purged_research' },
          then: {
            text: `You open the channel's video feed and let her watch the incinerator take it, line by line. Vashti does not look away either. When the last case is ash she says, quite gently, "That was cruel. I didn't teach you that." Then: "I'm still coming. Now it's only for you." The channel closes.`,
            effects: { flag: 'great_graft.purged_research', counter: { [SAMPLES]: -3 }, rep: { mhirsa: 1 }, log: "Burned Vashti Rel's research while she watched." },
          },
        },
        {
          text: '(Already burned) Offer to close her seams instead, before the end.',
          req: { flag: 'great_graft.purged_research' },
          then: {
            text: `Mosaic says it before you can: "Come aboard. Unarmed. I'll close them. You'll have months instead of weeks." Vashti stares at them for a long moment, and something in her face gives way. "You'd sew me up so I can die tidier." "So you can die *later*," says Mosaic. She closes the channel without answering. She is still coming. But she is coming slower.`,
            effects: { flag: 'great_graft.offered_mercy' },
          },
        },
        {
          text: '(Already burned) Tell her there is nothing left to give back.',
          req: { flag: 'great_graft.purged_research' },
          then: {
            text: `"I know," she says. "I watched it burn. I watch it every time I close my eyes." She wipes her mouth. "So I'll come for the only place it still exists, little one: your head. You read every page before you lit the match. I taught you to." The channel closes. Mosaic doesn't deny it.`,
          },
        },
      ],
    },
    {
      id: 'great_graft.graft_table',
      title: 'The Graft Table',
      text: `The Great Graft is laid out on the operating table in the Hall of Open Doors: eight lines, or as many as you gathered, cultured and catalogued and waiting. Ferran lattice glitters in its dish. Loam thread stirs. Something from the Rift sits in a lead jar and makes the lights flicker when anyone looks at it directly.

Quilt's notebook lies open beside it. Every sample has a line. Not every line has a name.

On the scope, the enemy is dropping out of FTL. You have perhaps an hour.

Mosaic is scrubbed and gowned, ungrafted hands raised. "We can do it now," they say. "Or we can burn the lines that don't have names, and start again clean, if there is an again. Or we go and fight, and decide afterwards. Your call, Captain. It's always been your ship."`,
      choices: [
        {
          text: 'Perform the Great Graft.',
          req: { counter: { [SAMPLES]: 7 } },
          show: true,
          then: {
            text: `Suture and Quilt do the cutting. Mosaic lies on the table and talks them through it, their own hands held still in Suture's. Fifty minutes. Quilt reads the name of each line aloud as it goes in, and says *unknown* when there isn't one, and doesn't skip those either. When Mosaic opens their eyes, the light in the theatre bends toward them, very slightly, like a plant toward a window.`,
            effects: { flag: 'great_graft.graft_taken', mods: { crewHeal: 30, repairSpeed: 15 }, log: 'Performed the Great Graft on Mosaic.' },
          },
        },
        {
          text: 'Burn every line that does not have a name.',
          then: {
            text: `Quilt reads out each unnamed line and Mosaic feeds it to the Hall's incinerator: Harrowmere, Nine-Below, the Hushed, whatever Vashti cut from five gardens. It takes a long time. Mosaic doesn't stop you. They don't stop themself. When it's done the Graft is unfinished, and Quilt closes the notebook and holds it against their chest like something that might get cold.`,
            effects: { flag: 'great_graft.purged_research', counter: { [SAMPLES]: -4 }, rep: { splice: 1 }, log: 'Burned every unnamed line of the Great Graft.' },
          },
        },
        {
          text: '(Charter sworn) Read the charter aloud over the table, and let the Hall decide.',
          req: { flag: ['great_graft.charter', 'great_graft.tainted'] },
          then: {
            text: `Corr gathers everyone who can walk in the theatre's gallery: patients, surgeons, Choir pilgrims, a dozen zip-tied Verdantis. You read the charter. Then you read the lines bought from Kittering Moss. Nobody speaks. Then a Spliced child in the front row says, "But they didn't say yes," and the Hall votes, and the lines burn, and the vote is unanimous except for Suture, who abstains, crying.`,
            effects: { flag: 'great_graft.purged_research', counter: { [SAMPLES]: -3 }, rep: { splice: 2 } },
          },
        },
        {
          text: "(Vashti's partner) Burn Vashti's library before she can graft anyone with it.",
          req: { flag: 'great_graft.joined_vashti' },
          then: {
            text: `Her library is in your vats. It burns like anything else. On Mosaic's channel Vashti watches the feed go white, and when she speaks her voice is very small. "Little one. Oh, little one." Then the Grand Suture, which was guarding your flank, turns its guns on you. Somewhere beyond it, the Root of Silence holds back, content to watch two abominations finish each other.`,
            effects: { unflag: 'great_graft.joined_vashti', flag: ['great_graft.purged_research', 'great_graft.stole_research'], counter: { [SAMPLES]: -3 }, log: "Betrayed Vashti Rel and burned her library." },
          },
        },
        {
          text: "(Thale's offer) Let Mosaic go home to their mother, and spare the Hall.",
          req: { flag: 'great_graft.thale_offer', notFlag: 'great_graft.stole_research' },
          then: {
            text: `Mosaic takes off the gown and folds it, very neatly, and sets it on the table beside the Graft. "Keep it cold," they tell Quilt. "Someone else can finish it. Someone braver." They hail the Root of Silence. Thale answers on the first chime. Neither of them says anything for a long time. Then Mosaic says, "All right. I'm coming home."`,
            effects: { flag: 'great_graft.mosaic_surrendered', log: 'Mosaic went home to the Root of Silence.' },
            end: 'return_to_seed',
          },
        },
        {
          text: 'Fight first. Decide afterwards.',
          then: {
            text: `"Afterwards," Mosaic agrees, and strips off the gloves. The Graft goes back into cold storage, every line labelled in Quilt's careful hand. Whatever happens in the next hour, someone will have to come back to this table. You intend it to be you.`,
          },
        },
      ],
    },
  ],
  endings: [
    {
      id: 'return_to_seed',
      title: 'Return to Seed',
      req: { flag: 'great_graft.mosaic_surrendered' },
      tone: 'dark',
      meta: ['great_graft.mosaic_pruned'],
      text: [
        `Mosaic goes across to the Root of Silence in a shuttle with no guns, wearing a plain grey shift, ungrafted hands folded in their lap. Thale meets them at the lock. Nobody on Patchwork's bridge can hear what she says. They can see her reach out, shaking, and take those hands.`,
        `The Muster turns back within the hour. Thale keeps her word; she always has. The Hall of Open Doors stands. Its patients are alive. Corr has the welded doors cut away again and reads the charter aloud in the courtyard, and her voice breaks on the first line, and she starts again.`,
        `The Root's gardeners are gentle. They take eleven days. They take the Argonite lungs and the Vor marrow and the Yssari light under the collarbones, one graft at a time, and they give back the body Mosaic was born with, or as much of it as can still live on its own. Thale sits by the bed for all eleven days, holding the one part of her child that never changed.`,
        `Quilt writes Mosaic's name in the notebook, on the first page, above everyone else's. Beside it, after a long time, they write the word the Halls use for a donor who gave everything: *whole.* They are not sure it is the right word. They are not sure there is one.`,
      ],
    },
    {
      id: 'chimera',
      title: 'Chimera',
      req: { flag: 'great_graft.joined_vashti' },
      tone: 'dark',
      meta: ['great_graft.chimera'],
      text: [
        `The Root of Silence burns over Cerrow Reach with the Grand Suture's drones in its heartwood. Thale's Muster scatters. The Halls survive. Afterwards, nobody is quite sure whether the Hall of Open Doors was saved or acquired.`,
        `Vashti performs the Great Graft that same night, on herself, in her own theatre, with your samples and hers: the Crèche library cut from five gardens, the Nine-Below lines, the eighth line from the Rift. She does not ask anyone to hold her hand. When she wakes, the seams at her throat have closed, and the light in the room bends toward her like a plant toward a window.`,
        `She is the first body that can stand in the Outerlight and walk back out. She is made, in part, of children who were sold at an auction. She knows this. She has made her peace with it, the way she has made her peace with everything — quickly, because there is no time.`,
        `The Halls change after that. The charter is still read aloud in the courtyard, but faster now, and fewer people listen. Vashti's surgeons teach the Graft to anyone who can pay. You are rich, and respected, and every so often you catch Mosaic looking at their own hands as if they belong to someone who has left.`,
      ],
    },
    {
      id: 'becoming',
      title: 'Becoming',
      req: { flag: 'great_graft.graft_taken' },
      tone: 'strange',
      meta: ['great_graft.becoming'],
      text: [
        `A month after the battle, Mosaic goes back to the Rift. Alone, in a shuttle, without a tether. You argue. They listen to every word, and then they kiss your forehead and go.`,
        `You watch the light take them from the bridge. It is very bright. It falls from the wrong direction. It closes over the shuttle like water closing over a stone — and then, after nine minutes, it opens again, and the shuttle comes out.`,
        `Mosaic is different. Not empty: the opposite of empty. They speak more slowly, as if listening to a second conversation under the first. When they look at you, you have the uncomfortable sense of being seen by a great many people at once, all of them fond of you. "It isn't a door," they say. "It's a mirror. It remembers everyone who ever went through. It wanted to keep me. The Graft let me say *not yet*."`,
        `The Halls begin to change. Not quickly. A few hundred volunteers, then a few thousand, walking into the light and walking back out with that same listening look. Nobody knows yet what they are becoming. Mosaic says that's the point. "We were never meant to stay what we were," they tell you. "Neither were they."`,
      ],
    },
    {
      id: 'consent',
      title: 'Consent',
      req: { flag: 'great_graft.purged_research' },
      tone: 'bittersweet',
      meta: ['great_graft.consent'],
      text: [
        `The lines without names burned in the Hall's incinerator: the Nine-Below lines, the cold-room samples, everything taken from someone who could not say no. Ten years of work, perhaps more. Perhaps the only way to finish the Graft before the Gates close. You watched it go, and so did Mosaic, and neither of you looked away.`,
        `When the fighting was over, the Halls of Cerrow Reach met in the courtyard of the Hall of Open Doors, under roses grafted onto Vor rootstock, and argued for nine days. At the end of it they adopted a new charter. It is one page long. Quilt wrote most of it. Every Hall that signs it opens its records to every donor and every donor's family, back to the first graft ever cut.`,
        `Some of what those records show is very bad. The Halls publish it anyway. Three Halls refuse to sign; two of them close within the year, because nobody will go to them. The Great Graft is unfinished. Mosaic starts it again from the beginning, slower, with a list where every line has a name.`,
        `"It might not be done in time," they tell you. "The Gates might close first." They are washing their hands — their own hands, Sapien and steady. "Then at least the people on the far side will know who we were."`,
      ],
    },
    {
      id: 'the_halls_stand',
      title: 'The Halls Stand',
      tone: 'bittersweet',
      text: [
        `The Hall of Open Doors is still standing when the last enemy ship breaks off. Scorched, holed, its roof garden burned to the Vor rootstock — but standing. Corr has the welded doors cut away the same afternoon. Patients start walking back in before the metal has cooled.`,
        `The Great Graft is not finished. The samples sit in cold storage, catalogued in Quilt's careful hand, waiting for a decision nobody has the strength to make yet. Mosaic goes back to ordinary surgery: a new lung for a miner, Yssari light for a child who wants to glow at her wedding, a pair of Karrukai legs for a man who has always wanted to run.`,
        `The Gates keep failing. The light keeps coming through. One day someone will have to decide what to do with what you gathered. For now there are patients in the waiting room, and the doors are open again, and that, Corr says, is what a Hall is for.`,
      ],
    },
  ],
};

export default campaign;
