import type { EventDef } from '../../types';

// Iron Concordat — random pool. Frightened people who were promised that
// strength would save them, and who are, sometimes, right. Conscription, the
// Brannoc Wall, the war tithe, the Andrachen money nobody mentions.

const events: EventDef[] = [
  // ───────────────────────────── hostile ─────────────────────────────
  {
    id: 'concordat.boarding_inspection',
    title: 'Writ of Inspection',
    text: `The Concordat gunship *Writ of Steel* doesn't ask you to stop. It tells you, in a voice that sounds as if it was issued along with the uniform.\n\n"Vessel, hold position for inspection under the Draft Enforcement Decree. We are searching for conscription evaders, Consilium agents and unlicensed munitions. Boarding party inbound. Resistance will be recorded as all three."\n\nThrough the scope you watch the boarding cutter detach: six marines in grey plate and one Karrukai pacing its airlock like something kept in a cage too small for it. The sergeant up front has a list. Every name on it is somebody's child.`,
    pool: { factions: ['concordat'], weight: 3, hostile: true },
    choices: [
      {
        text: `Let them board.`,
        random: [
          {
            weight: 2,
            text: `The marines go through your ship with the bored efficiency of people who do this forty times a week, checking every face against the list. Nobody matches. The sergeant chalks your hull — INSPECTED — and leaves a pamphlet on the honour of service, which {crew} later reads aloud in a series of voices.`,
            effects: { rep: { concordat: 1 } },
          },
          {
            weight: 1,
            text: `The sergeant stops at {crew} and frowns at his list. A resemblance; a birth-world; a name close enough. "This one's coming with us for verification." It takes two hours, a bribe and a great deal of shouting to get them back, unhurt but shaken, with a fresh draft number inked on one wrist.`,
            effects: { scrap: -25 },
          },
        ],
      },
      {
        text: `(Karrukai) Let {sp:karrukai} meet the boarding party at the airlock.`,
        req: { species: 'karrukai' },
        then: {
          text: `{sp:karrukai} unfolds in the airlock and clicks something low and long at the Karrukai marine. The marine goes very still, then clicks back. The sergeant doesn't speak it, but he sees his own shock-trooper take two steps backward. "Inspection complete," he says, without inspecting anything. On the way out, the marine leaves a ration bar on your deck: a courtesy, or an apology.`,
          effects: { log: 'Two Karrukai settled a Concordat inspection without a word anyone else understood.' },
        },
      },
      {
        text: `(Armory) Greet them at the airlock armed and armoured.`,
        req: { system: 'armory' },
        then: {
          text: `Six marines come through the hatch and find your crew in plate, weapons racked and ready, standing in an orderly line. The sergeant takes in the arithmetic. "Well drilled," he says, approving despite himself. "Inspection complete." From a Concordat sergeant, it is the highest compliment there is.`,
          effects: { rep: { concordat: 1 } },
        },
      },
      {
        text: `(Letter of marque) Show them your Tribunal letter of marque.`,
        req: { flag: 'concordat.letter_of_marque' },
        then: {
          text: `The sergeant reads the letter twice, then snaps a salute so crisp it nearly cracks. "Privateer. My apologies, Captain — the Tribunal's own." He leaves a crate of munitions "for the cause" and the pamphlet on the honour of service, which he signs for you, unasked, with a little flourish.`,
          effects: { missiles: 2 },
        },
      },
      {
        text: `Refuse the boarding.`,
        then: {
          text: `"Recorded," says the sergeant. The cutter's clamps hit your hull a moment later, and the breaching charge goes off like a slammed door. Grey plate pours through the gap. The Karrukai comes through first, low and fast, and it does not look as if it has ever been asked whether it wanted to.`,
          effects: { rep: { concordat: -1 } },
          fight: { template: 'boarder', strength: 0, surrender: true },
          win: {
            text: `The boarding cutter drifts away with those of its marines who can still walk. In the wreckage of the breach you find the sergeant's list. You don't read it. {crew} does, and goes quiet, and keeps it folded in a pocket for the rest of the voyage.`,
            effects: { loot: 'mid' },
          },
          surrender: {
            text: `The sergeant calls a halt with his hands up and his helmet off. He offers his cutter's stores and a clean report — "vessel inspected, no irregularities" — if you let his marines go home. "Half of them were drafted this year," he says. "Let them see the next one."`,
            effects: { loot: 'mid' },
          },
        },
      },
    ],
  },
  {
    id: 'concordat.war_tithe',
    title: 'The War Tithe',
    text: `A Concordat gunship, *Grim Arithmetic*, slides in front of you with the unhurried confidence of the biggest thing at the beacon.\n\n"Attention. Under the Defence of the Reach Act, all vessels transiting Concordat space owe a war tithe toward the front. Current assessment: one third of your fuel and munitions." The officer reading it has a burn scar along her jaw and the flat, practical voice of someone who has done the sums.\n\n"The Consilium doesn't defend this lane. We do. Strength is a public good, Captain. You are the public."`,
    pool: { factions: ['concordat'], weight: 3, hostile: true },
    choices: [
      {
        text: `Pay the tithe.`,
        then: {
          text: `Their quartermaster takes exactly a third — not a cell more — and gives you a receipt bearing the Tribunal's seal. "Your contribution will be used at the front," the officer says, and for the first time sounds almost warm. "Somebody's colony is still standing because of people like you. Probably."`,
          effects: { fuel: -2, missiles: -2, rep: { concordat: 1 } },
        },
      },
      {
        text: `(Kinetic weapon) Turn so they get a good look down your rail.`,
        req: { weaponFamily: 'kinetic' },
        then: {
          text: `You rotate the ship until your railgun's long barrel sits square in their bridge window. The officer considers it the way she considers everything: as a sum. "Assessment revised. Tithe waived for vessels contributing to regional defence." You're not sure what you've contributed. Neither is she. You both leave it there.`,
        },
      },
      {
        text: `(Letter of marque) Privateers of the Tribunal are exempt.`,
        req: { flag: 'concordat.letter_of_marque' },
        then: {
          text: `The officer reads your letter of marque and grunts. "Exempt. Lucky you." She waves you through, then adds, quite unexpectedly: "There's a lot of traffic in this sector that doesn't fly our colours. Here's where it is. You didn't get it from me." A patrol chart arrives a moment later, annotated in a neat, merciless hand.`,
          effects: { reveal: 'map' },
        },
      },
      {
        text: `Refuse. You'll defend yourself.`,
        then: {
          text: `"Then you'll defend yourself," the officer says, "and we'll see whether you're any good at it. If you are, we could use you." The gunship's batteries swing round, unhurried. They have clearly done this before, and been paid in full.`,
          effects: { rep: { concordat: -1 } },
          fight: { template: 'gunship', strength: 0, surrender: true },
          win: {
            text: `The *Grim Arithmetic* breaks off, holed and furious, its officer promising you a place on a list. Its hold is full of other ships' tithes: fuel cells, munitions, and a child's music box with a Tribunal receipt still taped to the lid.`,
            effects: { loot: 'mid' },
          },
          surrender: {
            text: `The officer offers terms crisply: she'll hand over the tithes she collected today if you let her limp back to the front. "They'd have gone to the war anyway," she says. "This way some of them go home." She does not sound sorry about it.`,
            effects: { loot: 'mid' },
          },
        },
      },
    ],
  },
  {
    id: 'concordat.field_court',
    title: 'Field Court',
    text: `The Concordat cruiser *Brannoc Remembered* is holding a court at the beacon, which in the Concordat means a bulkhead, a list and an airlock.\n\nSix prisoners kneel in a cargo bay lit for broadcast. The charge is Unmade sabotage; field execution is authorised. Five have the scarred hands of Unmade deacons and say nothing at all. The sixth is a gangly Sapien boy who won't stop talking. "I'm not Unmade. I'm Drift. Our ark took on passengers. I didn't know what they were. I'm *Drift*."\n\nThe cruiser's captain notices you watching and opens a channel. "Neutral vessel. You may observe. Justice should be seen."`,
    pool: { factions: ['concordat'], weight: 2, hostile: true, minSector: 3, once: true },
    choices: [
      {
        text: `(Yssari) Have {sp:yssari} listen to the boy.`,
        req: { species: 'yssari' },
        then: {
          text: `{sp:yssari} listens, glowing pale. "He's telling the truth. Every word. He's so frightened it hurts to look at." You say so, on the open channel. The captain is silent. Then: "Concordat justice is not blind, Captain. Merely busy." The boy is shoved into your airlock without ceremony. The other five are not.`,
          effects: { crew: { species: 'sapien', name: 'Jory Calder' }, rep: { drift: 1 }, log: 'Took a Drift boy out of a Concordat field court.' },
        },
      },
      {
        text: `(Transpad) Beam the boy out of the bay.`,
        req: { system: 'teleporter' },
        then: {
          text: `The transpad grabs the boy mid-sentence. He materialises on your pad still talking, then stops, then sits down very hard. On the cruiser, alarms. The captain's voice stays perfectly calm. "That was a prisoner of the Tribunal." His guns come round with the same calm, one by one.`,
          effects: { crew: { species: 'sapien', name: 'Jory Calder' }, rep: { concordat: -2, drift: 1 } },
          fight: { template: 'cruiser', strength: 1 },
          win: {
            text: `The *Brannoc Remembered* breaks off with smoke in its corridors. Jory Calder spends the battle under your galley table and emerges afterwards to ask whether you need anyone who can cook for three thousand. It turns out that you do, approximately.`,
            effects: { loot: 'mid', log: 'Took a Drift boy out of a Concordat field court.' },
          },
        },
      },
      {
        text: `Argue for the boy's custody under neutral-transit law.`,
        random: [
          {
            weight: 1,
            text: `The captain hears you out with real courtesy, then explains that neutral-transit law is a Consilium invention and the Concordat seceded from it, along with much else. The boy is returned to his knees. You are invited to keep observing. You leave before the airlock cycles.`,
          },
          {
            weight: 1,
            text: `The captain hears you out, and something in your argument — or in the boy's voice — catches. "Take him," he says abruptly. "If he's lying, he's your problem. If he isn't, he's mine, and I've enough of those." The boy is pushed through the airlock into your arms. The other five are not so lucky.`,
            effects: { crew: { species: 'sapien', name: 'Jory Calder' }, rep: { drift: 1 }, log: 'Took a Drift boy out of a Concordat field court.' },
          },
        ],
      },
      {
        text: `Watch, as invited.`,
        then: {
          text: `You watch. It is very quick and very orderly, and the boy is still talking when the airlock cycles. Afterwards the captain thanks you for bearing witness. "Strength isn't cruelty," he says. "Cruelty would be letting them try again." He sounds as though he believes it. He sounds as though he needs to.`,
          effects: { rep: { concordat: 1 } },
        },
      },
      {
        text: `Open fire on the cruiser.`,
        then: {
          text: `Something in you refuses this. Your weapons come up, and the cruiser's captain sighs like a man who expected nothing better from neutrals. "Then you may join them," he says, and the broadcast lights in the cargo bay stay on, so that everyone can see.`,
          effects: { rep: { concordat: -2 } },
          fight: { template: 'cruiser', strength: 1, surrender: true },
          win: {
            text: `When the cruiser breaks off, its bay doors are open and the prisoners are in your airlock: the boy, and the five deacons, who thank you in a language of total silence and ask to be set down at the next beacon. One of them touches the boy's hair as she goes.`,
            effects: { crew: { species: 'sapien', name: 'Jory Calder' }, rep: { drift: 1, unmade: 1 }, loot: 'mid' },
          },
          surrender: {
            text: `The captain offers to release his prisoners if you let him withdraw. You take all six. The deacons leave at the next beacon without a word. The boy stays, and asks whether you need anyone who can cook for three thousand. Approximately, you do.`,
            effects: { crew: { species: 'sapien', name: 'Jory Calder' }, rep: { drift: 1, unmade: 1 } },
          },
        },
      },
    ],
  },
  {
    id: 'concordat.drift_levy',
    title: 'The Defence Levy',
    text: `A Drift ark, the *Patience of Ice*, hangs at the beacon like a small frozen moon, its long-burn drive banked to a glow. Three Concordat gunships sit off its bow with their weapons warm.\n\nThe Concordat commander is reasonable, in the way of people with more guns. "This ark crosses forty Concordat-defended systems a decade and has never paid a mark toward their defence. The Tribunal assessed a levy. They refused it by Assembly vote."\n\nThe ark's speaker, an old Loam with a voice like rain on moss, answers on the same channel. "We did not ask to be defended. We do not land. Your war is a planet thing."\n\nBoth of them, you realise, are waiting to see what you do.`,
    pool: { factions: ['concordat'], weight: 2, hostile: true, minSector: 2 },
    choices: [
      {
        text: `Help the Concordat enforce the levy.`,
        then: {
          text: `You fall in beside the gunships. The ark's Assembly votes again — you can watch the lights of it ripple across the hull — and its mounted guns come alive. The *Patience of Ice* was travelling before the Concordat existed. It does not intend to start paying now.`,
          effects: { rep: { concordat: 1, drift: -2 } },
          fight: { faction: 'drift', name: 'Patience of Ice', template: 'station', strength: 0 },
          win: {
            text: `The ark's guns fall silent and its Assembly, after a long vote, pays the levy. The commander passes you a share. Through the ark's ports, children watch Concordat lighters carry off their winter stores. Nobody aboard waves, and you find that you notice.`,
            effects: { loot: 'mid', rep: { concordat: 1 } },
          },
        },
      },
      {
        text: `Put your ship between the ark and the guns.`,
        then: {
          text: `You slide {ship} across the gunships' firing line and keep your shields high. The commander's voice cools by several degrees. "Noted, Captain. The Tribunal does not negotiate under threat." Behind you, the ark's hull flickers with a new vote; its old guns begin, slowly, to wake.`,
          effects: { rep: { drift: 2, concordat: -2 } },
          fight: { faction: 'concordat', template: 'gunship', strength: 1, surrender: true },
          win: {
            text: `The gunships fall back. The ark's Assembly votes — unanimously, which almost never happens — to grant you the hospitality of the long burn: fuel, food, and a recording of three thousand people saying thank you in a ragged, overlapping chorus.`,
            effects: { fuel: 2, loot: 'mid' },
          },
          surrender: {
            text: `The commander offers to withdraw and report the levy "uncollectable". "They'll send a bigger ship," she warns. "And the ark still won't pay. You've won them a season, nothing more." The ark's Assembly sends you fuel, and a recording of three thousand people saying thank you.`,
            effects: { fuel: 2, loot: 'low' },
          },
        },
      },
      {
        text: `(Loam) Ask {sp:loam} to speak with the ark's elder.`,
        req: { species: 'loam' },
        then: {
          text: `{sp:loam} and the ark's speaker talk on a slow channel for an hour, in long pauses that make the commander drum her fingers on her console. At the end, the ark offers not money but a service: free long-burn passage for Concordat wounded, for as long as the ark flies. The commander takes it upstairs. Astonishingly, upstairs says yes.`,
          effects: { rep: { concordat: 1, drift: 1 }, log: 'Brokered a Drift-Concordat bargain: wounded ride the long burn for free.' },
        },
      },
      {
        text: `This isn't your fight. Leave.`,
        then: {
          text: `You jump out before anyone decides you're a participant. The last thing on your scope is the ark's hull lighting up with the flicker of another Assembly vote, the gunships edging closer, and neither side blinking. You never hear how it ends, which is its own kind of answer.`,
        },
      },
    ],
  },
  {
    id: 'concordat.live_fire',
    title: 'Live-Fire Exercise',
    text: `"Attention, civilian vessel. You have entered a designated live-fire exercise zone." The voice belongs to a training instructor with a gravel throat and no patience. "You are now Target Designate Four. Please do not take this personally."\n\nSix Concordat trainer craft swing toward you in a ragged formation that would make any drill sergeant weep. Their pilots are conscripts; you can hear them on the open channel arguing about who is on whose wing. One of them is crying a little. "Cadets! The target will not wait for you to feel ready!"\n\nThe target would, you'd like to point out, rather not be a target at all.`,
    pool: { factions: ['concordat'], weight: 2, hostile: true, maxSector: 5 },
    choices: [
      {
        text: `Shields up, guns cold — let them practise.`,
        random: [
          {
            weight: 2,
            text: `For forty minutes you are shot at, gently, by teenagers. Your shields shrug off most of it. The instructor grudgingly pays a hire fee, "per regulation, for civilian target services", and the crying cadet sends you a private message: *thank you for not shooting back.*`,
            effects: { hull: -2, rep: { concordat: 1 }, loot: 'low' },
          },
          {
            weight: 1,
            text: `Most of the cadets are terrible. One is not, and that one finds a gap in your shields on the very first pass. The instructor is delighted. You are less delighted, sealing the breach. She pays the regulation fee and adds a bonus for "educational value".`,
            effects: { hull: -5, rep: { concordat: 1 }, loot: 'mid' },
          },
        ],
      },
      {
        text: `(Decoy drone) Launch your decoy and let them shoot at that instead.`,
        req: { droneKind: 'decoy' },
        then: {
          text: `Your decoy blooms into three ghost hulls, and the cadets — bless them — go after all three. Not one shot touches you. The instructor watches in silence, then laughs for the first time in what sounds like years. "Lesson one," she tells her cadets. "Everything lies." She pays you double.`,
          effects: { rep: { concordat: 1 }, loot: 'mid' },
        },
      },
      {
        text: `(Veil) Vanish, and let them hunt for you.`,
        req: { system: 'cloaking' },
        then: {
          text: `You cloak. Six cadets spend twenty minutes searching an empty patch of sky while their instructor's voice grows steadily more terrible. When you reappear behind the formation, she's laughing despite herself. "Lesson two: the enemy doesn't wait to be seen." She pays you, and asks whether you're free next week.`,
          effects: { rep: { concordat: 1 }, loot: 'low' },
        },
      },
      {
        text: `Fight back for real.`,
        then: {
          text: `You open fire. The formation shatters on the first volley; half the cadets break and run, and the instructor's voice goes from bored to deadly in a single breath. "All craft, this is no longer an exercise. I say again: *no longer an exercise*."`,
          effects: { rep: { concordat: -2 } },
          fight: { template: 'fighter', strength: -1, flee: true },
          win: {
            text: `The instructor's craft is the last to fall back. She doesn't threaten you. She reads your registry number aloud, slowly, so her cadets can write it down. You suspect it will be the most important thing they learn this year.`,
            effects: { loot: 'low' },
          },
          fled: {
            text: `The trainers scatter and jump for home, the instructor last, still shouting. Somewhere in the Concordat, six conscripts have learned that the enemy shoots back. You have taught them this for free, and the Tribunal will not thank you for it.`,
          },
        },
      },
      {
        text: `Jump out before the exercise begins.`,
        then: {
          text: `You spin up the drive and leave the cadets to an empty sky. The instructor sounds almost disappointed. "Target Designate Four has fled," she announces. "Cadets, note: civilians are cowards. Also note: civilians live longer. Both of these facts will be on the test."`,
          effects: { fuel: -1 },
        },
      },
    ],
  },

  // ───────────────────────────── peaceful ─────────────────────────────
  {
    id: 'concordat.vey_broadcast',
    title: 'The Marshal Speaks',
    speaker: { name: 'Marshal Idris Vey', species: 'sapien', faction: 'concordat' },
    text: `Every channel at the beacon goes dark at once, then fills with the same face: Marshal Idris Vey, grey-bearded, in a plain uniform, standing before a memorial wall so long it curves out of frame.\n\n"This is the Brannoc Wall. Every name on it belonged to a citizen of the Consilium on the day the Consilium voted to let the Reach go dark. My daughter's name is on the forty-first panel." He doesn't look at it. "The Consilium calls strength barbarism. I call it the only promise a frightened world can keep."\n\nThe broadcast ends. A Concordat recruiting frigate, which has clearly been waiting for its cue, hails you directly.`,
    pool: { factions: ['concordat'], weight: 2, once: true },
    choices: [
      {
        text: `Hear the offer.`,
        then: {
          text: `The recruiting officer is young and very sincere. "The Tribunal issues letters of marque to captains of proven independence. Fly under our protection, strike Consilium shipping where you find it, keep a share of the prize." He slides a document across the channel. "The Marshal reads the Wall every morning. He'd like to read fewer names."`,
          choices: [
            {
              text: `Sign the letter of marque.`,
              then: {
                text: `You sign. The officer salutes with both hands and transmits the letter to your transponder, where it will sit like a stone in a pocket. "Welcome to the cause, Captain. The Consilium will call you a pirate." He smiles. "They called us worse, and we're still here."`,
                effects: { rep: { concordat: 2, consilium: -2 }, flag: 'concordat.letter_of_marque', loot: 'low', log: 'Signed a Tribunal letter of marque against Consilium shipping.' },
              },
            },
            {
              text: `Decline politely.`,
              then: {
                text: `The officer takes it well; he has been told no a great many times this week. "The offer stands while the Wall stands," he says, "and I'm afraid the Wall is getting longer." He sends you a copy of the broadcast "to think about". You don't delete it. You're not sure why.`,
              },
            },
          ],
        },
      },
      {
        text: `(Choir) Ask {sp:choir} what they heard beneath the broadcast.`,
        req: { species: 'choir' },
        then: {
          text: `{sp:choir} has their eyes closed. "He believes every word. That's not what I heard." They frown. "Under his voice, on the carrier, the Echo was loud. Something very old was grieving. I don't think it was grieving for Brannoc." They won't say more, and you notice they don't sleep that night.`,
          effects: { log: 'Something in the Echo grieved beneath the Marshal\'s broadcast.' },
        },
      },
      {
        text: `Cut the channel.`,
        then: {
          text: `You cut it. The frigate doesn't hail again. Vey's face lingers on your dead screen a moment longer than it should, burned in. Somewhere aboard, {crew} is humming the anthem that played under the broadcast, and stops when they notice they're doing it.`,
        },
      },
    ],
  },
  {
    id: 'concordat.draft_lottery',
    title: "The Lottery at Kell's Rock",
    text: `Kell's Rock is a mining hab with a Concordat flag, a Concordat garrison and, today, a Concordat draft lottery. Everyone between sixteen and sixty has a number. The numbers are drawn on a screen in the main concourse, live, while the whole hab watches.\n\nIt's fair. It's genuinely fair; the recruiting officer makes sure everyone can see. Except that the governor's son, you're told in a whisper, was never issued a number at all.\n\nA girl with a fresh number on her wrist and a tool belt on her hip finds you in the docking ring. "I can fix anything with a drive in it. Take me with you. Please. I'll be gone before they call it."`,
    pool: { factions: ['concordat'], weight: 2, maxSector: 6 },
    choices: [
      {
        text: `Hide her aboard.`,
        random: [
          {
            weight: 2,
            text: `She folds herself into a cargo locker with the ease of long practice. Nobody checks. By the time her number is called you're two jumps out, and she's already re-seated your coolant lines. "Rell," she says, holding out a greasy hand. "I'll earn it. I promise I'll earn it."`,
            effects: { crew: { species: 'sapien', name: 'Rell Ashby' }, rep: { concordat: -1 } },
          },
          {
            weight: 1,
            text: `A military police sweep goes through the docking ring before you can undock, scanning wrists. They find her in your cargo locker in under a minute. The MP sergeant doesn't shout; she only looks tired. "Aiding evasion." Her gunship is already sliding across your exit vector.`,
            effects: { crew: { species: 'sapien', name: 'Rell Ashby' }, rep: { concordat: -1 } },
            fight: { template: 'gunship', strength: -1, surrender: true },
            win: {
              text: `You punch out through the gunship's line with Rell white-faced in your engine room. She doesn't say anything for a long while. Then she says, "They'll draw another number for mine." You both know whose number it will be.`,
              effects: { loot: 'low' },
            },
            surrender: {
              text: `The MP sergeant offers terms: the girl stays with you, and her report says the locker was empty. "I've a daughter her age," she says, "on a different rock, with a different number. Don't make me regret it."`,
              effects: { loot: 'low' },
            },
          },
        ],
      },
      {
        text: `(Breach Spike) Pull the hab's draft registry.`,
        req: { system: 'hacking' },
        then: {
          text: `Your spike finds the registry in under a minute. The governor's son is listed — exempt, "essential administrative personnel", aged fifteen and a half. You put it on the concourse screen. The recruiting officer, a true believer, goes white with rage and issues the boy a number live. It's drawn third. Rell's, reshuffled, isn't drawn at all. She fixes your drive for free.`,
          effects: { hull: 4, rep: { concordat: 1 }, log: "Put the governor's son into the Kell's Rock lottery." },
        },
      },
      {
        text: `Refuse. The hab needs its defenders.`,
        then: {
          text: `"Then who defends me?" she asks, and doesn't wait for an answer. As you undock, her number comes up on the concourse screen, fifth draw. She's standing at the front of the crowd when it does, chin up, tool belt on, already walking toward the recruiting desk.`,
          effects: { rep: { concordat: 1 } },
        },
      },
    ],
  },
  {
    id: 'concordat.washout',
    title: 'Punishment Pod',
    text: `The distress beacon comes from a Concordat punishment pod: a coffin-sized cell with a week of air and a transponder that broadcasts the occupant's crime on a loop. *INSUBORDINATION. INSUBORDINATION. INSUBORDINATION.*\n\nInside, curled tight around all six legs, is a Karrukai in the tatters of a shock-trooper harness. Her tag reads Ssk'arra. The pod's log is brief: during the storming of a rim settlement she was ordered to clear a school, and she sat down in its doorway instead and refused to move.\n\nHer air has two days left. Her pursuers, by the pod's own telemetry, are about one day out.`,
    pool: { factions: ['concordat', 'independent'], kind: 'distress', weight: 2, once: true, maxSector: 6 },
    choices: [
      {
        text: `Bring her aboard.`,
        random: [
          {
            weight: 2,
            text: `She uncurls in your airlock slowly, testing each limb, then fixes you with eyes like wet amber and clicks something soft. You don't speak Karrukai, but you understand *thank you*, and you understand *I won't*. She'll fight for you. She will not fight for just anything.`,
            effects: { crew: { species: 'karrukai', name: "Ssk'arra" }, rep: { concordat: -1 } },
          },
          {
            weight: 1,
            text: `You've barely got her aboard when a Concordat cutter drops in, hailing for the "return of military property". Ssk'arra goes very still behind you. Then she clicks once, sharply, and walks to your weapons station as though she has served there all her life.`,
            effects: { crew: { species: 'karrukai', name: "Ssk'arra" }, rep: { concordat: -1 } },
            fight: { template: 'fighter', strength: 0, flee: true },
            win: {
              text: `The cutter breaks apart. Ssk'arra watches it go without expression, grooms a burn from one foreleg, and goes to find somewhere to sleep. In the morning she's in the gunnery seat, waiting. She is very, very good.`,
              effects: { loot: 'low' },
            },
            fled: {
              text: `The cutter breaks off and runs for home to report its property lost. Ssk'arra watches it go, then clicks something to herself that sounds very much like a laugh, and goes to find somewhere warm to sleep.`,
            },
          },
        ],
      },
      {
        text: `(Karrukai) Let {sp:karrukai} talk to her first.`,
        req: { species: 'karrukai' },
        then: {
          text: `{sp:karrukai} crouches by the pod, and the two of them click at each other a long time, a rattling exchange that sounds a little like laughter and a little like grief. When it ends, {sp:karrukai} turns to you and dips their head once: *she'll come*. Then they show you, with three precise claws, how to scrub her tag from the pod's transponder.`,
          effects: { crew: { species: 'karrukai', name: "Ssk'arra" }, log: 'Pulled a Karrukai conscientious objector out of a punishment pod.' },
        },
      },
      {
        text: `Top up her air and leave the pod for her pursuers.`,
        then: {
          text: `You top up the pod's air and leave it where it is. Whether that is mercy depends on what the Concordat does with insubordinate shock-troopers, which you would rather not imagine. The beacon keeps looping as you jump. *INSUBORDINATION.*`,
          effects: { rep: { concordat: 1 } },
        },
      },
    ],
  },
  {
    id: 'concordat.relief_convoy',
    title: 'Convoy to Vashen Deep',
    speaker: { name: 'Convoy Master Ostrum', species: 'cindral', faction: 'concordat' },
    text: `A Concordat relief convoy waits at the beacon: four battered freighters of medicine, water reclaimers and seed stock, bound for a front-line colony called Vashen Deep. Their escort was pulled away yesterday to plug a hole in the line.\n\nThe convoy master is a Cindral with a cracked shell and a laugh like a kettle. "The Tribunal pays escorts well. Not as well as it should, the misers, but well." He hisses with amusement. "Vashen Deep has nine thousand people, a Consilium raider problem, and a Gate that won't last the year. Help us bring them one more season, Captain."`,
    pool: { factions: ['concordat'], weight: 2, minSector: 2 },
    choices: [
      {
        text: `Escort the convoy.`,
        random: [
          {
            weight: 2,
            text: `The run to Vashen Deep is long, cold and blessedly dull. The colony's landing field is lined with people when you arrive — not cheering, just watching the freighters come down, as if they'd forgotten what arrival looks like. The convoy master pays in full and adds a crate of his own. "For not being interesting."`,
            effects: { fuel: -1, rep: { concordat: 2 }, loot: 'mid' },
          },
          {
            weight: 1,
            text: `Two jumps out, a Consilium raider drops on the convoy. Not a pirate: a Plenary interdiction ship with orders to starve the front. Its captain warns you off on an open channel. She sounds about as unhappy about this as you are, and then she opens fire.`,
            fight: { faction: 'consilium', template: 'gunship', strength: 0, surrender: true },
            win: {
              text: `The raider falls back, and the convoy limps on to Vashen Deep, where nine thousand people get one more season. The convoy master pays in full and toasts you with something that steams. "To the misers," he says, "and to you."`,
              effects: { rep: { concordat: 2 }, loot: 'mid' },
            },
            surrender: {
              text: `The Plenary captain offers terms: she'll log the convoy "not located" and let it pass. "I have family on a Periphery world," she says. "Take your medicine to them, Captain. I'll take my reprimand." The convoy reaches Vashen Deep a day late and entirely whole.`,
              effects: { rep: { concordat: 2 }, loot: 'low' },
            },
          },
        ],
      },
      {
        text: `(Defence drone) Fly point, with your drone screening the freighters.`,
        req: { droneKind: 'defense' },
        then: {
          text: `Your defence drone flies circles around the slowest freighter for six jumps, and on the fourth swats a missile out of the dark. You never see who fired it. Vashen Deep receives its convoy whole. The convoy master gives you a crate of drone parts and a nickname you sincerely hope does not stick.`,
          effects: { rep: { concordat: 2 }, loot: 'mid', droneParts: 2 },
        },
      },
      {
        text: `Decline. You have your own road.`,
        then: {
          text: `The convoy master clicks his shell. "Everyone does," he says, not unkindly. The freighters leave without an escort an hour later, running dark. You never learn whether they made it. Vashen Deep's Gate, you hear much later, is still open. For now.`,
        },
      },
    ],
  },
  {
    id: 'concordat.andrachen_crates',
    title: 'Bills of Lading',
    text: `A Concordat quartermaster's freighter has lost power at the beacon, and its crew — two bored conscripts and a fussy Sapien logistics officer — will pay anyone for a jump-start.\n\nWhile you work, {crew} notices the cargo. Forty crates of reactor shielding, Concordat-stamped, on a pallet whose underside bears a different stamp: a Verge escrow seal and, beneath it, a tiny embossed gilded hand. The logistics officer sees you see it, and goes the colour of old paper.\n\n"The Tribunal buys through intermediaries," he says. "Everyone does. It doesn't mean anything." He's sweating. He knows exactly what it means.`,
    pool: { factions: ['concordat'], weight: 1, minSector: 4, once: true },
    choices: [
      {
        text: `Finish the repair and forget what you saw.`,
        then: {
          text: `You finish the repair. The officer pays you double, which is what silence costs this week, and makes very sure you watch him burn the pallet's underside with a cutting torch. He doesn't look at you as you undock. Nobody in the Concordat looks at that crest for long.`,
          effects: { loot: 'mid', rep: { concordat: 1 } },
        },
      },
      {
        text: `(Mhirsa) Let {sp:mhirsa} take a look at the crest.`,
        req: { species: 'mhirsa' },
        then: {
          text: `{sp:mhirsa} looks at the crest a long time without moving. "Gilded hand," they say at last. "They used to stamp it on our collars." They photograph it — seal, crest, lading numbers, all of it — and send it to a Compact address before you can decide anything. "The Yokebreakers will want this. Don't ask me not to." You don't.`,
          effects: { rep: { mhirsa: 2, concordat: -1 }, flag: 'concordat.andrachen_evidence', log: 'Sent proof of Andrachen money in Concordat armour to the Mhirsa Compact.' },
        },
      },
      {
        text: `Copy the bills of lading and sell them to the Consilium.`,
        then: {
          text: `The Ninth Bureau pays handsomely for proof that Concordat armour is bought with Andrachen money — so handsomely that you wonder what they'll do with it. Propaganda, probably. Leverage, certainly. Somewhere, a Concordat Marshal is about to have a very bad month, and some of the bad will roll downhill.`,
          effects: { loot: 'mid', rep: { consilium: 1, concordat: -2 }, flag: 'concordat.andrachen_evidence' },
        },
      },
      {
        text: `Ask the officer what he thinks of it.`,
        then: {
          text: `He laughs, sharp and miserable. "What I think? The Consilium abandoned us, the Verge bleeds us, and nobody else will sell us armour. If the devil had reactor shielding we'd buy it from the devil." He wipes his face. "I think I'd like you to leave now, please." He pays you anyway.`,
          effects: { loot: 'low' },
        },
      },
    ],
  },
  {
    id: 'concordat.field_hospital',
    title: 'Hospital Ship Cinder Oath',
    speaker: { name: 'Chief Surgeon Halvarre', species: 'vor', faction: 'concordat' },
    text: `The *Cinder Oath* was a troop carrier once. Now its holds are wards and its hangar is a triage floor, and its surgeons work shifts that never quite end. It's parked at the beacon to take on wounded from the front, trading anything it doesn't need for anything it does.\n\nThe chief surgeon is a Vor with a stim-stick she isn't allowed to light. "We're short of everything but patients," she says. "Concordat, Consilium, conscripts, deserters, one confused Choral pilgrim. We patch whoever comes through the door. The Tribunal disapproves. The Tribunal can come and hold a retractor."`,
    pool: { factions: ['concordat'], weight: 2 },
    choices: [
      {
        text: `Trade with their quartermaster.`,
        then: {
          text: `The quartermaster sells what the wards can spare, at prices that suggest he would rather not be selling anything at all. Every crate has a name scrawled on it in grease pencil — the patient whose bed it came out from under, you assume, or the one it will go to next.`,
          store: true,
        },
      },
      {
        text: `(Seren) Offer {sp:seren} to the wards for a shift.`,
        req: { species: 'seren' },
        then: {
          text: `{sp:seren} floats into the triage hangar and simply stays, glowing, for eleven hours. Wounds close faster. People stop screaming. The surgeon watches with her unlit stim-stick between her teeth, and eventually takes it out. "I'd conscript you if I could," she tells them. She sends you off with a medical mesh worth more than your hull.`,
          effects: { rep: { concordat: 2 }, augment: 'med_mesh' },
        },
      },
      {
        text: `(Medbay) Take some of the walking wounded through your own medbay.`,
        req: { system: 'medbay' },
        then: {
          text: `You take six walking wounded aboard and run them through your medbay while the *Cinder Oath* deals with the ones who can't walk. One is a Consilium prisoner. Nobody mentions it. When you bring them back, the surgeon pays you in fuel, and the prisoner salutes you, which he very much isn't supposed to do.`,
          effects: { rep: { concordat: 1 }, fuel: 2 },
        },
      },
      {
        text: `Donate spare parts to the wards.`,
        then: {
          text: `You hand over a box of parts and some scrap. The surgeon accepts with a nod worth more than thanks. Before you leave, her orderlies go through your crew with scanners and needles and stern advice about sleep, and everyone walks a little straighter for it, at least for a day.`,
          effects: { scrap: -15, rep: { concordat: 1 } },
        },
      },
    ],
  },
];

export default events;
