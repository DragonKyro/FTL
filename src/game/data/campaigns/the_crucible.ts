import type { CampaignDef, ChoiceDef, Cond, Outcome } from '../../types';

// The Crucible — a Concordat lancer's trial by fire, and the founding lie
// beneath the Concordat itself. Shares its world with The Last Dispatch and
// The Tainted Heir (Vey, Osei, the Brannoc Abandonment, the Triage Roster).

const ENG = { 'the_crucible.engagements': 1 };

/** Any retreat — engine-set, campaign-set, or turning away mid-engagement. */
const FAILED: Cond = { any: [{ flag: 'run.fled' }, { flag: 'the_crucible.fled' }, { flag: 'the_crucible.broke_off' }] };

const FLED: Outcome = {
  text: `The Iron Lance spools its drive and goes. Nobody aboard says the word. Hask logs the retreat himself, in full, because a sergeant does not let anyone else write that line. By the next beacon the Tribunal has it too. Engagements without retreat: the count goes back to nothing, and the Crucible with it.`,
  effects: { flag: 'the_crucible.fled', log: 'Retreated under fire. The Crucible is broken.' },
};

const OPEN_PACKET = {
  flag: 'the_crucible.knows',
  codex: 'truth.1',
  meta: 'the_crucible.brannoc_truth',
  log: 'Read Hold Order Nine.',
};

/** After Tane is taken by force: read her packet, or hand it over sealed. */
const AFTER_CAPTURE: ChoiceDef[] = [
  { text: 'Open the packet.', then: { effects: OPEN_PACKET, next: 'the_crucible.files' } },
  {
    text: 'Hand her and the packet to Internal Order, unopened.',
    then: {
      text: `Internal Order's collection ship takes Tane aboard in restraints and the packet in a sealed case. She doesn't look back. Nine days later her name appears on a Tribunal circular: *died in custody, cardiac*. She was thirty-one. Daubrecht sends a commendation and a case of good brandy. Hask drinks none of it. Neither, you notice, does anyone else.`,
      effects: { flag: 'the_crucible.handed_tane', rep: { concordat: 1 }, loot: 'mid', log: 'Handed Captain Tane to Internal Order, files unread.' },
    },
  },
];

const GRIM_FIGHT = {
  faction: 'concordat' as const,
  template: 'cruiser',
  strength: 2,
  name: 'Grim Arithmetic',
  surrender: true,
};

const GRIM_WIN: Outcome = {
  text: `The *Grim Arithmetic* was never here officially, so it cannot have been destroyed officially. Its wreck carries no transponder and its crew carry no names, only Internal Order serials. In its hold you find a second copy of Tane's arrest warrant, already stamped *deceased*. The date on the stamp is tomorrow's.`,
  effects: { counter: ENG, loot: 'high', rep: { concordat: -1 }, log: 'Destroyed the Internal Order ship Grim Arithmetic.' },
};

const GRIM_SURRENDER: Outcome = {
  text: `The *Grim Arithmetic*'s captain strikes, then asks — almost politely — that you not mention him to Marshal Daubrecht. He hands over his fuel, his missiles and his orders, which are three lines long and end with *no survivors to be logged*. You let him limp away. He will report something. It will not be the truth.`,
  effects: { counter: ENG, loot: 'mid', missiles: 3 },
};

const campaign: CampaignDef = {
  id: 'the_crucible',
  ship: 'iron_lance',
  title: 'The Crucible',
  tagline: 'Seven engagements. No retreat. One page you were never meant to read.',
  faction: 'concordat',
  difficulty: 4,
  themes: 'Rule by sword against rule by council; grief made into a state; the founding lie of the Iron Concordat.',
  intro: [
    `The Iron Lance was built around a gun. The Spinal Mount runs two-thirds of the keel, and everything else — the shield generators, the bunks, the medbay with its one good bed — was fitted in afterwards by people who would have to live beside it. It smells of hot iron and Concordat tea, which also smells of hot iron.

You command it now. It has been entered in the Crucible: seven engagements without a single retreat. Survive them, and Marshal Idris Vey puts your name in the Iron Crucible, the squadron that is going to end the war.`,
    `Your crew came with the ship. Sergeant Hask was fourteen on the Fourth Lift out of Brannoc; his brother stayed behind to load the Sixth. Krrish is a Karrukai shock-trooper, six legs and a clicking laugh, who obeys orders that make visceral sense and ignores the rest. Meridian is a Vor gunner with an internal clock accurate to the millisecond, who has never been late for anything, including grief. Brand is a Cindral conscript from a rim farm-world. They run at nine hundred degrees and apologise for the scorch marks.`,
    `Twenty-three years ago the Brannoc Gate began to fail, and the Consilium Assembly voted two hundred and twelve to two hundred and nine not to send the fleet. Commodore Idris Vey ran six Lifts through the dying Gate with militia ships and borrowed freighters. Five got out. The Sixth never launched, and nine hundred thousand people froze on Brannoc Low that winter. One of them was his daughter.

The Concordat was born of that winter. It is hard and frightened, and it keeps its promises. Vey says strength is the only mercy left in the galaxy. You are about to find out what it costs.`,
  ],
  rules: { noFlee: true, startRep: { concordat: 4, consilium: -4 } },
  sectors: [
    {
      name: 'Brannoc Station',
      types: ['brannoc_reach'],
      beats: [
        { event: 'the_crucible.induction', place: 'near' },
        { event: 'the_crucible.first_blood', place: 'exit' },
      ],
    },
    {
      name: 'The Warfront',
      types: ['concordat_front'],
      beats: [
        { event: 'the_crucible.pack', place: 'mid' },
        { event: 'the_crucible.picket', place: 'exit' },
      ],
    },
    {
      name: 'Corrow Downs',
      types: ['consilium_rim'],
      beats: [
        { event: 'the_crucible.brand_home', place: 'mid' },
        { event: 'the_crucible.conscription', place: 'exit' },
      ],
    },
    {
      name: 'The Dead Gates',
      types: ['concordat_front'],
      beats: [
        { event: 'the_crucible.quell', place: 'near' },
        { event: 'the_crucible.pilgrim', place: 'mid' },
      ],
    },
    {
      name: 'Sallis Junction',
      types: ['concordat_front'],
      beats: [
        { event: 'the_crucible.trail', place: 'mid' },
        { event: 'the_crucible.deserter', place: 'exit' },
      ],
    },
    {
      name: 'The Wall of Names',
      types: ['brannoc_reach'],
      beats: [
        { event: 'the_crucible.hask', place: 'near', req: { flag: 'the_crucible.knows', crewNamed: 'Sergeant Hask' } },
        { event: 'the_crucible.quell_call', place: 'mid', req: { flag: ['the_crucible.knows', 'the_crucible.quell_informant'] } },
        { event: 'the_crucible.daughter', place: 'exit', req: { flag: 'the_crucible.knows' } },
        { event: 'the_crucible.daughter_unknowing', place: 'exit', req: { notFlag: 'the_crucible.knows' } },
      ],
    },
    {
      name: 'The Quorum Line',
      types: ['consilium_core'],
      beats: [
        { event: 'the_crucible.lifeboats', place: 'mid' },
        { event: 'the_crucible.assault', place: 'exit', req: { notFlag: 'the_crucible.defected' } },
        { event: 'the_crucible.assault_defected', place: 'exit', req: { flag: 'the_crucible.defected' } },
      ],
    },
    {
      name: 'The Core',
      types: ['consilium_core'],
      beats: [
        {
          event: 'the_crucible.weight',
          place: 'near',
          req: { flag: ['the_crucible.knows', 'the_crucible.kept_silent'], notFlag: ['the_crucible.told_vey', 'the_crucible.defected'] },
        },
        { event: 'the_crucible.knives', place: 'near', req: { flag: 'the_crucible.told_vey', notFlag: ['the_crucible.vey_believes', 'the_crucible.defected'] } },
        { event: 'the_crucible.osei_terms', place: 'near', req: { flag: 'the_crucible.defected' } },
      ],
    },
  ],
  finale: {
    preEvent: 'the_crucible.last_gate',
    bosses: [
      {
        req: { flag: 'the_crucible.defected' },
        boss: 'throne_of_ash',
        intro: 'The Throne of Ash turns away from the Quorum Line to face you, and every gun Idris Vey owns turns with it.',
      },
      {
        boss: 'unanimous',
        intro: 'Unanimous moves off the last station of the Line: a cathedral of a warship, opening its gunports in anger for the first time in its life.',
      },
    ],
  },
  events: [
    // ───────────── Sector 1: Brannoc Station ─────────────
    {
      id: 'the_crucible.induction',
      title: 'The Wall of Names',
      speaker: { name: 'Marshal Idris Vey', species: 'sapien', faction: 'concordat' },
      text: `Brannoc Station's memorial is a single wall of black foundry glass, nine hundred thousand names long, and it is warm to the touch: the Tribunal pipes reactor heat through it so the names never frost over.

Marshal Idris Vey speaks to the new Crucible class without notes. The vote, the recall, the six Lifts, the moon that went cold. He does not say his daughter's name. Everyone knows it anyway: *Kaia Vey, 19*, at eye level, polished by hands.

"Seven engagements," he says. "No retreat. Not because retreat is shameful. Because the next Lift is always waiting on you."

Afterwards, Marshal Oskar Daubrecht — thin, courteous, Internal Order — finds you by the tea urn. "Every Crucible ship carries a Tribunal Observer. Purely advisory." Behind him a Mhirsa lieutenant in grey stands at rest, watching you the way Mhirsa watch everyone: as a possible owner.`,
      choices: [
        {
          text: 'Welcome the Observer aboard.',
          then: {
            text: `Lieutenant Ressa Tahl shakes your hand once, hard, and stows a single kit bag beside the medbay. "I report what I see, Captain. I do not report what I am not shown." It is either a warning or an offer. Hask approves: an Observer means the Tribunal is watching, and Hask has always wanted the Tribunal to watch him.`,
            effects: { crew: { species: 'mhirsa', name: 'Lieutenant Ressa Tahl' }, flag: 'the_crucible.observer', rep: { concordat: 1 }, log: 'Took a Tribunal Observer aboard.' },
          },
        },
        {
          text: 'Decline. "The Crucible answers to the Marshal."',
          then: {
            text: `Daubrecht's smile does not move. "Of course. The Marshal's captains are the Marshal's." He writes something on a slate, which is how Internal Order says goodbye. Across the hall Vey catches your eye and gives a small nod — the first sign you have seen that he and his own Tribunal are not quite one animal.`,
            effects: { flag: 'the_crucible.refused_observer', rep: { concordat: -1 } },
          },
        },
        {
          text: '(Karrukai) Let Krrish introduce themselves to the Observer.',
          req: { species: 'karrukai', crewNamed: 'Krrish' },
          then: {
            text: `{sp:karrukai} unfolds from the wall, all six legs, and smells Lieutenant Tahl very thoroughly from boots to collar. Then they click — the long rattle Karrukai use for *food, probably*. Tahl does not flinch, which is impressive. Daubrecht does, which is useful. "Perhaps a ship with fewer variables," he murmurs. The Observer is reassigned. Nobody writes anything down. You assume someone remembers.`,
            effects: { flag: 'the_crucible.refused_observer' },
          },
        },
      ],
    },
    {
      id: 'the_crucible.first_blood',
      title: 'First Blood',
      speaker: { name: 'Bureau Survey Officer', species: 'drevant', faction: 'consilium' },
      text: `Engagement one waits at the exit beacon, exactly where the Tribunal said it would: a Consilium Ninth Bureau cutter, the *Marginal Note*, parked in the shadow of the Brannoc foundry-yards with every sensor it owns pointed at the slipways.

It sees you. It does not run. It hails, in a voice as dry as a ledger. "Concordat lancer, this is a survey vessel. We are measuring the Brannoc Gate's decay rate. Your engineers want these numbers as badly as ours do. I'll trade them for a clean jump out."

Hask is already at the weapons board. "Bureau. They don't survey. They count targets."

Meridian, without looking up: "Their dish is aimed at the Gate, not the yards. Mostly."`,
      choices: [
        {
          text: 'Engage. This is what the Crucible is for.',
          then: {
            text: `"Engagement one," Hask breathes, and it sounds like a prayer. The cutter's shields come up a heartbeat after your guns do. Its captain stops talking mid-sentence and starts flying, which is the most honest thing a Bureau officer has done all year.`,
            fight: { faction: 'consilium', template: 'scout', strength: 0, name: 'Marginal Note', surrender: true },
            win: {
              text: `The *Marginal Note* breaks apart above the slipways and the foundry crews cheer on the open band. The Tribunal logs your first engagement before the debris has cooled. In the wreck you find its survey core intact: the Brannoc Gate's pulse, measured to the microsecond over six months. Meridian reads it twice and does not speak for an hour.`,
              effects: { counter: ENG, loot: 'low', log: 'Engagement one: the Marginal Note, over Brannoc.' },
            },
            surrender: {
              text: `The cutter strikes its colours and transmits its survey core as the price of its crew. The Tribunal counts a surrender as an engagement won; the foundry crews, who wanted fireworks, are disappointed. The data is a decay curve for the Brannoc Gate. Meridian reads it twice and does not speak for an hour.`,
              effects: { counter: ENG, loot: 'mid' },
            },
            fled: FLED,
          },
        },
        {
          text: '(Spinal Mount) Open with the keel gun before they finish talking.',
          req: { system: 'artillery' },
          then: {
            text: `The Spinal Mount fires on its own schedule, and its schedule is now. The whole ship rings like a struck bell. The cutter's engines flare and stutter; it is still trying to finish its sentence when you close to pulse range.`,
            fight: { faction: 'consilium', template: 'scout', strength: -1, name: 'Marginal Note', surrender: true },
            win: {
              text: `It is over almost before it began. The foundry crews cheer; the Tribunal logs engagement one; Hask grins for the first time since you met him. In the wreck you find the cutter's survey core: the Brannoc Gate's pulse over six months, measured to the microsecond. Meridian reads it twice and goes quiet.`,
              effects: { counter: ENG, loot: 'low', log: 'Engagement one: the Marginal Note, opened by the Spinal Mount.' },
            },
            surrender: {
              text: `The crippled cutter strikes before your second volley and hands over its survey core as the price of its crew. The Tribunal logs a won engagement. The data is a decay curve for the Brannoc Gate, and Meridian, who reads it twice, will not say what it shows.`,
              effects: { counter: ENG, loot: 'mid' },
            },
            fled: FLED,
          },
        },
        {
          text: 'Take the trade. Let them jump.',
          then: {
            text: `The Bureau officer keeps their word, which surprises everyone: a clean data packet, the Brannoc Gate's decay curve, annotated in a neat civil hand — *worse each time something goes through*. Then they jump. Hask says nothing, very loudly. The Tribunal does not count this as an engagement. Somewhere in the Consilium, someone notes the Iron Lance's hull number in a column marked *odd*.`,
            effects: { flag: 'the_crucible.osei_trust', reveal: 'map', rep: { concordat: -1 }, log: 'Let a Bureau cutter go in exchange for Gate data.' },
          },
        },
      ],
    },

    // ───────────── Sector 2: The Warfront ─────────────
    {
      id: 'the_crucible.pack',
      title: 'The Pack Pens',
      speaker: { name: 'Depot Quartermaster', species: 'sapien', faction: 'concordat' },
      text: `Forward Depot Kessel keeps its Karrukai shock-troops in pens that used to be cargo bays. The air is thick with pheromone; Krrish's hackles rise the moment the airlock cycles.

The quartermaster, a tired Sapien with a burn-scarred jaw, explains. A pack of six was ordered to hold a breach on the *Unbowed* while the crew evacuated. They held it. Then, when the crew was clear, they left too. Insubordination under fire. The pack is to be "decommissioned" at end of shift.

"They're good," the quartermaster admits. "They just don't die on cue. If a Crucible captain signs for one, the paperwork goes away."

Six long heads turn toward you through the bars. The smallest is clicking at Krrish, very fast.`,
      choices: [
        {
          text: 'Sign for the young one.',
          then: {
            text: `You sign, and pay the "handling fee". The young one — Tchekka, as near as anyone can render it — comes out of the pen low and fast and goes straight to Krrish, and the two of them knock heads hard enough to hear. The other five watch you leave. You do not look back. Krrish does, all the way to the airlock.`,
            effects: { crew: { species: 'karrukai', name: 'Tchekka' }, flag: 'the_crucible.pack', scrap: -15, log: 'Signed for a condemned Karrukai, Tchekka.' },
          },
        },
        {
          text: '(Karrukai) Let Krrish talk to the pack.',
          req: { species: 'karrukai', crewNamed: 'Krrish' },
          then: {
            text: `{sp:karrukai} presses their face to the bars and clicks for a long time. When they step back, the pens go quiet. That night the depot's power fails for four minutes. In the morning the pens are empty, the quartermaster's armoury is lighter, and Tchekka is asleep in your cargo bay as if they had always been there. Nobody can prove anything. The Tribunal tries.`,
            effects: { crew: { species: 'karrukai', name: 'Tchekka' }, flag: 'the_crucible.pack', loot: 'mid', rep: { concordat: -1 }, log: 'The Kessel pack escaped. One of them stayed.' },
          },
        },
        {
          text: "Leave them. The Crucible can't carry a crew that won't take orders.",
          then: {
            text: `Krrish does not argue; Karrukai rarely argue. But they stop eating for two days, and at the next beacon they put a fist through a bulkhead panel with great care, exactly where it will cost you most to replace. Hask calls it insubordination. Meridian calls it grief. Both of them are right, and neither of them says so to Krrish.`,
            effects: { hull: -2, damageSystem: 'doors' },
          },
        },
      ],
    },
    {
      id: 'the_crucible.picket',
      title: 'The Corran Gap',
      speaker: { name: 'Commander Ines Dorrance', species: 'sapien', faction: 'consilium' },
      text: `Engagement two: a Consilium picket holds the Corran Gap, a narrow lane between two dead Gates that the Concordat needs for its supply trains. Your orders are to clear it.

The picket is the *Fair Hearing*, an elderly gunship with a brand-new paint job. Behind it, half-hidden in the Gap's dust, a hospital barge — the *Mercy Clause* — is loading wounded from a skirmish two days old. Some of them are Concordat prisoners; your sensors can tell by the uniforms on the stretchers.

The picket's commander hails. She sounds like she hasn't slept. "Give me six hours to clear the barge and I'll strike my colours and give you the Gap. Push now, and the barge is in the crossfire."

Six hours is not in your orders.`,
      choices: [
        {
          text: 'Push now. Orders are orders.',
          then: {
            text: `You push. The *Fair Hearing* swings to put itself between your guns and the barge, which is either very brave or very stupid; in your experience it is usually both. Commander Dorrance does not hail again. She doesn't need to. Her gunports say everything.`,
            fight: { faction: 'consilium', template: 'gunship', strength: 0, name: 'Fair Hearing', surrender: true },
            win: {
              text: `The picket goes dark. The *Mercy Clause* limps out of the Gap with holes in its flank and half its wounded. The Tribunal logs a clean engagement. Brand watches the barge until it is gone. Hask says the Consilium should never have parked a hospital in a war. He says it twice, as though the first time didn't take.`,
              effects: { counter: ENG, loot: 'mid', log: 'Engagement two: cleared the Corran Gap by force.' },
            },
            surrender: {
              text: `Dorrance strikes her colours with the barge still loading. You let it finish — there is nothing in your orders about stopping it, either — and the Tribunal logs an engagement won by surrender. She sends a single line as you pass: *I'll remember the hull number.* It is not clear how she means it.`,
              effects: { counter: ENG, loot: 'mid', flag: 'the_crucible.spared_barge' },
            },
            fled: FLED,
          },
        },
        {
          text: 'Give her the six hours.',
          then: {
            text: `You hold position for six hours and log it as "repositioning". The barge clears. The *Fair Hearing* strikes exactly when promised, and Commander Dorrance sends a single line: *I'll remember the hull number.* The Tribunal logs the engagement as won by surrender, which is technically true. Daubrecht's office asks for the timestamps. Meridian provides them. They are, for once, slightly wrong.`,
            effects: { counter: ENG, loot: 'low', flag: ['the_crucible.spared_barge', 'the_crucible.osei_trust'], log: 'Gave a Consilium hospital barge six hours.' },
          },
        },
        {
          text: '(Missile) Put a Breacher across their bow and give them six minutes, not six hours.',
          req: { weaponFamily: 'missile' },
          then: {
            text: `The warhead detonates a hundred metres off the picket's nose, close enough to blister the new paint. You hail: six minutes, then the next one comes in. The barge's engines light in four. The *Fair Hearing* strikes in five. Nobody dies in the Corran Gap today, which in this war counts as a minor miracle and in the Tribunal's ledger counts as an engagement.`,
            effects: { missiles: -1, counter: ENG, loot: 'low', flag: ['the_crucible.spared_barge', 'the_crucible.osei_trust'] },
          },
        },
      ],
    },

    // ───────────── Sector 3: Corrow Downs ─────────────
    {
      id: 'the_crucible.brand_home',
      title: "Brand's Town",
      speaker: { name: 'Brand', species: 'cindral', faction: 'concordat' },
      text: `The next assignment comes down with the course: Corrow Downs, a rim farming colony the Consilium struck off its Triage Roster last spring. The Concordat has offered it protection in exchange for conscripts. Corrow Downs has said no. You are to change its mind.

Brand reads the orders and goes very still, which for a Cindral means their shell stops ticking as it cools.

"That's home," they say. "That's my mother's ash-field. They drafted me out of that town two years ago. Same deal. Same lancer, probably." A pause. "Captain, can I go down first? Alone, before Hask's people. She doesn't know I'm alive."

Hask, from the doorway: "A conscript walking into a refusing colony ahead of the enforcement team. You know how that reads."`,
      choices: [
        {
          text: 'Go. Take a shuttle, take a day.',
          then: {
            text: `Brand comes back eighteen hours later smelling of woodsmoke and carrying a clay jar of ash-field soil they will not explain. "She says hello. She says the council will listen to a captain who let her see her child. She also says if you burn the grain stores she'll come up here herself." Hask logs the shuttle trip as reconnaissance. It is not his best handwriting.`,
            effects: { flag: 'the_crucible.brand_trust', fuel: -1, log: 'Let Brand go home for a day.' },
          },
        },
        {
          text: 'No. We go down together, in uniform.',
          then: {
            text: `Brand nods, because conscripts learn to nod. They ride the shuttle beside Hask in a dress tunic that doesn't quite fit a body that runs at nine hundred degrees, and when the hatch opens on the town square they are the first thing Corrow Downs sees: one of its own, in Concordat grey, standing behind a sergeant with a list.`,
            effects: { rep: { concordat: 1 } },
          },
        },
        {
          text: '(Cindral) Ask Brand what the town will do if we come in hard.',
          req: { species: 'cindral', crewNamed: 'Brand' },
          then: {
            text: `{sp:cindral} tells you flatly: two armed haulers and a grudge, a council that meets in the grain exchange, and people who will give up anything except their children. "They'll fight for those. I would." They draw the town on the galley table with a fingertip, lines smoking faintly. It is very detailed. It is also, you notice, a map of where not to land.`,
            effects: { flag: 'the_crucible.brand_trust', reveal: 'map' },
          },
        },
      ],
    },
    {
      id: 'the_crucible.conscription',
      title: 'The Grain Exchange',
      speaker: { name: 'Council Chair Tessellate', species: 'ferran', faction: 'independent' },
      text: `Corrow Downs' council meets in the grain exchange, under a ceiling painted with a harvest that hasn't come in three years. Forty farmers, a schoolteacher, a priest of no order you recognise. They have the Triage Roster page on the table — someone leaked it — with their colony's name struck through in Admiralty ink.

"The Consilium decided we were already dead," says the council chair, a heavy Ferran who speaks very slowly. "Your Concordat says we can live if we give you one in ten. We would like to know, Captain, what the difference is."

Hask has the list. The Tribunal's quota is six thousand. The Downs' two armed haulers hover above the square, very obviously not landing.

Brand, if they are here, stands at the back of the hall looking at the floor.`,
      choices: [
        {
          text: 'Enforce the quota. One in ten.',
          random: [
            {
              weight: 2,
              text: `Hask reads names. Nobody runs. That is the worst of it: the way they simply step forward, one in ten, and their families stand very straight. You lift six thousand conscripts in three days, and the Tribunal assigns one to your ship — a young Ferran named Slate, who climbs the ramp very slowly and politely and looks at no one. One morning Brand's bunk is empty, and the shuttle log has been wiped with a professional's care.`,
              effects: { flag: 'the_crucible.enforced', rep: { concordat: 2, consilium: -1 }, loseCrewNamed: 'Brand', crew: { species: 'ferran', name: 'Slate' }, log: 'Enforced the Corrow Downs quota. Brand deserted.' },
            },
            {
              weight: 1,
              text: `You get as far as the third name. Then the Downs' two armed haulers come in low over the exchange roof, the square scatters, and Hask is shouting for the shuttle. The colony has decided what the difference is, and has decided to show you. Their lead hauler is painted with a single word: *ANSWER*.`,
              fight: { faction: 'independent', template: 'fighter', strength: -1, name: "Corrow's Answer", surrender: true },
              win: {
                text: `The haulers burn in the wheat. You lift six thousand conscripts over the wreckage, and the Tribunal counts it as an engagement, which it was. Brand watched the haulers fall from the shuttle window. They have not said a word since, and they have stopped apologising for the scorch marks.`,
                effects: { flag: 'the_crucible.enforced', counter: ENG, rep: { concordat: 2, consilium: -1 }, loot: 'low' },
              },
              surrender: {
                text: `The haulers set down in the wheat with their engines smoking, and their crews walk out with their hands up and their faces set. The quota is lifted in three days. The Tribunal logs an engagement. Brand helps carry the wounded militia to the town clinic, and nobody stops them.`,
                effects: { flag: 'the_crucible.enforced', counter: ENG, rep: { concordat: 2, consilium: -1 }, loot: 'low' },
              },
              fled: FLED,
            },
          ],
        },
        {
          text: 'Volunteers only — and a Concordat picket over the Downs in return.',
          then: {
            text: `Hask's jaw works. "The quota is six thousand." You get eleven hundred volunteers, mostly young, mostly angrier at the Consilium than in love with you. You leave a picket over the Downs and file a report that uses the word "exceeded" in a creative sense. The Tribunal docks your standing. The Downs sends a crate of last year's grain to your shuttle bay, with no note.`,
            effects: { flag: 'the_crucible.negotiated', rep: { concordat: -1 }, loot: 'low', log: 'Took volunteers only at Corrow Downs.' },
          },
        },
        {
          text: '(Vor) Have Meridian draw up a roll that shows the quota met.',
          req: { species: 'vor', crewNamed: 'Meridian' },
          then: {
            text: `{sp:vor} produces a conscription roll in forty minutes: six thousand names, birth dates, medical grades and assignment codes, consistent to the last checksum. Most of the names are borrowed from the Wall of Names. "Nobody audits the dead," Meridian says. The Downs keeps its children. The Tribunal gets its numbers. Somewhere in Internal Order, a file now exists that could hang you.`,
            effects: { flag: 'the_crucible.false_roll', rep: { concordat: 1 }, log: 'Filed a false conscription roll, written in the names of the dead.' },
          },
        },
        {
          text: "(Cindral) Let Brand speak to the hall. It's their town.",
          req: { flag: 'the_crucible.brand_trust', species: 'cindral', crewNamed: 'Brand' },
          then: {
            text: `Brand walks to the front and says nothing clever. That the Concordat fed them, armed them, and let them come home once. That it is a hard, frightened country that keeps its promises. Then: "Don't send your children. Send the ones who want to go." Three thousand come, among them a Drevant tractor mechanic named Tally who insists on your ship. Hask writes Brand up for unauthorised address, then tears it up.`,
            effects: { flag: 'the_crucible.negotiated', rep: { concordat: 1 }, crew: { species: 'drevant', name: 'Tally' }, log: 'Brand talked Corrow Downs into volunteering.' },
          },
        },
        {
          text: "Tell them the Consilium's own Assembly is tearing itself apart over the Meren's Rest leak.",
          req: { meta: 'last_dispatch.open_record' },
          then: {
            text: `They have heard. Everyone on the rim has heard: a courier carried the Triage Roster into the Assembly itself, and now the Consilium is promising to reinstate struck colonies. "Promising," says Tessellate, very slowly. But the room changes. Two thousand volunteer, to make sure somebody keeps a promise. The Tribunal is annoyed to be helped by Consilium scandal.`,
            effects: { flag: 'the_crucible.negotiated', rep: { concordat: -1, consilium: 1 }, loot: 'low' },
          },
        },
      ],
    },

    // ───────────── Sector 4: The Dead Gates ─────────────
    {
      id: 'the_crucible.quell',
      title: 'The Quartermaster-Marshal',
      speaker: { name: 'Marshal Hester Quell', species: 'sapien', faction: 'concordat' },
      text: `Marshal Hester Quell inspects Crucible ships personally, which is to say she walks through yours in a quilted coat, touching things. She is the oldest of the Seven, the Tribunal's supply Marshal, and she has fed the Concordat through twenty-three winters. At the medbay she asks how many beds you have. One good one.

"At Brannoc Low we had nine thousand," she says. "Field hospitals in the lift-yards. It is astonishing how fast nine thousand fill."

In the galley she gets to the point. "Idris grieves in public. The Tribunal worries his grief makes policy. A Crucible captain is close to him. If he ever says anything rash, I would want to know first. I can make the Lance a better ship."

She leaves a requisition chit on the table: a Mass Driver. Unsigned.`,
      choices: [
        {
          text: 'Sign it. Watching the Marshal is not betraying him.',
          then: {
            text: `You sign. The Mass Driver arrives within a day in Quell's own supply seals, and Quell sends a courteous note asking how the Marshal seemed at dinner. You answer with something true and useless. You will be answering for a while. Hask is thrilled with the gun and does not ask where it came from, which is the first thing he has ever not asked.`,
            effects: { weapon: 'mass_driver', flag: 'the_crucible.quell_informant', rep: { concordat: 1 }, log: "Became Marshal Quell's eyes on the Marshal." },
          },
        },
        {
          text: 'Hand the chit back. "Ask him yourself, Marshal."',
          then: {
            text: `Quell folds the chit twice and pockets it without offence. "Good," she says, and you cannot tell whether she means it. At the airlock she pauses. "We all made hard choices at the Gate mouth, Captain. Idris made his on the Fifth Lift. The rest of us made ours on the ground." She does not explain. You will think about it later, more than you want to.`,
            effects: { rep: { concordat: -1 } },
          },
        },
        {
          text: '(Sensors 2+) Sign it — and keep the galley sensors recording.',
          req: { system: 'sensors', systemLevel: 2 },
          then: {
            text: `You sign, and the galley's internal sensors log everything: the offer, the chit, the word *rash*, Quell's hand flat on the table. The Mass Driver arrives in a day. The recording sits in a partition Meridian labels GALLEY TEMPERATURE, which is the most Vor joke anyone has ever made. If you ever need to prove the Tribunal watches its own Marshal, you can.`,
            effects: { weapon: 'mass_driver', flag: ['the_crucible.quell_informant', 'the_crucible.quell_recorded'], rep: { concordat: 1 }, log: 'Recorded Marshal Quell.' },
          },
        },
        {
          text: '"You want me to be the Observer Daubrecht didn\'t get."',
          req: { flag: 'the_crucible.refused_observer' },
          then: {
            text: `Quell laughs, a dry, real sound. "Oskar watches everyone, Captain. I watch Oskar. It's how the Tribunal stays seven people instead of one." She signs the chit herself and slides it back. "Have the gun. For turning him down. I'd like at least one Crucible ship he can't read." She does not ask you for anything else. It is the most unsettling gift you have ever received.`,
            effects: { weapon: 'mass_driver', log: 'Marshal Quell gave the Lance a Mass Driver.' },
          },
        },
      ],
    },
    {
      id: 'the_crucible.pilgrim',
      title: 'Vigil of Small Mercies',
      hazard: 'gravwell',
      speaker: { name: 'Cantor of the Vigil', species: 'choir', faction: 'choral' },
      text: `Engagement three goes wrong in a new way. You are trading fire with the Consilium gunship *Amendment* over a dead Gate when a Choral pilgrim barge drops out of the Gate's last stuttering window — straight into the crossfire.

The *Vigil of Small Mercies* is a century old and full: four hundred pilgrims bound for a shrine that may no longer exist. A stray pulse has already taken its engines. It is drifting toward the dead ring's shear, where the broken field will peel its hull like fruit.

Its cantor broadcasts on every band, in a voice like a held note: "Anyone. Anyone at all."

The *Amendment* has not stopped firing. Neither, yet, have you. Breaking off to tow means turning your back mid-engagement — and the Tribunal counts that as a retreat.`,
      choices: [
        {
          text: 'Stay on target. Finish the engagement first.',
          then: {
            text: `You stay on the *Amendment*. You tell yourself you will go for the barge after. The *Amendment*'s captain, to their credit, seems to be telling themselves the same thing. Neither of you looks at the shear. Both of you can see it on every screen.`,
            fight: { faction: 'consilium', template: 'gunship', strength: 1, name: 'Amendment', surrender: true },
            win: {
              text: `By the time the *Amendment* goes dark, the *Vigil* has reached the shear. You watch the field take it apart, slowly, the way it takes everything. Some lifepods get clear. Not many. Meridian, who prays to the Echo when they think nobody is looking, sits at the gunnery board with their eyes shut and their hands still. The Tribunal logs a clean engagement.`,
              effects: { counter: ENG, loot: 'mid', rep: { choral: -2 }, log: 'Engagement three: the Amendment. The Vigil of Small Mercies was lost.' },
            },
            surrender: {
              text: `The *Amendment* strikes — too late. The *Vigil* has reached the shear, and the field takes it apart slowly while two warships watch. A handful of lifepods get clear. The Tribunal logs an engagement won by surrender. Meridian sits at the gunnery board with their eyes shut and their hands still, and nobody tells them to open them.`,
              effects: { counter: ENG, loot: 'mid', rep: { choral: -2 } },
            },
            fled: FLED,
          },
        },
        {
          text: 'Break off and tow the barge. Let the Tribunal count what it likes.',
          then: {
            text: `You turn your back on the *Amendment*, which puts two volleys into your aft plating and then — astonishingly — stops firing and helps. Together you drag the *Vigil* out of the shear. The cantor sings something over the channel that makes Meridian weep. The Tribunal logs a retreat. Hask stands at the log terminal for a long time, as if staring hard enough might change the entry.`,
            effects: { hull: -4, flag: ['the_crucible.broke_off', 'the_crucible.saved_pilgrims', 'the_crucible.osei_trust'], rep: { choral: 3, concordat: -2 }, log: 'Broke off an engagement to save four hundred pilgrims. The Crucible logged a retreat.' },
          },
        },
        {
          text: '(Engines 2+) Fight and shield them at once — put the Lance between the barge and the shear.',
          req: { system: 'engines', systemLevel: 2 },
          then: {
            text: `It is the best flying anyone aboard has ever seen, and none of it is elegant: the Lance wallowing sideways into the shear, taking the *Amendment*'s fire on its armour, nudging four hundred pilgrims clear with its flank while the guns keep working.`,
            fight: { faction: 'consilium', template: 'gunship', strength: 1, name: 'Amendment', surrender: true },
            win: {
              text: `The *Amendment* goes dark. The *Vigil* drifts clear, scraped but whole. The Tribunal logs a clean engagement, because you never once stopped firing. The cantor logs a miracle. Both records are technically correct, and only one of them will be sung about.`,
              effects: { counter: ENG, loot: 'mid', hull: -3, flag: 'the_crucible.saved_pilgrims', rep: { choral: 2 }, log: 'Engagement three: fought the Amendment and saved the Vigil.' },
            },
            surrender: {
              text: `The *Amendment* strikes, and its captain — after a long look at what you've been doing — sends a tug to help steady the barge. The *Vigil* drifts clear. The Tribunal logs an engagement won by surrender. The cantor logs a miracle and starts composing.`,
              effects: { counter: ENG, loot: 'mid', hull: -3, flag: ['the_crucible.saved_pilgrims', 'the_crucible.osei_trust'], rep: { choral: 2 } },
            },
            fled: FLED,
          },
        },
        {
          text: '(Karrukai) Send Krrish across on a line to rig a tow while the guns keep working.',
          req: { species: 'karrukai', crewNamed: 'Krrish' },
          then: {
            text: `{sp:karrukai} goes out of the airlock on a monofilament line with a tow-clamp in each forelimb and no visible concern. The Lance keeps firing. Every time you take a hit the line twangs, and every time it twangs Hask swears in a different language.`,
            fight: { faction: 'consilium', template: 'gunship', strength: 1, name: 'Amendment', surrender: true },
            win: {
              text: `The *Amendment* goes dark, and the *Vigil* comes with you on a Karrukai's tow-line, scraped and singing. {sp:karrukai} comes back aboard with frost in their fur and two broken claws, clicking with delight. The Tribunal logs a clean engagement. Nobody files the spacewalk.`,
              effects: { counter: ENG, loot: 'mid', hurtCrew: 15, flag: 'the_crucible.saved_pilgrims', rep: { choral: 2 } },
            },
            surrender: {
              text: `The *Amendment* strikes with the *Vigil* already on your line. {sp:karrukai} rides the tow all the way out of the shear, clinging to the barge's hull and clicking at the pilgrims through the viewports. The Tribunal logs a won engagement. The pilgrims log a six-legged angel.`,
              effects: { counter: ENG, loot: 'mid', hurtCrew: 10, flag: 'the_crucible.saved_pilgrims', rep: { choral: 2 } },
            },
            fled: FLED,
          },
        },
      ],
    },

    // ───────────── Sector 5: Sallis Junction ─────────────
    {
      id: 'the_crucible.trail',
      title: 'The Interval',
      speaker: { name: 'Meridian', species: 'vor', faction: 'concordat' },
      text: `The deserter's wake runs through Sallis Junction, a Gate that still works — mostly. The Concordat has been pushing supply convoys through it at triple the posted rate for a month.

You queue behind a line of ore haulers. The ring lights in sequence, the way they all do, a slow helix of pale fire. Then it hesitates. Only for a moment. The lead hauler goes through. The second goes through. The third goes in and does not come out anywhere.

The convoy master is screaming on the open band. Concordat traffic control repeats *proceed, proceed, proceed*.

Meridian has gone rigid at the gunnery board. "The interval," they say. "It has been getting longer with every transit. I've been counting since Brannoc."`,
      choices: [
        {
          text: 'Proceed. The deserter is getting away.',
          then: {
            text: `You go through. The Gate holds — for you. Behind you, traffic control is still saying *proceed*. On the far side Meridian files a precise report on the interval drift to the Concordat's technical bureau, which acknowledges it with a form reply. You will later learn the bureau has received four hundred reports like it. It has a folder.`,
            effects: { log: 'Sallis Junction swallowed an ore hauler. Meridian filed a report.' },
          },
        },
        {
          text: '(Vor) Ask Meridian to time the ring and call the jump.',
          req: { species: 'vor', crewNamed: 'Meridian' },
          then: {
            text: `{sp:vor} calls the transit to the millisecond, slipping you through in the steady part of the ring's pulse. Then, unasked, they broadcast the timing to the whole convoy: *go on my mark, not traffic control's.* Eleven haulers come through clean. The convoy master sends you fuel and a bottle of something illegal, and Meridian does not drink it, and keeps counting.`,
            effects: { fuel: 3, loot: 'low', rep: { concordat: 1 } },
          },
        },
        {
          text: 'Park across the Gate mouth and stop the convoy until the ring settles.',
          then: {
            text: `You put the Iron Lance across the Gate mouth and refuse to move. Traffic control threatens you with Internal Order. The convoy master thanks you, then curses you, because their contract penalises delay. Forty minutes later the ring steadies and the convoy goes through clean. The deserter's trail is colder now. The Gate, Meridian says, is slightly worse for every one of them.`,
            effects: { fuel: -1, rep: { concordat: -1 }, log: 'Held the convoy at Sallis Junction.' },
          },
        },
      ],
    },
    {
      id: 'the_crucible.deserter',
      title: 'The Long Division',
      speaker: { name: 'Captain Sorrel Tane', species: 'sapien', faction: 'independent' },
      text: `Marshal Daubrecht's order came on his personal key: *Captain Sorrel Tane, formerly of my staff, has deserted with classified archive material. Capture her alive. Do not access her files.* Then, unencrypted, as if typed in a hurry: *Please.*

You catch her ship, the *Long Division*, at the exit beacon, its drive cherry-red from a week of running too hot. Tane answers at once: shaved head, Internal Order collar torn off, a burn on one hand she hasn't bothered to dress.

"Daubrecht sent the Crucible. Of course he did. I won't win this, and I won't surrender to him. So: I've put a copy of what I took in a packet addressed to your ship. Read it. If you still want to take me back afterwards, I won't fight."

The packet sits in your queue under Daubrecht's seal-warning.`,
      choices: [
        {
          text: 'Disable her first. Orders, then reading.',
          then: {
            text: `You don't answer her. Meridian puts the first volley into her engines with a gunner's tenderness — enough to stop, not enough to kill. The *Long Division* fights back exactly as hard as a ship can while trying very carefully not to kill anyone.`,
            fight: { faction: 'independent', template: 'gunship', strength: 0, name: 'Long Division', surrender: true, crew: ['sapien', 'vor', 'sapien'] },
            win: {
              text: `The *Long Division* drifts, drive dead, and Tane surrenders with her hands where you can see them. She is brought aboard bleeding from the scalp, chin up. The packet is still blinking in your queue. Daubrecht's warning is still attached to it, in red, the way Internal Order likes things.`,
              effects: { counter: ENG },
              choices: AFTER_CAPTURE,
            },
            surrender: {
              text: `Tane strikes before her hull fails, as she promised. She is brought aboard with her hands bound and her chin up, and she asks for nothing except that you look at the packet. It is still blinking in your queue, Daubrecht's warning attached in red, the way Internal Order likes things.`,
              effects: { counter: ENG },
              choices: AFTER_CAPTURE,
            },
            fled: FLED,
          },
        },
        {
          text: 'Open the packet.',
          then: {
            text: `You open it while she watches your face on the channel. Halfway down the first page, she cuts her drive and lets the *Long Division* drift toward you, unshielded, guns cold. She has bet her life on what is written there, and she watches you read it like a card player who already knows the hand.`,
            effects: { ...OPEN_PACKET, counter: ENG },
            next: 'the_crucible.files',
          },
        },
        {
          text: '(Karrukai) Send Krrish across to end this without a shot.',
          req: { species: 'karrukai', crewNamed: 'Krrish' },
          then: {
            text: `Tane's crew is four people and a cat. {sp:karrukai} is through her airlock in ninety seconds and on her bridge in a hundred and ten. Nobody is badly hurt, though the cat will never trust anyone again. Tane is brought aboard with her hands bound and her chin up. The packet blinks in your queue.`,
            effects: { counter: ENG, hurtCrew: 10 },
            choices: AFTER_CAPTURE,
          },
        },
        {
          text: '(Mhirsa) Let Lieutenant Tahl talk her in.',
          req: { flag: 'the_crucible.observer', species: 'mhirsa' },
          then: {
            text: `Tahl takes the channel. Officer to officer: "I was bred to be owned, Captain Tane. I know what it is to run. I also know how running from the Concordat ends. Come aboard. I will witness what is done to you." Tane looks at the Mhirsa a long moment. Then she cuts her drive and opens her airlock, and the packet blinks in your queue.`,
            effects: { counter: ENG },
            choices: AFTER_CAPTURE,
          },
        },
      ],
    },
    {
      id: 'the_crucible.files',
      title: 'Hold Order Nine',
      speaker: { name: 'Captain Sorrel Tane', species: 'sapien', faction: 'independent' },
      text: `The packet is small. Most important things are.

A Tribunal archive page, twenty-three years old: *HOLD ORDER NINE. Sixth Lift to hold at Brannoc Gate mouth pending confirmation. Duration: forty hours. Rationale: the Reach must understand what the Consilium has done.* Seven signature lines. Five signatures. Two still sit on the Tribunal: *O. Daubrecht. H. Quell.*

Beneath it, a Concordat technical-bureau annex nobody was meant to pair with it: transit counts against decay for thirty Gates, every curve bending the same way. A margin note in an engineer's hand: *Every jump wears them. We are spending the Gates like ammunition.*

Tane, very quietly: "The Sixth Lift was loaded, Captain. It was full. They held it until the Gate closed. His daughter was on the manifest."`,
      choices: [
        {
          text: 'Hand her over to Internal Order, as ordered.',
          then: {
            text: `Internal Order's collection ship takes Tane in restraints. She doesn't look back. Nine days later her name appears on a Tribunal circular: *died in custody, cardiac*. She was thirty-one. Daubrecht sends a commendation and good brandy, and asks you to "forget the unpleasantness". You hand back the packet. You cannot hand back what you read.`,
            effects: { flag: 'the_crucible.handed_tane', rep: { concordat: 1 }, loot: 'mid', log: 'Handed Captain Tane to Internal Order.' },
          },
        },
        {
          text: 'Keep her in the brig. Report the Long Division lost with all hands.',
          then: {
            text: `You file the report. Fifty minutes later a ship with no transponder drops out at your beacon to "confirm the wreck": the *Grim Arithmetic*, Internal Order, on no public registry. Its captain asks to scan your hold. When you refuse, his gunports open. Marshal Daubrecht, it seems, does not take Crucible captains at their word.`,
            effects: { flag: 'the_crucible.tane_aboard', log: 'Hid Captain Tane in the brig.' },
            fight: GRIM_FIGHT,
            win: GRIM_WIN,
            surrender: GRIM_SURRENDER,
            fled: FLED,
          },
        },
        {
          text: 'Let her go. Log the Long Division as a kill.',
          then: {
            text: `Tane takes her ship back and gives you a code you didn't ask for. "Admiral Osei's flag lieutenant. If you ever need someone on the other side who won't shoot first." She is gone two minutes before a ship with no transponder drops out — the *Grim Arithmetic*, Internal Order — to confirm the wreck. There is no wreck. Its gunports open.`,
            effects: { flag: ['the_crucible.tane_freed', 'the_crucible.osei_trust'], log: 'Let Captain Tane go free.' },
            fight: GRIM_FIGHT,
            win: GRIM_WIN,
            surrender: GRIM_SURRENDER,
            fled: FLED,
          },
        },
        {
          text: '(Mhirsa) Ask Lieutenant Tahl what she intends to report.',
          req: { flag: 'the_crucible.observer', species: 'mhirsa' },
          then: {
            text: `Tahl reads the page twice, the way the Mhirsa read anything with a signature on it. "My grandmother was a ledger entry," she says. "I report what I see. I saw the *Long Division* destroyed." She writes it in Observer cipher herself. Internal Order's collection ship reads her report, and leaves without scanning your hold. Tane stays in your brig, alive, officially dead.`,
            effects: { flag: 'the_crucible.tane_aboard', log: 'Lieutenant Tahl filed a false report to protect Tane.' },
          },
        },
      ],
    },

    // ───────────── Sector 6: The Wall of Names ─────────────
    {
      id: 'the_crucible.hask',
      title: 'The Fourth Lift',
      speaker: { name: 'Sergeant Hask', species: 'sapien', faction: 'concordat' },
      text: `Hask finds you in the galley at ship's-night, which is how Hask asks for things. He has two cups of the bitter Concordat tea that tastes of rust, and he puts one in front of you.

"I was fourteen on the Fourth Lift," he says, to the tea. "My brother Dannet was twenty. He stayed to load. Said he'd be on the Sixth. Everyone on the ground said they'd be on the Sixth." He turns the cup. "The crew talk, Captain. Meridian's been praying. Brand keeps looking at me like I've got a wound I haven't noticed. What was in that packet?"

He has served the Concordat for twenty-three years because of one wall. He asks for the truth like a man who already suspects what it will cost him.`,
      choices: [
        {
          text: 'Tell him everything.',
          then: {
            text: `He reads the page himself, twice, the way he reads orders. At the signatures he sets the tea down very carefully, as if it were a live round. "Forty hours," he says. "Dannet could have walked to the Gate in forty hours." Then he goes to his bunk. In the morning he is at his station in pressed grey, and he has taken the Tribunal pin off his collar.`,
            effects: { flag: 'the_crucible.hask_knows', log: 'Told Hask the truth about the Sixth Lift.' },
          },
        },
        {
          text: 'Lie. Tell him it was Bureau propaganda.',
          then: {
            text: `"Bureau forgeries," you say. "Tane was turned." Hask nods slowly, the nod of a man accepting a ration he knows is short. "Good," he says. "Good." He finishes his tea and thanks you. He believes you, or decides to, which in his trade is the same thing, until it isn't. He washes both cups before he goes, though you haven't finished yours.`,
            effects: { flag: 'the_crucible.hask_lied' },
          },
        },
        {
          text: '"Not yet, Sergeant. Ask me again at the Wall."',
          then: {
            text: `Hask looks at you for a long time. "The Wall," he says. "We're going to see him." It isn't a question. "Then I'll ask you at the Wall, Captain." He takes both cups to the washer and stands there with his back to you, running the water much longer than two cups need. You leave him to it. It is the kindest thing you can think of, and it is not very kind.`,
            effects: { log: 'Put Hask off.' },
          },
        },
      ],
    },
    {
      id: 'the_crucible.quell_call',
      title: 'A Courtesy Call',
      speaker: { name: 'Marshal Hester Quell', species: 'sapien', faction: 'concordat' },
      text: `Marshal Quell calls on the private channel you have spent two sectors using to tell her nothing. She is in a garden somewhere; you can hear water.

"Internal Order is very upset, Captain. Oskar thinks you read the Tane packet. So do I. I'm too old to waste time, so I'll say it plainly." She sets down a pair of shears. "I signed Hold Order Nine. I would sign it again. Without Brannoc there is no Concordat, and without the Concordat the rim is a graveyard with a Consilium flag on it. We bought twenty million lives with nine hundred thousand. Idris doesn't need to carry that. He carries enough."

"Keep his grief clean for him and you'll have a Marshal's seat by spring. Mine, if you like. I'm tired."`,
      choices: [
        {
          text: 'Accept. Some truths only make more graves.',
          then: {
            text: `"Thank you," Quell says, and sounds as though she means it. "You'll find the Tribunal very grateful, in its way." Within the hour a supply tender docks, unannounced, with a full refit crew and no paperwork. They work through the night. In the morning your ship is better and you are worse, and only one of those shows on any report.`,
            effects: { flag: 'the_crucible.quell_bargain', rep: { concordat: 2 }, loot: 'high', hull: 6, log: "Accepted Marshal Quell's bargain." },
          },
        },
        {
          text: 'Refuse. "He deserves to know who held the Lift."',
          then: {
            text: `"Probably," says Quell. "Deserving has very little to do with it." She picks up the shears again. "Then do it properly, Captain, and do it soon. Don't let Oskar reach you first." The channel closes. Within the hour your Tribunal clearance has been quietly downgraded, and your next resupply has been misrouted to a depot that no longer exists.`,
            effects: { rep: { concordat: -1 }, fuel: -2, missiles: -2 },
          },
        },
        {
          text: "(Recording) Mention, mildly, that the galley sensors were on when she made you a spy.",
          req: { flag: 'the_crucible.quell_recorded' },
          then: {
            text: `A silence with water in it. "Ah," says Quell. "Meridian's thermometer." Then she laughs, surprised and genuine. "Well. Then you have two documents, and I have a garden. Idris will believe the recording, Captain. He won't want to." She hangs up first. That night a tender docks and leaves you a full load of missiles and fuel, and no note at all.`,
            effects: { missiles: 6, fuel: 2 },
          },
        },
        {
          text: "(False roll) Point out that Internal Order is auditing your Corrow Downs roll — and her dead.",
          req: { flag: 'the_crucible.false_roll' },
          then: {
            text: `"Six thousand of my dead, conscripted a second time," Quell says. "Yes, I saw it. I signed it off before Oskar could." Water runs. "I won't pretend I did it for you. I did it because they had been used enough." She is quiet for a while. "Do what you must with the page, Captain. I will not be the one who hangs you."`,
            effects: { rep: { concordat: 1 }, loot: 'mid' },
          },
        },
      ],
    },
    {
      id: 'the_crucible.daughter',
      title: "The Marshal's Daughter",
      speaker: { name: 'Marshal Idris Vey', species: 'sapien', faction: 'concordat' },
      text: `Vey receives you at the Wall of Names, alone, at the hour when the reactor heat makes the glass tick as it expands. He has a flask, two cups, and no aides.

"You've come a long way, Captain. You've done it the hard way." He touches the name at eye level without looking at it, the way you touch a doorframe in your own house. "Her last message was eleven words. *They're loading the Sixth. I'll be on it. Save me a window.* I named the offensive for it. When we take the core, I'm going to read those words in the Assembly chamber."

He pours. "Something's wrong. You've been looking at me like a field medic since you came in. Say it."

Hold Order Nine is in your coat pocket.`,
      choices: [
        {
          text: 'Tell him. Give him the page.',
          then: {
            text: `He reads it standing. Then the signatures. Then all of it again. Then he sits down on the step beneath the Wall, very slowly, like a man much heavier than he is. "Forty hours. I was on the return leg. They told me the Gate failed early. I *thanked* them." He folds the page into his breast pocket, over her message. "Go back to your ship. Let no one aboard who isn't yours. I have a Tribunal to call to order."`,
            effects: { flag: 'the_crucible.told_vey', log: 'Told Marshal Vey about Hold Order Nine.' },
          },
        },
        {
          text: "(Recording) Give him the page — and play him Quell's voice.",
          req: { flag: 'the_crucible.quell_recorded' },
          then: {
            text: `The page he might have doubted. Quell's voice he cannot: *Idris grieves in public. The Tribunal worries his grief makes policy.* He listens to it twice, sitting on the step below his daughter's name. "Hester taught me to shoot," he says. When he stands he is someone else — not broken, but set, like a bone. "Internal Order will be under arrest before you reach your docking ring. Go."`,
            effects: { flag: ['the_crucible.told_vey', 'the_crucible.vey_believes'], log: "Gave Marshal Vey the page and Quell's own voice." },
          },
        },
        {
          text: '(Witness) Bring Sorrel Tane up from your brig to tell him herself.',
          req: { flag: 'the_crucible.tane_aboard' },
          then: {
            text: `Tane walks the length of the Wall in borrowed grey and tells him how she found the order, filed under weather reports. She tells him the Lift's manifest number. She tells him the seat number. Vey listens without moving. Then he takes off his own coat and puts it around her shoulders, because she is shaking and he is not. "You'll testify," he says. "Under my protection."`,
            effects: { flag: ['the_crucible.told_vey', 'the_crucible.vey_believes'], log: 'Captain Tane testified to the Marshal at the Wall.' },
          },
        },
        {
          text: 'Say nothing. Let him keep her clean.',
          then: {
            text: `"Nothing, Marshal. A long sector." He studies you, nods, accepts it. He tells you about Kaia instead: how she sang badly and loudly, how she wanted to be a hydrologist, how she gave her seat on the Fifth Lift to a family of four and sent him a message telling him not to be angry. He talks for an hour. The page stays in your pocket, heavier every time he laughs.`,
            effects: { flag: 'the_crucible.kept_silent', rep: { concordat: 1 }, log: 'Kept silent at the Wall of Names.' },
          },
        },
        {
          text: 'Thank him for the drink. Walk to your ship. Take the page to the Consilium.',
          req: { flag: 'the_crucible.hask_knows' },
          then: {
            text: `You set the cup down and walk — do not run — back along nine hundred thousand names to your docking ring. Hask is waiting at the airlock with his kit packed. "Dannet," is all he says. You are clear of the station before Internal Order thinks to lock the clamps, and by then an interceptor is already burning after you: the *Brannoc Remembered*.`,
            effects: { flag: 'the_crucible.defected', rep: { concordat: -9, consilium: 6 }, log: 'Defected to the Consilium with Hold Order Nine.' },
            fight: { faction: 'concordat', template: 'fighter', strength: 1, name: 'Brannoc Remembered' },
            win: {
              text: `The *Brannoc Remembered* breaks off, venting atmosphere, its captain cursing you by name. You run for Consilium lines with the Tribunal's transponder screaming. At the border a picket demands you identify. You transmit the first line of Hold Order Nine. Four minutes later they wave you through on Admiral Osei's personal code.`,
              effects: { loot: 'mid' },
            },
            fled: {
              text: `You do not fight the *Brannoc Remembered*; you outrun it, which today is the entire point. The Tribunal logs it as desertion under fire, which is accurate. At the Consilium border you transmit the first line of Hold Order Nine. Four minutes later a picket waves you through on Admiral Osei's personal code.`,
              effects: { flag: 'the_crucible.fled' },
            },
          },
        },
        {
          text: 'Thank him for the drink. Walk to your ship. Take the page to the Consilium.',
          req: { notFlag: 'the_crucible.hask_knows' },
          then: {
            text: `You walk back along nine hundred thousand names to your docking ring. Hask is at the airlock, and he knows — he has always known when a captain was about to run. "I won't stop you," he says. "I won't come." He salutes you, properly, and walks back toward the Wall. The clamps release. An interceptor is already burning after you: the *Brannoc Remembered*.`,
            effects: { flag: 'the_crucible.defected', loseCrewNamed: 'Sergeant Hask', rep: { concordat: -9, consilium: 6 }, log: 'Defected to the Consilium. Hask stayed behind.' },
            fight: { faction: 'concordat', template: 'fighter', strength: 1, name: 'Brannoc Remembered' },
            win: {
              text: `The *Brannoc Remembered* breaks off, venting atmosphere, its captain cursing you by name. You run for Consilium lines with the Tribunal's transponder screaming. At the border a picket demands you identify. You transmit the first line of Hold Order Nine. Four minutes later they wave you through on Admiral Osei's personal code.`,
              effects: { loot: 'mid' },
            },
            fled: {
              text: `You do not fight the *Brannoc Remembered*; you outrun it, which today is the entire point. The Tribunal logs it as desertion under fire, which is accurate. At the Consilium border you transmit the first line of Hold Order Nine. Four minutes later a picket waves you through on Admiral Osei's personal code.`,
              effects: { flag: 'the_crucible.fled' },
            },
          },
        },
      ],
    },
    {
      id: 'the_crucible.daughter_unknowing',
      title: "The Marshal's Daughter",
      speaker: { name: 'Marshal Idris Vey', species: 'sapien', faction: 'concordat' },
      text: `Vey receives you at the Wall of Names, alone, at the hour when the reactor heat makes the glass tick. He has a flask, two cups, and no aides. He tells you about the offensive — Operation Sixth Lift, named for his daughter's last message: *They're loading the Sixth. I'll be on it. Save me a window.*

As you sit, your private key chimes. A dead-man packet, released on a timer: *If you're reading this, Daubrecht has me. Read it before you drink with him. — S. Tane.*

Vey is pouring. He hasn't noticed. He is telling you that Kaia sang badly and loudly and wanted to be a hydrologist, and his voice is softer than you have ever heard it.`,
      choices: [
        {
          text: 'Excuse yourself and read it.',
          then: {
            text: `In the corridor, by the light of nine hundred thousand names, you read Hold Order Nine. A Tribunal order to hold the Sixth Lift at the Gate mouth for forty hours. Two signatures you know. A technical annex about Gates wearing thin with every jump. You read it twice. Then you fold it into your coat and go back in, where a grieving man is waiting with a drink.`,
            effects: OPEN_PACKET,
            next: 'the_crucible.daughter',
          },
        },
        {
          text: 'Delete it unread. Drink with the Marshal.',
          then: {
            text: `You delete it. Vey talks for an hour: about Kaia giving her seat on the Fifth Lift to a family of four, about the message telling him not to be angry. You let him. You never learn what Sorrel Tane wanted you to know. Some nights, later, that will feel like the best thing about you. Other nights it will feel like the worst.`,
            effects: { flag: 'the_crucible.kept_silent', rep: { concordat: 1 }, log: 'Deleted a dead-man packet unread.' },
          },
        },
      ],
    },

    // ───────────── Sector 7: The Quorum Line ─────────────
    {
      id: 'the_crucible.lifeboats',
      title: 'No Recovery Under Fire',
      text: `The first wave of Operation Sixth Lift hits the core's outer pickets like a dropped anvil. By the second hour the lanes are full of debris and lifeboats: Consilium escape pods, a few Concordat ones, all broadcasting the same weak automatic plea.

Concordat doctrine is clear. No recovery under fire. A ship that stops to collect survivors is a ship that isn't shooting, and the Quorum Line is still ahead.

There are forty-one pods within reach. Your sensors put the nearest Consilium picket six minutes out.

Over the fleet channel, someone you don't know is reading the Sixth Lift's name like a battle cry. Over the emergency band, a child is reciting her own ident number, very carefully, the way she was taught.`,
      choices: [
        {
          text: 'Follow doctrine. The Line is waiting.',
          then: {
            text: `You hold your heading. The pods fall behind, and the child's voice falls behind with them, still reciting. The Tribunal commends your discipline in its afternoon summary. The Consilium picket, arriving at minute six, collects what it can. Nobody aboard mentions the emergency band again, and somebody quietly turns its volume down to zero.`,
            effects: { rep: { concordat: 1 } },
          },
        },
        {
          text: 'Recover them. Every one.',
          then: {
            text: `It takes nineteen minutes. The Consilium picket arrives at minute six, sees what you are doing, and — after a long, poisonous pause — holds fire and starts collecting pods from the other end. You end with twenty-three Consilium survivors in your cargo bay, a child among them, and an Internal Order reprimand in your queue. Somewhere in the Consilium's fleet net, a hull number is being passed around.`,
            effects: { hull: -2, flag: 'the_crucible.osei_trust', rep: { consilium: 2, concordat: -2 }, log: 'Recovered Consilium lifeboats under fire.' },
          },
        },
        {
          text: '(Transpad) Pull the survivors straight out of their pods without stopping.',
          req: { system: 'teleporter' },
          then: {
            text: `The Transpad cycles forty-one times in eleven minutes, and the Lance never drops below attack speed. Survivors appear on your pad in ones and twos, dazed, still strapped into seats that are no longer there. One, a Yssari Consilium medic named Oru, looks around, assesses your medbay, and asks to stay. "Your one good bed," they say, "is not enough."`,
            effects: { flag: 'the_crucible.osei_trust', rep: { consilium: 2 }, crew: { species: 'yssari', name: 'Oru' }, log: 'Pulled forty-one survivors from their pods with the Transpad.' },
          },
        },
        {
          text: '(Medbay 2+) Take the burned and the dying; leave the rest for the picket.',
          req: { system: 'medbay', systemLevel: 2 },
          then: {
            text: `You take eleven pods — the ones whose telemetry shows burns, breaches, failing air — and hail the Consilium picket with the coordinates of the rest. Your medbay works through the battle. Nine of the eleven live. The picket collects the other thirty and, before it goes, sends one line on the open band: *Thank you, Iron Lance.* Internal Order notices.`,
            effects: { flag: 'the_crucible.osei_trust', rep: { consilium: 1, concordat: -1 } },
          },
        },
        {
          text: "(Karrukai) Send Krrish and Tchekka out on tethers. They're faster than any tug.",
          req: { flag: 'the_crucible.pack', species: 'karrukai', crewNamed: 'Krrish' },
          then: {
            text: `Two Karrukai on monofilament tethers, racing each other from pod to pod, clicking furiously over the suit band. It is the fastest recovery operation in the history of either fleet, and the least dignified. Forty-one pods in fourteen minutes. The Consilium picket, arriving, watches in silence and then simply salutes. Both Karrukai come back scorched, delighted, and keeping score.`,
            effects: { hurtCrew: 10, flag: 'the_crucible.osei_trust', rep: { consilium: 2, concordat: -1 } },
          },
        },
        {
          text: "(Corran Gap) One pod is broadcasting the Fair Hearing's ident. Get that one first.",
          req: { flag: 'the_crucible.spared_barge' },
          then: {
            text: `Commander Ines Dorrance comes aboard with a broken arm and a face full of soot. She recognises the hull. "Six hours," she says, and laughs until she coughs. Before your medic takes her she draws you the Quorum Line's minefield pattern on a napkin — "so you don't die stupidly" — and asks you to pick up the rest of her crew. You do.`,
            effects: { flag: 'the_crucible.osei_trust', reveal: 'map', loot: 'mid', rep: { consilium: 2, concordat: -1 }, log: 'Rescued Commander Dorrance of the Fair Hearing.' },
          },
        },
      ],
    },
    {
      id: 'the_crucible.assault',
      title: 'The Quorum Line',
      speaker: { name: 'Marshal Idris Vey', species: 'sapien', faction: 'concordat' },
      text: `The Quorum Line is the Consilium's last fortified Gate-junction before the core: three stations, a minefield older than the Concordat, and the flagship *Unanimous* sitting at the centre like a judge.

Vey's orders come through on the command key. The Iron Lance leads the breach. Your target is the *Concord of Tholai*, the heavy cruiser anchoring the Line's left flank.

Then a second order, on Daubrecht's key, countersigned by the Tribunal: *On breach, Iron Lance will fire its Spinal Mount into the Quorum Gate's focusing ring. Collapse of the junction will strand the core fleet.* It will also strand eleven core worlds that eat through that Gate.

{crew} reads it over your shoulder and says nothing at all, which is worse than anything they could have said.`,
      choices: [
        {
          text: 'Lead the breach. Fire on the Gate as ordered.',
          req: { not: FAILED, notFlag: 'the_crucible.told_vey', counter: { 'the_crucible.engagements': 3 } },
          then: {
            text: `You take the Lance into the minefield at the head of the wave. The *Concord of Tholai* turns its whole broadside on you, which is what a cruiser does when it understands what you are for.`,
            fight: { faction: 'consilium', template: 'cruiser', strength: 3, name: 'Concord of Tholai' },
            win: {
              text: `The cruiser breaks. The Spinal Mount fires into the Quorum Gate and the ring comes apart like a held breath let go. The core fleet is cut off; eleven worlds go quiet behind it. Vey inducts you into the Iron Crucible over the open channel, his voice rough. The engagements are counted. Your name goes on a different wall.`,
              effects: { flag: 'the_crucible.inducted', counter: ENG, loot: 'high', rep: { concordat: 2, consilium: -2 }, log: 'Broke the Quorum Gate. Inducted into the Iron Crucible.' },
            },
            fled: FLED,
          },
        },
        {
          text: 'Lead the breach. Fire on the Gate as ordered.',
          req: { not: FAILED, notFlag: 'the_crucible.told_vey', counterMax: { 'the_crucible.engagements': 2 } },
          then: {
            text: `You take the Lance into the minefield at the head of the wave. The *Concord of Tholai* turns its whole broadside on you. Somewhere behind you, a Tribunal clerk is counting your engagements, and finding the number short.`,
            fight: { faction: 'consilium', template: 'cruiser', strength: 3, name: 'Concord of Tholai' },
            win: {
              text: `The cruiser breaks and the Spinal Mount brings down the Quorum Gate; eleven worlds go quiet. Vey thanks you on the open channel. Then the Tribunal's clerks count your engagements, and the count is short. Too many engagements talked down or passed by. "After the war," Vey promises. Induction is a ceremony, and ceremonies are for later.`,
              effects: { counter: ENG, loot: 'high', rep: { concordat: 1, consilium: -2 }, log: 'Broke the Quorum Gate. The Crucible count fell short.' },
            },
            fled: FLED,
          },
        },
        {
          text: 'Lead the breach — and put the keel gun into the cruiser, not the Gate.',
          req: { not: FAILED, notFlag: 'the_crucible.told_vey' },
          then: {
            text: `You take the Lance into the minefield at the head of the wave and acknowledge Daubrecht's order with a single word, which is not *yes*. The *Concord of Tholai* turns its broadside on you. You turn yours on it.`,
            fight: { faction: 'consilium', template: 'cruiser', strength: 3, name: 'Concord of Tholai' },
            win: {
              text: `The *Concord of Tholai* breaks under the Spinal Mount. The Gate behind it keeps turning, slow and blue. Daubrecht's office files charges before the debris settles. Vey, on the command channel, says only: "Noted." The induction ceremony scheduled for the evening is postponed indefinitely. Eleven worlds you will never visit keep eating.`,
              effects: { flag: 'the_crucible.refused_gate', counter: ENG, loot: 'high', rep: { concordat: -1 }, log: 'Refused to fire on the Quorum Gate.' },
            },
            fled: FLED,
          },
        },
        {
          text: '(The Marshal knows) Call Vey and ask whether he signed that order.',
          req: { flag: 'the_crucible.told_vey' },
          then: {
            text: `"I did not," Vey says. "Neither, any longer, does Oskar. Captain, I'm ending this war, but I can't end it in an hour. If the fleet sees the Tribunal split before we hold the Line, it breaks and dies in the minefield. Take the cruiser. Leave the Gate. Then I'll do the rest." The *Concord of Tholai* is already turning.`,
            fight: { faction: 'consilium', template: 'cruiser', strength: 3, name: 'Concord of Tholai' },
            win: {
              text: `The *Concord of Tholai* breaks, and the Line's left flank folds. The Quorum Gate keeps turning. On the command channel Vey's voice is steady: "All ships, hold position. Hold. That is an order from the Marshal." Half the fleet obeys. The other half is listening very hard to Internal Order's frequency, and waiting.`,
              effects: { counter: ENG, loot: 'high', log: 'Broke the Concord of Tholai on the Marshal’s word. The Gate stands.' },
            },
            fled: FLED,
          },
        },
        {
          text: 'Take the second-wave slot the Tribunal assigns you.',
          req: { ...FAILED, notFlag: 'the_crucible.told_vey' },
          then: {
            text: `You turned once, and the Tribunal remembers. The Iron Lance is assigned to the second wave, behind lancers whose records are clean, and given the gunship *Civil Answer* to deal with while the Crucible ships take the glory and the Gate.`,
            fight: { faction: 'consilium', template: 'gunship', strength: 2, name: 'Civil Answer', surrender: true },
            win: {
              text: `The *Civil Answer* goes dark. Ahead of you, other captains break the Line, and the Quorum Gate comes down under someone else's Spinal Mount. Vey sends a private message after: "Good work." Just that. He has always been careful with his words, and he is careful now.`,
              effects: { counter: ENG, loot: 'mid' },
            },
            surrender: {
              text: `The *Civil Answer* strikes. Ahead, other captains break the Line and someone else's Spinal Mount brings down the Quorum Gate. Vey sends a private message after: "Good work." Just that. He has always been careful with his words, and he is careful now, with you.`,
              effects: { counter: ENG, loot: 'mid' },
            },
            fled: FLED,
          },
        },
      ],
    },
    {
      id: 'the_crucible.assault_defected',
      title: 'The Wrong Side of the Line',
      speaker: { name: 'Captain Odile Brask', species: 'sapien', faction: 'concordat' },
      text: `You come at the Quorum Line from the core side, which is a sentence no Concordat officer has ever had to say.

Operation Sixth Lift breaks against the Line in front of you, wave after wave, and the Iron Lance — Concordat-built, Concordat-painted, still carrying the Tribunal's transponder — is wedged into the Consilium defence like a nail in the wrong board.

The Concordat lancer *Hammerfall* recognises your hull. Its captain trained beside you. "Tell me you're a prisoner," she says. "Tell me they've got a gun to your head. I'll believe anything."

Behind you, the core. In front of you, everyone you ever served with.`,
      choices: [
        {
          text: 'Broadcast Hold Order Nine on every Concordat band — then engage.',
          then: {
            text: `The page goes out on every frequency the Concordat owns. For eleven seconds nobody fires. Then the *Hammerfall* does, because Brask was at Brannoc too, and some people would rather die than read.`,
            fight: { faction: 'concordat', template: 'cruiser', strength: 2, name: 'Hammerfall', surrender: true },
            win: {
              text: `The *Hammerfall* goes dark. Around it, the second wave has stalled — ships holding position, captains arguing on open channels, some reading the page aloud to their crews. The Throne of Ash does not stall. It is coming through the gap you made, and it is coming for you.`,
              effects: { counter: ENG, loot: 'high', rep: { concordat: -1 }, log: 'Broadcast Hold Order Nine to the Concordat fleet.' },
            },
            surrender: {
              text: `Brask strikes her colours, and then — on the open band, to her whole crew — reads the page aloud, slowly, to the end. Around her the second wave stalls. The Throne of Ash does not stall. It is coming through the gap, and it is coming for you.`,
              effects: { counter: ENG, loot: 'mid' },
            },
            fled: FLED,
          },
        },
        {
          text: 'Tell her the truth, captain to captain, and ask her to stand down.',
          random: [
            {
              weight: 1,
              text: `You tell her about the Sixth Lift: forty hours, two signatures, a full manifest. Brask is quiet for a long time. "My mother was on the Third," she says at last. Then the *Hammerfall* turns its guns away from you and holds position, and two other lancers in her squadron do the same. It is not peace. It is a gap.`,
              effects: { rep: { concordat: 1 }, loot: 'low' },
            },
            {
              weight: 2,
              text: `You tell her. She listens all the way through. "That's a Consilium forgery," she says, "and I'm going to have to kill you now, and I'm sorry." She sounds sorry. Her gunports open anyway. Twenty-three years of a story is not undone by one page on an open channel.`,
              fight: { faction: 'concordat', template: 'cruiser', strength: 3, name: 'Hammerfall', surrender: true },
              win: {
                text: `The *Hammerfall* breaks and Brask's lifeboat clears it. You pick her up yourself, and she refuses to look at you, and she reads the page in your brig by the light of the emergency strip, over and over, until she stops.`,
                effects: { counter: ENG, loot: 'high' },
              },
              surrender: {
                text: `Brask strikes when her shields fail, and asks to see the page herself. You send it over. She reads it while her crew patches the hull, and when she is done she does not say anything. She simply turns her ship around.`,
                effects: { counter: ENG, loot: 'mid' },
              },
              fled: FLED,
            },
          ],
        },
        {
          text: '(Witness) Put Sorrel Tane on the channel.',
          req: { flag: 'the_crucible.tane_aboard' },
          then: {
            text: `Tane takes the channel in a borrowed Consilium jacket. "Odile. It's Sorrel. You signed my transfer to Internal Order. I found the order filed under weather reports." She reads Brask the manifest number. The seat number. Brask's face does something complicated. The *Hammerfall* holds position. Tane stays at your comms board, asks for a station, and takes it.`,
            effects: { crew: { species: 'sapien', name: 'Captain Sorrel Tane' }, rep: { concordat: 1 }, loot: 'mid', log: 'Captain Tane joined the crew.' },
          },
        },
        {
          text: '(Mhirsa) Ask Lieutenant Tahl what she reported when you ran.',
          req: { flag: 'the_crucible.observer', species: 'mhirsa' },
          then: {
            text: `"The truth," Tahl says. "To every Observer in the fleet. We are on every Concordat ship, Captain. We were bred to watch for masters." On the channel, Brask's own Observer is speaking to her, very quietly. The *Hammerfall*'s guns traverse away from you. Across the Line, a dozen more lancers go still. Tahl does not smile. Mhirsa rarely do.`,
            effects: { rep: { concordat: 1 }, loot: 'mid', log: 'The Observer corps carried Hold Order Nine through the fleet.' },
          },
        },
      ],
    },

    // ───────────── Sector 8: The Core ─────────────
    {
      id: 'the_crucible.weight',
      title: 'The Weight in the Pocket',
      text: `The night before the last push, the fleet holds a single jump from the core. Vey is going to read Kaia's message in the Assembly chamber tomorrow. He has asked you to stand beside him when he does.

Hold Order Nine is still in your coat. It has been there so long it has worn a soft rectangle into the lining.

You could still tell him. It would not stop the battle — nothing can stop the battle now — but it would change what he reads, and who stands beside him while he reads it. Or you could burn it, and let a grieving man win his war clean.

Somewhere aft, someone is playing a tin whistle badly, the way Kaia used to sing.`,
      choices: [
        {
          text: 'Send it to him now, before the battle.',
          then: {
            text: `You send it on his private key with no message. Eleven minutes later the reply comes: one word. *Understood.* Then nothing. In the morning the Throne of Ash's escorts have quietly changed — Internal Order ships moved to the rear, Brannoc-born captains moved to the front. Whatever Vey is going to do, he is going to do it after the battle.`,
            effects: { flag: 'the_crucible.told_vey', log: 'Sent Hold Order Nine to the Marshal on the eve of battle.' },
          },
        },
        {
          text: 'Burn it.',
          then: {
            text: `It burns slowly, foundry paper always does. You watch the signatures go last. Then you go to bed and do not sleep, and in the morning you put on your dress grey and stand where the Marshal asked you to stand. The rectangle in your coat lining will stay there for the rest of your life, empty and exactly the right size.`,
            effects: { log: 'Burned Hold Order Nine.' },
          },
        },
        {
          text: "(Quell's bargain) Burn it, and tell Marshal Quell it's done.",
          req: { flag: 'the_crucible.quell_bargain' },
          then: {
            text: `Quell answers at once, as if she has been sitting up. "Thank you," she says. "He'll never know what you carried for him." An hour later a Tribunal tender delivers a crated Siege Rail — a capital gun, the kind Marshals give Marshals. The paperwork says *gift*. It is the heaviest thing you have ever been given, and it is not the gun.`,
            effects: { weapon: 'siege_rail', rep: { concordat: 1 }, log: 'Burned the page. Accepted a Siege Rail from Marshal Quell.' },
          },
        },
        {
          text: "(Sapien) Give it to Hask. It's his brother's name too.",
          req: { flag: 'the_crucible.hask_lied', species: 'sapien', crewNamed: 'Sergeant Hask' },
          random: [
            {
              weight: 1,
              text: `Hask reads it at the galley table, twice. "You lied to me," he says, without heat. "I understand why." Then he puts on his dress grey, takes the shuttle to the Throne of Ash, and asks for the Marshal by name, as a Brannoc sergeant has the right to. He comes back four hours later and says only, "He knows."`,
              effects: { flag: 'the_crucible.told_vey', log: 'Hask carried Hold Order Nine to the Marshal himself.' },
            },
            {
              weight: 1,
              text: `Hask reads it at the galley table, twice. "You lied to me," he says, without heat. "I understand why." Then he holds the corner of the page over the galley burner until it catches. "He gets to have her clean," Hask says. "One of us should." He goes back to his bunk. He does not ask for his tea in the morning.`,
              effects: { log: 'Hask burned Hold Order Nine.' },
            },
          ],
        },
      ],
    },
    {
      id: 'the_crucible.knives',
      title: 'The Knives Come Out',
      speaker: { name: 'Marshal Oskar Daubrecht', species: 'sapien', faction: 'concordat' },
      text: `Vey has called the Tribunal to order. Not all of it came. Marshal Daubrecht has gone dark aboard the *Writ of Steel* with a squadron of Internal Order loyalists, and his last broadcast calls Vey "a grieving man manipulated by Consilium forgeries".

The *Writ of Steel* is burning hard for the Throne of Ash's flank, to reach it before the ceasefire signal goes out.

Vey, on the command key, is very calm. "Captain. I cannot fire on my own Tribunal in front of the fleet. They will not follow a Marshal who shoots Marshals. You can."

Daubrecht hails you separately, voice only. "You read a page, Captain. I lived the winter. I held the Lift so that twenty million others would have a country. Stand aside."`,
      choices: [
        {
          text: 'Intercept the Writ of Steel.',
          then: {
            text: `You put the Iron Lance across the *Writ of Steel*'s course. Daubrecht doesn't hail again. Internal Order has never needed to explain itself, and it isn't going to start now, with you.`,
            fight: { faction: 'concordat', template: 'gunship', strength: 2, name: 'Writ of Steel', surrender: true },
            win: {
              text: `The *Writ of Steel* breaks up a hundred kilometres short of the Throne of Ash. Daubrecht does not reach a lifeboat. The fleet watched the whole thing, and the fleet, which has spent twenty-three years being told what Internal Order is for, finds it has surprisingly little to say. The ceasefire signal goes out on time.`,
              effects: { counter: ENG, loot: 'high', log: 'Destroyed Marshal Daubrecht aboard the Writ of Steel.' },
            },
            surrender: {
              text: `The *Writ of Steel* strikes, and Daubrecht surrenders to you personally, upright, collar fastened. "Tell Idris I'd do it again," he says. "Tell him I'm sorry about the girl." You decide you will tell him the second part. The ceasefire signal goes out on time, with a Marshal in your brig.`,
              effects: { counter: ENG, loot: 'mid', log: 'Took Marshal Daubrecht prisoner.' },
            },
            fled: FLED,
          },
        },
        {
          text: '(Sapien) Let Hask lead a boarding party and bring Daubrecht out alive.',
          req: { flag: 'the_crucible.hask_knows', species: 'sapien', crewNamed: 'Sergeant Hask' },
          then: {
            text: `Hask goes across with a boarding party and his Tribunal pin in his pocket. You can hear him on the suit band, reciting a name — Dannet Hask, Dannet Hask — the way you'd count steps in the dark. While he cuts toward the bridge, the *Writ of Steel* is still shooting at you.`,
            fight: { faction: 'concordat', template: 'gunship', strength: 0, name: 'Writ of Steel', surrender: true },
            win: {
              text: `Hask brings Daubrecht back alive, bleeding and upright, and hands him to Vey's provosts without a word. Later he puts the Tribunal pin on the galley table and leaves it there. Nobody touches it. The ceasefire signal goes out on time.`,
              effects: { counter: ENG, loot: 'high', hurtCrew: 20, log: 'Hask took Marshal Daubrecht alive.' },
            },
            surrender: {
              text: `The *Writ of Steel* strikes with Hask already on its bridge. He walks Daubrecht to the airlock personally and says one thing to him, too quietly for the suit mic. Daubrecht, for the first time in anyone's memory, has no answer. The ceasefire signal goes out on time.`,
              effects: { counter: ENG, loot: 'mid', hurtCrew: 15 },
            },
            fled: FLED,
          },
        },
        {
          text: 'Stand aside. Let the Marshals settle their own blood.',
          then: {
            text: `You stand aside. The *Writ of Steel* reaches the Throne of Ash's flank, and the Throne fires once, the whole fleet watching. Vey does not speak on any channel for an hour. When he does, the ceasefire goes out in a voice you barely recognise. "He made me do it in front of them," he tells you later. "You let him."`,
            effects: { rep: { concordat: -1 }, log: 'Stood aside while the Marshal destroyed his own Tribunal.' },
          },
        },
      ],
    },
    {
      id: 'the_crucible.osei_terms',
      title: "The Admiral's Terms",
      speaker: { name: 'Admiral Nkem Osei', species: 'sapien', faction: 'consilium' },
      text: `Admiral Nkem Osei meets you aboard a tender between the lines, because she will not bring a Concordat defector aboard *Unanimous* and will not go aboard a Concordat ship. She is shorter than her legend and her uniform has been slept in.

She reads Hold Order Nine standing. When she reaches *forty hours*, she closes her eyes.

"I was at that Gate mouth," she says. "I had the *Patient Light*. I turned back because the Admiralty said so. I have told myself for twenty-three years that it would have been too late anyway." She hands it back. "It wouldn't have been."

"Give me this and the Assembly publishes it under seal tonight: official, undeniable. The Concordat tears itself in half by morning. Or you go on their bands yourself, by name, and let them decide what they are."`,
      choices: [
        {
          text: 'Give it to the Assembly.',
          then: {
            text: `Osei takes the page as though it were heavier than it looks. "They'll call it a forgery," she says. "Half of them will believe that, because it came from us. The other half will never forgive us for being right." She salutes you — a Consilium admiral, saluting a Concordat traitor — and goes to make a war end badly instead of worse.`,
            effects: { rep: { consilium: 2 }, loot: 'mid', log: 'Gave Hold Order Nine to the Consilium Assembly.' },
          },
        },
        {
          text: 'Broadcast it to the Concordat myself.',
          then: {
            text: `Osei nods slowly. "Braver. Worse odds." She gives you a Consilium relay key and an hour of silence on her own channels. You read the page aloud yourself, in your own voice, on every Concordat band. When you finish, the Admiral is still standing beside you. "Now they'll come for you," she says. "Vey most of all. I'm sorry."`,
            effects: { rep: { concordat: 1, consilium: -1 }, loot: 'mid', log: 'Read Hold Order Nine to the Concordat fleet in your own voice.' },
          },
        },
        {
          text: '(Mhirsa) Let Lieutenant Tahl send it through the Observer corps.',
          req: { flag: 'the_crucible.observer', species: 'mhirsa' },
          then: {
            text: `"Every Concordat ship carries an Observer," Tahl tells the Admiral. "Most of us are Mhirsa. We were bred to watch for masters." Osei looks at her for a long moment and hands her the relay key. By morning the page has been read aloud on two hundred Concordat bridges by the officers sworn to report on them. Nobody can call that a Consilium forgery.`,
            effects: { rep: { concordat: 1, consilium: 1 }, loot: 'high', log: 'The Observer corps read Hold Order Nine to the fleet.' },
          },
        },
      ],
    },

    // ───────────── Finale ─────────────
    {
      id: 'the_crucible.last_gate',
      title: 'Save Me a Window',
      text: `The last lane before the core is full of light: burning stations, signal flares, and behind everything the slow blue wheel of the core's Gate, turning like a clock face.

*Unanimous* holds the lane's mouth, a cathedral of a warship, gunports shut, as if it still hopes not to need them. Behind you the *Throne of Ash* fills a third of the sky.

Two channels open at once. One is Admiral Osei. One is Marshal Vey. Both of them, in their different ways, are asking you the same thing: *whose are you?*

Your crew is at stations. Nobody has spoken for nine minutes. Someone has taped a scrap of paper above the gunnery board. It says, in a careful hand: *save me a window.*`,
      choices: [
        {
          text: 'Answer the Marshal.',
          req: { flag: 'the_crucible.defected' },
          then: {
            text: `"You were mine," Vey says, quietly. "I know what's on that page now. I believe it. It doesn't change what's in front of me: a fleet that will not stop, and a core that let my daughter freeze. If I turn back now, Captain, then she died for a lie and nothing else." His gunports open. "Strength is the only mercy left. Show me yours."`,
          },
        },
        {
          text: "(The Marshal knows) Send Osei the Marshal's ceasefire and Hold Order Nine — and lower your guns.",
          req: { flag: ['the_crucible.told_vey', 'the_crucible.osei_trust'], notFlag: 'the_crucible.defected' },
          then: {
            text: `You power down your weapons in front of *Unanimous*. It is the most frightening thing you have ever done. Osei reads the page in silence. Then: "I know your hull number, Captain. A Bureau cutter. A hospital barge. Lifeboats." A long pause. "Unanimous will hold fire." Her gunports stay shut. Behind you, the Throne of Ash goes quiet too.`,
            end: 'marshals_grief',
          },
        },
        {
          text: "(The Marshal knows) Send Osei the Marshal's ceasefire.",
          req: { flag: 'the_crucible.told_vey', notFlag: ['the_crucible.osei_trust', 'the_crucible.defected'] },
          then: {
            text: `"A Concordat lancer at the head of the Sixth Lift Offensive asks me to lower my guns," Osei says. "Captain, I have no reason on this earth to believe you. Everything I know about the Iron Lance, I learned from casualty reports." Her gunports open. "If it's true, it will still be true when this is over. I'm sorry."`,
          },
        },
        {
          text: 'Answer the Admiral.',
          req: { notFlag: ['the_crucible.told_vey', 'the_crucible.defected'] },
          then: {
            text: `"Captain," Osei says. "I know the Concordat. I know what you were told about Brannoc, and I know some of it is true, because I was there, and I turned back." She lets that sit. "It's over. Stand down, and I'll see your crew treated as prisoners, not traitors." You do not stand down. "Then I am sorry," she says. "Truly."`,
          },
        },
        {
          text: '(The Vigil) Let the pilgrims you saved sing on the open band.',
          req: { flag: 'the_crucible.saved_pilgrims' },
          then: {
            text: `The *Vigil of Small Mercies* is somewhere behind the lines — you never told them where you were going, and they came anyway. Their choir comes up on the open band, four hundred voices holding a note that makes the targeting lenses on every ship in the lane drift, just slightly, off true. Meridian shuts their eyes and fires by the clock.`,
            effects: { mods: { evasion: 6 }, rep: { choral: 1 } },
          },
        },
        {
          text: '(Iron Crucible) Order the Crucible squadron to form on you.',
          req: { flag: 'the_crucible.inducted' },
          then: {
            text: `Six Crucible lancers fall in behind you, captains who also went seven engagements without turning. Their shield crews link to yours across the formation, the old Brannoc trick, so every ship goes in fully charged. Nobody says anything on the squadron channel. Crucible captains do not need to. That is the whole point of them.`,
            effects: { mods: { shieldStart: 1, preCharge: 0.25 } },
          },
        },
      ],
    },
  ],
  endings: [
    {
      id: 'defector',
      title: 'The Defector',
      req: { flag: 'the_crucible.defected' },
      tone: 'strange',
      text: [
        `The *Throne of Ash* does not retreat. It never has. It goes dark in the core's last lane with its guns still trained on you, and when the boarding teams reach its command deck they find Idris Vey in his chair with Hold Order Nine on his knee and Kaia's message playing on a loop, very quietly, as though he has been listening to it for hours.

He surrenders to you personally. He asks to be tried by the Concordat, not the Consilium. Admiral Osei, who has her own debts at that Gate, grants it.`,
        `The trial is broadcast on every Concordat band. Quell testifies without being asked. Daubrecht refuses to testify at all. Vey testifies for the prosecution, against his own Tribunal and himself, and at the end he asks that the Wall of Names be amended: beneath the dead of Brannoc Low, a new line, *held forty hours*. The Concordat does not dissolve. It argues. It is, for the first time in its history, allowed to.`,
        `You become a strange kind of person: a Concordat officer with a Consilium commendation, a traitor in two histories and a footnote in a third. Concordat children learn your hull number as a curse; Brannoc survivors send you letters you keep in a box. The Iron Lance is decommissioned and its Spinal Mount melted into a plaque nobody can agree on the wording of.

You settle on a rim world and never go through a Gate again. You cannot explain why to anyone who hasn't read the annex. *Every jump wears them.* You have spent enough.`,
      ],
    },
    {
      id: 'marshals_grief',
      title: "The Marshal's Grief",
      req: { flag: 'the_crucible.told_vey' },
      tone: 'bittersweet',
      meta: ['the_crucible.marshals_grief'],
      text: [
        `Idris Vey arrests his own Tribunal in front of the fleet. Marshal Quell surrenders in her garden and asks only that someone water the beds. Internal Order is dissolved by a decree three lines long, the way Internal Order used to write them.

Then Vey goes on every Concordat band and reads Hold Order Nine aloud, signatures and all. Then he reads eleven more words. *They're loading the Sixth. I'll be on it. Save me a window.* His voice does not break until the last one.`,
        `The ceasefire at the Quorum Line holds because two people decide it will. Vey and Osei meet on the gutted hull of a Gate station between the fleets: a Marshal who was told the Gate failed early, and an Admiral who turned back at its mouth because she was ordered to. They were the same Gate, the same winter, the same nine hundred thousand. They talk for nine hours. Nobody records it. Both of them come out looking older.`,
        `The war does not end cleanly. The rim colonies are still dying, the Gates are still failing, and the Concordat is still a hard, frightened country that keeps its promises. But it is a country that knows what it was built on, and a few of its promises are new.

Vey resigns the Tribunal and goes back to Brannoc Station. He has a line added beneath his daughter's name: *forty hours*. You visit him once, near the end. He pours two cups. He doesn't say thank you. He says, "She'd have liked you," which is worse, and better.`,
      ],
    },
    {
      id: 'crucible_failed',
      title: 'The Crucible Unfinished',
      req: FAILED,
      tone: 'bittersweet',
      text: [
        `The Tribunal strikes the Iron Lance from the Crucible list in a circular nobody reads. Your engagements are recounted, and the count is zero, because the Crucible does not count anything that comes before a retreat. It doesn't matter why you turned. The Tribunal does not ask, and the Tribunal does not distinguish.

The core falls, or bargains, or bleeds; the war ends in the way wars end, with a great many signatures. You are not at any of the ceremonies.`,
        `Vey sends you a private message a month later. It is the only thing he ever writes to you that is not an order.

*The Tribunal doesn't distinguish between running away and turning back for someone. I used to. I was on the Fifth Lift's return leg when the Gate closed. Some days I wish I had turned back. Some days I'm glad you did. — I.V.*`,
        `The Iron Lance is reassigned to escort duty on the Brannoc supply run: slow freighters, old routes, the same twelve beacons forever. It is honest work. Your crew stay, which surprises the personnel office. Every winter you put in at Brannoc Station and stand at the Wall of Names among people who also did not get there in time, and nobody there asks what your count was.`,
      ],
    },
    {
      id: 'iron_crown',
      title: 'The Iron Crown',
      req: { flag: 'the_crucible.inducted' },
      tone: 'dark',
      meta: ['the_crucible.iron_crown'],
      text: [
        `*Unanimous* strikes its colours in the core's last lane, and Admiral Nkem Osei surrenders her ship to the Iron Lance in person. She looks at you the way she looked at the Brannoc Gate twenty-three years ago: as something she failed to stop.

Three days later Idris Vey stands in the Assembly chamber, under the dome where the Brannoc vote was taken, and reads eleven words into a silence the size of a civilisation. *They're loading the Sixth. I'll be on it. Save me a window.*`,
        `The Iron Crucible becomes the Concordat's officer class, and you are one of its first. The Triage Roster is abolished with great ceremony and replaced, without any ceremony at all, by the Tribunal's own list of which colonies can be defended. It is a very similar list. It has a different letterhead.

If there are other truths about Brannoc, the Iron Crucible does not discuss them. Some truths only make more graves. You have learned to say that in a voice very like a Marshal's.`,
        `The Concordat pushes its convoys through the surviving Gates at triple the posted rate, because a victorious country needs feeding. The Gates fail faster. The technical bureau's folder gets thicker. Nobody in the Iron Crucible reads it; the Crucible's business is strength, and strength, the Marshal says, is the only mercy left.

On the anniversary of Brannoc you stand beside him at the Wall. He touches his daughter's name. You stand at attention beside him and think about nothing at all, which is a skill the Crucible teaches.`,
      ],
    },
    {
      id: 'veteran',
      title: 'Veteran',
      tone: 'bittersweet',
      text: [
        `The war ends with the Quorum Line broken and the core negotiating, which is the Consilium's word for losing slowly. The Iron Lance comes home with scorched plating and a crew that is still, mostly, the crew it left with.

Your name is not on the Iron Crucible's honour roll. Somewhere in the Tribunal's files there is a short report explaining why — a count that fell short, or an order you did not follow — and it is filed under a heading that sounds like weather.`,
        `You are a veteran now, which in the Concordat means a pension, a pin, and an invitation every year to stand at Brannoc Station while the Marshal tells the story of the Six Lifts. He tells it well. He always will. He believes every word, and you have learned not to look at his hands while he speaks.

At the reception afterwards he finds you by the tea urn and asks how the ship is. You tell him: one good bed, still.`,
        `Some nights you think about the Gates — the slow helix of pale fire, the interval that grows a little longer with every transit, the ships that go in and do not come out anywhere. The Concordat is spending them like ammunition. So is everyone. You are not sure anyone could stop it, and you are certain no one is going to try.

You keep flying. Veterans do. You are very careful, these days, about which windows you promise to save.`,
      ],
    },
  ],
};

export default campaign;
