import type { EventDef } from '../../types';

// The Mhirsa Compact. Freed people with short lives and long memories,
// building everything new, trusting almost no one, hunting the House that
// bred them. They are right to be afraid. Sometimes they become what they
// fled. The Andrachen are courteous, patient, and never quite where the
// violence is. Mhirsa crew are the key at every checkpoint.

const events: EventDef[] = [
  // ───────────────────────────── peaceful ─────────────────────────────
  {
    id: 'mhirsa.wall_of_names',
    title: 'The Wall of Names',
    speaker: { name: 'Guide Asha Ren-Toll', species: 'mhirsa', faction: 'mhirsa' },
    text: `The memorial station is new — everything Mhirsa is new — but the names on its walls are not. Two hundred thousand of them, carved into stone hauled from the ruins of Andrachen breeder-stations, covering every surface from deck to ceiling. Mhirsa schoolchildren are touring it in a noisy, solemn line.

Their guide is perhaps twenty and already silvering at the temples. "We live to sixty, if we're lucky," she tells the children. "The House made us that way. Cheaper to replace than to repair. So we remember fast, and we remember hard."

She sees you watching and doesn't stop. "Visitors are welcome. Visitors are expected to read at least one name aloud."`,
    pool: { factions: ['mhirsa'], weight: 2, once: true },
    choices: [
      {
        text: 'Read a name aloud.',
        then: {
          text: `You pick one at random — *Oshe, of the Seventh Pen, aged nine* — and read it aloud. The children repeat it after you, all at once, a ragged chorus that rings off the stone. The guide nods. "Now she's been said by someone who wasn't us," she says. "That matters more than you'd think." She gives you a memorial token for your bridge.`,
          effects: { rep: { mhirsa: 1 }, flag: 'mhirsa.read_a_name' },
        },
      },
      {
        text: '(Mhirsa) {sp:mhirsa} goes looking for a family name.',
        req: { species: 'mhirsa' },
        then: {
          text: `{sp:mhirsa} walks the walls for an hour, fingers trailing over the stone, and finds it on the fourth level: a great-great-grandmother, *Vessa, Breeder-Line Amberlight*. "Thirty-one," {sp:mhirsa} says. "She was thirty-one. That was old, for them." The children gather round in silence. The guide carves a small mark beside the name: *remembered by kin, this year*.`,
          effects: { rep: { mhirsa: 2 }, codex: 'mhirsa', flag: 'mhirsa.read_a_name' },
        },
      },
      {
        text: '(Karrukai) The guide wants to ask {sp:karrukai} something.',
        req: { species: 'karrukai' },
        then: {
          text: `The guide crouches in front of {sp:karrukai} and asks, very directly, whether the Concordat still conscripts their people. {sp:karrukai} clicks *yes*. The children go quiet. "Then we should be carving your names too," the guide says, "and we're not." She says it loudly enough for the station's recorders. A teacher hurries the children on. The guide doesn't move.`,
          effects: { rep: { mhirsa: 1 }, codex: 'karrukai' },
        },
      },
      {
        text: '(Spliced) {sp:spliced} wants to pay their respects.',
        req: { species: 'spliced' },
        then: {
          text: `The guide sees {sp:spliced}'s graft-seams and her face closes like a door. "The Halls tell our story as theirs," she says. "Their first grafts came out of these pens." {sp:spliced} doesn't argue. They read three names aloud, slowly, then a fourth, then ask the guide to choose one more for them. She does. It isn't forgiveness. It isn't nothing.`,
          effects: { rep: { mhirsa: 1 }, flag: 'mhirsa.read_a_name' },
        },
      },
      {
        text: 'Leave a donation and go quietly.',
        req: { scrap: 10 },
        then: {
          text: `You walk one corridor of names and leave scrap in the box by the airlock. On your way out the children are singing — not a hymn, but a work-song, the kind their great-grandparents sang in the pens, with new words. It is very loud and very cheerful and it nearly breaks your heart.`,
          effects: { scrap: -10, rep: { mhirsa: 1 } },
        },
      },
    ],
  },

  {
    id: 'mhirsa.a_family_heirloom',
    title: 'A Family Heirloom',
    speaker: { name: 'Envoy Corisande Aubrel', species: 'sapien', faction: 'andrachen' },
    text: `The yacht that matches your velocity is beautiful: gilt and pearl, soft lights, and a perfectly composed envoy in a dove-grey coat. She represents, she says, a "private family trust", which in this part of space means only one thing.

"A small commission. A family heirloom, in a sealed case, to be carried through Compact space to a cousin on the far side. The Compact searches our vessels very thoroughly, you understand. Yours, they will merely search thoroughly." The fee she names is extraordinary.

"It's nothing dangerous," she adds. "It's only the past. Some of us are sentimental about the past."`,
    pool: { factions: ['mhirsa', 'andrachen'], weight: 2, once: true },
    choices: [
      {
        text: 'Take the case and the fee.',
        then: {
          text: `The case comes aboard: small, heavy, sealed with House wax. Her fee arrives with it, in full, along with a card bearing her personal channel. "If you ever need a friend in finance," she says, "we are very good friends to have." You don't open the case. You notice your crew walking around the hold rather than through it.`,
          effects: { scrap: 60, rep: { andrachen: 2 }, flag: 'mhirsa.carried_heirloom' },
        },
      },
      {
        text: 'Refuse.',
        then: {
          text: `"A pity," says the envoy, without a flicker. "Do keep the card." She sends it anyway: heavy, cream-coloured, embossed with nothing at all. Your crew argue about whether to burn it. In the end someone pins it to the galley wall as a reminder of something, though nobody can agree on what.`,
        },
      },
      {
        text: 'Report the yacht to the Compact.',
        then: {
          text: `You send the yacht's position and transponder down the Compact band. The envoy watches you do it, still smiling. "How tiresome," she says, and her yacht folds away into FTL before the first Yokebreaker arrives. The Yokebreakers thank you, gruffly. One of them says, "She'll come back. They always come back."`,
          effects: { rep: { mhirsa: 2, andrachen: -2 } },
        },
      },
      {
        text: '(Mhirsa) {sp:mhirsa} is standing behind you on the bridge.',
        req: { species: 'mhirsa' },
        then: {
          text: `The envoy's eyes slide past you to {sp:mhirsa}, and her smile changes: it becomes warmer, which is the frightening part. "Oh," she says. "Cousin." {sp:mhirsa} doesn't move. She goes on, gently: "You have the Amberlight jaw. We kept very good records." Then {sp:mhirsa} cuts the channel with one hand and stands there shaking, and you report the yacht without needing to discuss it.`,
          effects: { rep: { mhirsa: 2, andrachen: -2 }, codex: 'andrachen' },
        },
      },
      {
        text: "(Yssari) Ask {sp:yssari} what's really in the case.",
        req: { species: 'yssari' },
        then: {
          text: `"She believes it's an heirloom," {sp:yssari} says slowly. "With her whole heart. That's what frightens me. Ask her what kind." You ask. The envoy tilts her head. "Bloodlines," she says, quite unembarrassed. "Breeding records. Our family's, and the families we kept. Do you burn your grandparents' letters, Captain?" You decline. She seems genuinely puzzled.`,
          effects: { codex: 'andrachen', rep: { andrachen: -1 } },
        },
      },
    ],
  },

  {
    id: 'mhirsa.the_karrukai_question',
    title: 'The Karrukai Question',
    text: `A Mhirsa captain meets you at the beacon in a battered cutter, alone, off the record. In her cargo bay is a Karrukai: six legs, scarred carapace, Concordat conscript brands burned into one flank. A deserter.

"The Council won't take her," the captain says. "Officially. The Concordat helped us in the Slave Wars, and we don't condemn them. Officially." Her lip curls on the word. "They breed Karrukai into shock troops the way the House bred us into labour. Everyone knows it. Nobody says it. If *you* take her, nobody has to explain anything to anyone."

The Karrukai watches you with all four eyes. She clicks something your translator renders as *please* and *don't* at once.`,
    pool: { factions: ['mhirsa'], weight: 2 },
    choices: [
      {
        text: 'Take her aboard.',
        then: {
          text: `The Karrukai crosses into your ship in three long, low bounds and finds the most defensible corner of the cargo bay. She stays there two days. On the third she comes up to the bridge, sits beside the pilot's chair, and clicks quietly until somebody teaches her a card game. The Concordat will want her back. They can want.`,
          effects: { crew: 'karrukai', rep: { mhirsa: 1, concordat: -1 } },
        },
      },
      {
        text: '(Karrukai) Let {sp:karrukai} speak with her.',
        req: { species: 'karrukai' },
        then: {
          text: `{sp:karrukai} and the deserter circle each other in the cargo bay, clicking, for an hour. The Mhirsa captain watches with her arms folded. When they're done the deserter comes aboard without hesitation, and {sp:karrukai} tells you, through the translator: *She was in my old pack. She thought I was dead. She thinks you're all right.* The captain pays you for the trouble, which she didn't have to.`,
          effects: { crew: 'karrukai', rep: { mhirsa: 2, concordat: -1 }, loot: 'low' },
        },
      },
      {
        text: 'Ask why the Council stays silent.',
        then: {
          text: `"Because we're afraid," she says bluntly. "Of the Concordat. Of being alone. Of the day the last First-Born dies and nobody knows who we are without them." She looks at the Karrukai. "Mostly of looking in a mirror." She takes the deserter back to her cutter. "I'll find someone else," she says. "Or do it myself. Thanks for listening."`,
          effects: { codex: 'mhirsa' },
        },
      },
      {
        text: "Refuse. You can't afford the Concordat's attention.",
        then: {
          text: `The captain nods, unsurprised. "Nobody can," she says. "That's the whole trick." She doesn't argue. The deserter is still watching you with all four eyes as the cutter's ramp closes, and you have a feeling you're going to remember those eyes.`,
          effects: { rep: { mhirsa: -1 } },
        },
      },
    ],
  },

  {
    id: 'mhirsa.last_first_born',
    title: 'The Last Speech of a First-Born',
    text: `A Compact flagship holds station with its flags at half-mast. A member of the Council of First-Born has died — one of the first Mhirsa born free, now very old, now very few. Her funeral is broadcast on every Compact band, and every Mhirsa ship in range has come to stand vigil.

Between the eulogies, the arguments leak through. When the last First-Born dies, the Council must become something else. Elected seats? Warrior-merit? And on one narrow band, a recruiter for a new movement talks smoothly about "returning to the caste structures that made us strong — for our own benefit, this time."

Nobody shouts him down. That's what's frightening.`,
    pool: { factions: ['mhirsa'], weight: 1, minSector: 3, once: true },
    choices: [
      {
        text: 'Stand vigil with the Mhirsa ships.',
        then: {
          text: `You hold station for the full nine hours, running lights dimmed. Near the end a Yokebreaker pulls alongside you and holds there too, without a word. When it's over the flagship sends the First-Born's last recorded words to every ship that stayed: *We were made to be short-lived. So build things that aren't.*`,
          effects: { rep: { mhirsa: 2 } },
        },
      },
      {
        text: 'Hail the caste recruiter. Argue with him.',
        then: {
          text: `He's very reasonable. He agrees with everything you say about the House, the pens, never again, and then explains, calmly, why the Mhirsa should breed their own soldiers now: "only the willing, only the best." Half a dozen Mhirsa ships listen to you argue. When you're done, two of them cut their link to his band. It's a start.`,
          effects: { rep: { mhirsa: 1 }, codex: 'mhirsa' },
        },
      },
      {
        text: '(Mhirsa) {sp:mhirsa} is invited to speak in the eulogy.',
        req: { species: 'mhirsa' },
        then: {
          text: `The flagship invites any Mhirsa in range to speak. {sp:mhirsa} says the First-Born's name, then their own grandmother's, then, steadily: "My grandmother was bred. I wasn't. My children won't be. Whoever's selling the other thing on the narrow band — we can hear you." The vigil ships flash their lights, all at once. The narrow band goes quiet.`,
          effects: { rep: { mhirsa: 2 }, loot: 'low' },
        },
      },
      {
        text: 'You read a name at the Wall. Say it again here.',
        req: { flag: 'mhirsa.read_a_name' },
        then: {
          text: `You open a channel during the silence between eulogies and say the name you read at the memorial wall, the child from the Seventh Pen. A long pause. Then someone on the flagship says it back, and someone on a Yokebreaker, and then a dozen ships at once. Afterwards a Council aide sends a short message: *She has been said by a stranger twice now. Thank you.*`,
          effects: { rep: { mhirsa: 2 } },
        },
      },
      {
        text: 'Move on before the vigil ends.',
        then: {
          text: `You slip away before the end. The eulogies follow you to the jump point, then fade. The last thing you hear clearly is the caste recruiter's smooth, patient voice, still talking. Still nobody interrupting him.`,
        },
      },
    ],
  },

  {
    id: 'mhirsa.freehold_market',
    title: 'Freehold Market',
    text: `The Compact's free-trade hub is loud, crowded and brand new, built from Verge-shipped steel and Mhirsa stubbornness. Its banners announce, in eight languages: NO ANDRACHEN CAPITAL. NO ANDRACHEN GOODS. NO ANDRACHEN FRIENDS.

The customs officer at the dock checks your ship against a list that runs to forty thousand entries — front companies, shell trusts, cousin firms, investors of investors. "Nothing personal," she says. "We just know where the money goes. We *were* the money, once."`,
    pool: { factions: ['mhirsa'], weight: 2 },
    choices: [
      {
        text: 'Trade.',
        req: { repMax: { andrachen: 2 } },
        then: {
          text: `The officer stamps your clearance and waves you into a market that sells everything a fighting ship could need, at prices that are fair if not friendly. A Mhirsa smith hammering yoke-iron into hull plate nods as you pass. "Built to outlast us," he says. "Everything here is."`,
          store: true,
        },
      },
      {
        text: "Ask for the Yokebreakers' quartermaster. The Compact knows you.",
        req: { repMin: { mhirsa: 4 }, repMax: { andrachen: 2 } },
        then: {
          text: `The officer's eyebrows go up when your name clears the list as *friend*. She sends you to a back room where a one-eyed Yokebreaker quartermaster sells you nothing at all. Instead she hands you a set of boarding drills. "For breaking yokes," she says. "Don't use them on anything else."`,
          effects: { augment: 'bonebreaker' },
          store: true,
        },
      },
      {
        text: '(Mhirsa) Let {sp:mhirsa} do the haggling.',
        req: { species: 'mhirsa', repMax: { andrachen: 2 } },
        then: {
          text: `{sp:mhirsa} walks into the market and is greeted at once by three people who knew their cousin, one who knew their aunt, and a smith who insists on a discount because {sp:mhirsa} "has the Freehold jaw." You come away with a crate of yoke-iron plating for the hull and a very loud dinner invitation.`,
          effects: { hull: 4, rep: { mhirsa: 1 } },
          store: true,
        },
      },
      {
        text: 'Ask to dock. (Your ship is on their list.)',
        req: { repMin: { andrachen: 3 } },
        then: {
          text: `The list lights up red the moment your ship's name crosses it: too many Andrachen friends, too many Andrachen favours. "No," says the officer, quite pleasantly. "Not here. Not ever, unless that changes." Two dockhands walk you back to your airlock. Nobody touches you. Nobody has to.`,
        },
      },
      {
        text: 'Move on.',
        then: {
          text: `You don't dock. As you pull away the hub's banners ripple in the docking lights, and a Yokebreaker frigate peels off its patrol to watch you go, unhurried, until you're well clear. Nothing personal. Never again.`,
        },
      },
    ],
  },

  // ───────────────────────────── distress ─────────────────────────────
  {
    id: 'mhirsa.batch_nine_c',
    title: 'Lifeboat from Before the War',
    text: `The distress beacon is old. Its protocol is two centuries out of date, and it's broadcasting an Andrachen corporate code that hasn't been valid since the Slave Wars.

It's a lifeboat, launched from a breeder-station in the war's last months and lost ever since. Inside are twelve cryo-pods, still running on a reactor that should have died a century ago. Each holds a Mhirsa child. The labels say BATCH 9-C, a date, and a grade.

They are alive.

Two ships are already inbound, drawn by the ancient code: a Yokebreaker frigate, and a sleek tug with no markings at all, which is its own kind of marking.`,
    pool: { factions: ['mhirsa'], kind: 'distress', weight: 2, minSector: 2, once: true },
    choices: [
      {
        text: 'Hold the lifeboat for the Yokebreakers.',
        then: {
          text: `You park between the lifeboat and the tug, guns out. The tug considers you and leaves. The Yokebreakers dock an hour later. Their captain wipes the frost from the first pod's window and looks at the child inside for a long time. "They'll wake up free," she says. "Two hundred years late. But free." She pays you, and weeps, and doesn't care who sees.`,
          effects: { rep: { mhirsa: 2 }, loot: 'mid' },
        },
      },
      {
        text: '(Medbay) Wake one now, before anyone else arrives.',
        req: { system: 'medbay' },
        then: {
          text: `Your medbay thaws the first pod slowly. The boy inside opens his eyes, sees a ceiling that isn't a pen, and starts screaming. It takes an hour to calm him. When the Yokebreakers arrive he refuses to leave your medbay. Their captain looks at him, then at you. "He chose," she says. "First thing he's ever chosen. Keep him." He picks his own name: Tannick.`,
          effects: { crew: { species: 'mhirsa', name: 'Tannick' }, rep: { mhirsa: 2 } },
        },
      },
      {
        text: "The tug is hailing. Hear what it offers.",
        then: {
          text: `The tug's pilot is courteous and names a sum large enough to retire on. "Company property," he says, "recovered under salvage law, to be returned to its rightful heirs. You'd be surprised how many courts still recognise the claim." Behind him, on the tug's bridge, someone is setting out twelve empty cradles.`,
          choices: [
            {
              text: 'Refuse, and tell him to leave.',
              then: {
                text: `"Pity," the pilot says, and his unmarked tug turns out to have very well-marked guns. "Salvage law is clear," he adds as they charge. "Whoever is left owns the claim." Behind you the twelve pods hum on, unaware of any of it.`,
                fight: { faction: 'andrachen', template: 'scout', strength: 0, flee: true },
                win: {
                  text: `The tug breaks apart, cradles and all. The Yokebreakers arrive to find you standing guard over the lifeboat, and their captain looks at the wreck, then at the pods, then at you. "We'll take it from here," she says, very gently. The Compact's thanks are generous, and permanent.`,
                  effects: { rep: { mhirsa: 2, andrachen: -2 }, loot: 'mid' },
                },
                fled: {
                  text: `The tug runs, empty-handed. The Yokebreakers arrive and take the pods aboard, one by one, as carefully as eggs. Their captain logs the tug's drive signature. "We'll find it," she says. "We find all of them, eventually."`,
                  effects: { rep: { mhirsa: 2, andrachen: -1 } },
                },
              },
            },
            {
              text: 'Take the money.',
              then: {
                text: `You take it. The tug docks with the lifeboat and draws it in very gently, the way you'd handle something valuable. The Yokebreaker frigate arrives eleven minutes later. Its captain reads your logs, then looks at you, and says nothing at all. She doesn't need to. The Compact will.`,
                effects: { scrap: 80, rep: { mhirsa: -2, andrachen: 2 } },
              },
            },
          ],
        },
      },
    ],
  },

  // ───────────────────────────── hostile ─────────────────────────────
  {
    id: 'mhirsa.compact_checkpoint',
    title: 'Compact Checkpoint',
    speaker: { name: 'Sergeant Tesk Vell-Amar', species: 'mhirsa', faction: 'mhirsa' },
    text: `A Compact checkpoint blocks the lane: two Yokebreaker frigates and a customs platform so new its paint still smells. The sergeant who hails you is young, as most Mhirsa officers look — they age fast and burn bright — and very polite, in the way of people trained to be polite before they shoot.

"Non-Mhirsa vessel," she says. "Andrachen inspection. We scan your hull for front-company parts, your crew for Auditor contacts, and your hold for anything carrying a breeder-line code. It's not personal. Nothing's personal, with us. It's just never again."`,
    pool: { factions: ['mhirsa'], weight: 3, hostile: true },
    choices: [
      {
        text: 'Submit to the inspection.',
        req: { notFlag: 'mhirsa.carried_heirloom' },
        random: [
          {
            weight: 3,
            text: `Mhirsa inspectors walk your ship in pairs, fast and thorough and utterly humourless. They find nothing. The sergeant stamps your clearance with something close to disappointment, then, more warmly, sends a list of the Compact's free docks. "Come back," she says. "Most people only come through once."`,
            effects: { rep: { mhirsa: 1 }, reveal: 'stores' },
          },
          {
            weight: 1,
            text: `The inspectors find an Andrachen-made coupling in your reactor housing, from a shell company that changed hands six times before it reached the yard that built your ship. The sergeant confiscates it without a flicker of sympathy. "Not your fault," she says. "Their money's in everything. That's the problem."`,
            effects: { damageSystem: 'random', rep: { mhirsa: 1 } },
          },
        ],
      },
      {
        text: "Submit. (The envoy's sealed case is still in your hold.)",
        req: { flag: 'mhirsa.carried_heirloom' },
        then: {
          text: `The scan hits the sealed case and every alarm on the platform goes off. The sergeant opens it herself. Inside, on a hundred crystal slides, are breeder-line codes. Mhirsa codes. Her face does not move at all. "Where," she says, "did you get this."`,
          choices: [
            {
              text: 'Tell her the truth: an Andrachen envoy paid you.',
              then: {
                text: `She takes the case, your account of the envoy, and a long look at your face. "You didn't know," she says. "Or you knew and you're sorry. I can't tell. I don't have to." She lets you go, which is more than you expected, and fines you every scrap you were paid.`,
                effects: { scrap: -60, rep: { mhirsa: -1, andrachen: -2 }, unflag: 'mhirsa.carried_heirloom' },
              },
            },
            {
              text: 'Run the checkpoint.',
              then: {
                text: `You punch the engines. The sergeant doesn't shout. She simply says, "Never again," into her comm, and both frigates come about. Her voice is perfectly level. That's the part your crew talk about afterwards: not the guns, but how calm she was.`,
                effects: { rep: { mhirsa: -2 }, unflag: 'mhirsa.carried_heirloom' },
                fight: { template: 'gunship', strength: 1 },
                win: {
                  text: `The frigate breaks off, burning. You jump with the case still in your hold and every Compact band in the sector carrying your ship's name. Somewhere, a woman in a dove-grey coat is pleased with you. You find that you would very much rather she wasn't.`,
                  effects: { loot: 'mid' },
                },
              },
            },
          ],
        },
      },
      {
        text: '(Mhirsa) Let {sp:mhirsa} give the free-born greeting.',
        req: { species: 'mhirsa' },
        then: {
          text: `{sp:mhirsa} steps up to the comm and says the words every Mhirsa child learns before their own name: *I was born free, and I will die free, and between those I will not kneel.* The sergeant answers with the second line. Then, without another word, she waves you through and adds your ship to the Compact's list of friends.`,
          effects: { rep: { mhirsa: 2 } },
        },
      },
      {
        text: "(Karrukai) Let {sp:karrukai} answer the sergeant's unspoken question.",
        req: { species: 'karrukai' },
        then: {
          text: `The sergeant's eyes keep going to {sp:karrukai}. At last she asks, stiffly, "Are you conscripted?" {sp:karrukai} clicks a long answer your translator renders as *I chose this ship. Did you choose yours?* The sergeant goes very still. Then she clears you without the scan and doesn't look at anyone. Her squadmates become very interested in their consoles.`,
          effects: { rep: { mhirsa: 1 }, codex: 'karrukai' },
        },
      },
      {
        text: "Refuse. You're not Andrachen, and you won't be searched like one.",
        then: {
          text: `"Everyone says that," the sergeant says. "Including the Andrachen." The frigates swing their guns around. "It isn't personal," she adds, as the platform's weapons wake. "I'd do the same to my own mother if she wouldn't open her hold."`,
          effects: { rep: { mhirsa: -2 } },
          fight: { template: 'fighter', strength: 0, surrender: true },
          win: {
            text: `The frigate breaks off and the platform locks down behind it. You get through, but every Compact band in the sector now carries your transponder code with a short note attached. The note doesn't say *Andrachen*. It doesn't have to. Mhirsa remember fast and hard.`,
            effects: { loot: 'mid' },
          },
          surrender: {
            text: `The sergeant yields, jaw tight. "Go," she says. "We'll be watching you all the way to the border." She means it. You take the fine she pays to make you leave, and the strong impression that she'd do it again tomorrow.`,
            effects: { loot: 'mid' },
          },
        },
      },
    ],
  },

  {
    id: 'mhirsa.yokebreaker_commission',
    title: 'The Yokebreaker Commission',
    speaker: { name: 'Captain Tarvo Ken-Rell', species: 'mhirsa', faction: 'mhirsa' },
    text: `A Yokebreaker frigate hails you on a Compact command band, which non-Mhirsa ships aren't supposed to hear. Its captain is grey-muzzled, scarred and in a hurry.

"You're a deniable hull," he says. "I need one. There's a clinic on the moon below: licensed, tidy, owned by a shipping firm owned by a bank owned by a trust owned by the House. Our analysts say it's keeping a gene-library. Mhirsa lines. The breeding kind." He shows his teeth. "If a Compact ship fires first, it's a diplomatic incident. If you fire first, it's a bad day for a bank. I'll pay."

The clinic's defence platform is already tracking you. It is very well armed, for a clinic.`,
    pool: { factions: ['mhirsa'], weight: 2, minSector: 2, hostile: true },
    choices: [
      {
        text: 'Take the commission. Hit the platform.',
        then: {
          text: `You open fire. The "clinic" answers with weapons no clinic needs, and the Yokebreaker frigate hangs back, as promised, watching. On the moon below, the clinic's windows go on glowing, warm and well-lit, as if it had nothing whatsoever to hide.`,
          fight: { faction: 'andrachen', template: 'station', strength: 0 },
          win: {
            text: `The platform falls silent and the Yokebreakers storm the clinic in minutes. Then the captain calls you down. In the vault: the gene-library, exactly as promised. In the wards: forty staff, most of them local hires who had no idea, and a dozen frightened patients.`,
            choices: [
              {
                text: 'Let the Compact take everyone, staff and all.',
                then: {
                  text: `The Yokebreakers take them all. The captain promises fair trials, and you believe he believes it. As the transports leave, a local nurse, a terrified young Sapien, looks back at your ship through the viewport the whole way up. You'll be seeing her face for a while.`,
                  effects: { rep: { mhirsa: 2, andrachen: -2 }, loot: 'high' },
                },
              },
              {
                text: 'Insist the local staff go free.',
                then: {
                  text: `The captain argues. Then he looks at the nurse, the orderlies, the patients, and something in his grey face gives. "The library," he says. "And the director. The rest can go." His crew mutter. He lets them. "We've had enough of those incidents," he says. "I'd rather have one fewer."`,
                  effects: { rep: { mhirsa: 1, andrachen: -2 }, loot: 'mid' },
                },
              },
            ],
          },
        },
      },
      {
        text: "(Yssari) Have {sp:yssari} listen to the clinic's traffic first.",
        req: { species: 'yssari' },
        then: {
          text: `{sp:yssari} listens to the clinic's comm traffic for an hour. "The director is lying about everything," they report. "The receptionist isn't lying about anything. She thinks it's a fertility clinic. She's very proud of it." You pass that on. The captain grunts and changes the plan from *storm the wards* to *take the vault and the director*. Then you open fire.`,
          fight: { faction: 'andrachen', template: 'station', strength: 0 },
          win: {
            text: `The Yokebreakers take the vault and the director and leave the wards untouched. The captain pays you, adds a bonus, and says gruffly that his squadron's last three raids didn't have anyone like your Yssari along. "Shows," he says.`,
            effects: { rep: { mhirsa: 2, andrachen: -2 }, loot: 'high' },
          },
        },
      },
      {
        text: '(Teleporter) Beam a team straight into the vault.',
        req: { system: 'teleporter' },
        then: {
          text: `Your boarders materialise in the clinic's vault, grab the gene-library and are back aboard before the defence platform finishes powering up. It fires on you anyway, out of spite. Watching from orbit, the Yokebreakers laugh out loud.`,
          fight: { faction: 'andrachen', template: 'station', strength: -1 },
          win: {
            text: `The platform goes dark. Nobody in the wards was touched; most of them never knew what the clinic was for. The captain pays you in full and hands the library to a Compact archivist who holds it like a bomb. "Clean," he says. "I'd forgotten they could be clean."`,
            effects: { rep: { mhirsa: 2, andrachen: -2 }, loot: 'high' },
          },
        },
      },
      {
        text: "Decline. You're nobody's deniable hull.",
        then: {
          text: `"Fair," the captain says. "Most aren't." He doesn't threaten you. He just logs your refusal and sends you on. An hour later, on long-range scan, you see him going in himself. Diplomatic incident or not.`,
          effects: { rep: { mhirsa: -1 } },
        },
      },
    ],
  },

  {
    id: 'mhirsa.the_same_blood',
    title: 'The Same Blood',
    text: `A Yokebreaker gunship has a civilian yacht pinned in a tractor beam. The yacht's transponder reads *private, family*; its passengers, according to its frantic hail, are a tutor and four teenagers on a school trip. The teenagers' surname is Andrachen.

The Yokebreaker captain hails you before you can ask. "Their grandmother is a Senior Auditor. Their trust funds buy breeder-stations. They have never done anything wrong, and they will inherit everything that has." Her guns are charging. "Four times the Compact has done this and not apologised. I won't apologise for the fifth."

The tutor is begging on an open channel. One of the teenagers is filming.`,
    pool: { factions: ['mhirsa'], weight: 2, minSector: 3, hostile: true },
    choices: [
      {
        text: 'Put yourself between them.',
        then: {
          text: `You slide into the tractor beam's path. The captain swears in the old pen-tongue. "Then you'll be the one I apologise to," she says, and opens fire. Behind you, the teenager keeps filming.`,
          effects: { rep: { mhirsa: -2, andrachen: 1 } },
          fight: { template: 'gunship', strength: 1, surrender: true },
          win: {
            text: `The gunship breaks off, smoking. The yacht flees without a word of thanks; one of the teenagers is still filming you as it goes. Later a gilt-edged message arrives from a "private family trust", expressing gratitude, a sum, and a standing invitation. You feel worse about that than about the fight.`,
            effects: { loot: 'mid' },
          },
          surrender: {
            text: `The captain yields, then sits on her bridge with her head in her hands. "Somebody has to make them afraid," she says. "Somebody has to." You take her stores. The yacht is long gone. Nobody, you think, is going to apologise to anybody.`,
            effects: { loot: 'mid' },
          },
        },
      },
      {
        text: '(Mhirsa) Let {sp:mhirsa} talk to her, Mhirsa to Mhirsa.',
        req: { species: 'mhirsa' },
        then: {
          text: `{sp:mhirsa} speaks to the captain in the pen-tongue, low and rough, for a long time. You don't need the translator to follow the shape of it: *We swore never again. Never again means never again, for anyone.* The captain's guns power down one by one. She releases the yacht. Then she asks {sp:mhirsa} not to tell anyone what she almost did. {sp:mhirsa} doesn't promise.`,
          effects: { rep: { mhirsa: 1, andrachen: 1 } },
        },
      },
      {
        text: '(Hacking) Spike the tractor emitter and let the yacht run.',
        req: { system: 'hacking' },
        then: {
          text: `Your hacking spike lands on the gunship's tractor emitter and chokes it. The yacht tears free and bolts for the jump point. The captain watches it go, then turns her guns on you, more out of grief than anything. "Do you know what they'll grow up to be?" she shouts.`,
          effects: { rep: { mhirsa: -1 } },
          fight: { template: 'gunship', strength: 0, surrender: true, flee: true },
          win: {
            text: `The gunship breaks away, burning. The yacht is long gone. A week later the teenager's film is everywhere: a Mhirsa gunship, a tractor beam, and your ship coming in from nowhere. Every faction that sees it decides something different about you.`,
            effects: { loot: 'mid' },
          },
          surrender: {
            text: `The captain yields. "You've got no idea," she says quietly, "what it's like to share a galaxy with them." Maybe you don't. You take her stores and let her go home to explain herself.`,
            effects: { loot: 'mid' },
          },
          fled: {
            text: `The gunship jumps away rather than fight you properly. You suspect its captain is relieved; you suspect she wanted someone to stop her, and now someone has, and she can go home and be furious about it instead.`,
          },
        },
      },
      {
        text: 'Stay out of it.',
        then: {
          text: `You hold position. The captain doesn't fire. She seems to have been waiting for someone to stop her, and when no one does she can't quite do it herself. She tows the yacht to a Compact court, where the four will be "questioned". The teenager's film is on the open band within the hour. Everyone sees it. Everyone sees something different.`,
          effects: { rep: { mhirsa: 1 } },
        },
      },
    ],
  },

  {
    id: 'mhirsa.cargo_that_breathes',
    title: 'Cargo That Breathes',
    text: `Your sensors catch it first: a Black Vein hauler running dark, with forty heat signatures in a hold that should be full of ore. Small heat signatures. Mhirsa-sized. Young.

The nearest Yokebreaker patrol is six hours out. You are six minutes out.

The hauler's captain spots you and hails, all charm. "Just a little labour shipment. Contracts all legal, out past the Verge. Nobody's being hurt. Nobody's being *bred*." He laughs at his own joke. "Fly on, friend, and there's a cut in it for you." His gunports, you notice, are already open.`,
    pool: { factions: ['mhirsa'], weight: 2, hostile: true },
    choices: [
      {
        text: 'Open fire.',
        then: {
          text: `You don't bother answering him. Your gunners are already locking on, and somebody on your bridge is reading out the heat signatures in his hold one by one, in a flat voice, as if counting them would keep them alive.`,
          fight: { faction: 'blackvein', template: 'freighter', strength: 0, surrender: true, flee: true },
          win: {
            text: `The hauler's guns go quiet. Your boarders find them in the hold: forty Mhirsa youths, chained, scared, alive. Six hours later the Yokebreakers arrive. Their captain looks at the children, then at you, and for a long moment can't speak. Then he pays you more than the hauler was worth.`,
            effects: { rep: { mhirsa: 2, blackvein: -2 }, loot: 'mid' },
          },
          surrender: {
            text: `The hauler surrenders, its captain no longer charming. You hand him and his cargo to the Yokebreakers when they arrive. The children are wrapped in blankets and given hot food and stared at by grown Mhirsa soldiers who are, every one of them, trying not to cry.`,
            effects: { rep: { mhirsa: 2, blackvein: -1 }, loot: 'mid' },
          },
          fled: {
            text: `The hauler escapes into the dark with its cargo. The Yokebreakers arrive six hours later to find only you and your sensor logs. Their captain takes the logs without a word. You sense he'll follow that trail personally, and won't be gentle at the end of it.`,
            effects: { rep: { mhirsa: 1 } },
          },
        },
      },
      {
        text: '(Teleporter) Beam a team into the hold first.',
        req: { system: 'teleporter' },
        then: {
          text: `Your boarders land in the hold among the chained children and start cutting. The hauler's captain finds out when the first child appears on your deck. He opens fire, but he's fighting with his cargo bay half empty, and he knows it.`,
          fight: { faction: 'blackvein', template: 'freighter', strength: -1, surrender: true },
          win: {
            text: `The hauler breaks apart with its hold already empty; every child is aboard your ship, wide-eyed, eating everything in the galley. The Yokebreakers arrive to collect them and find your crew teaching them card games. Their captain pays you double and doesn't say why.`,
            effects: { rep: { mhirsa: 2, blackvein: -2 }, loot: 'mid' },
          },
          surrender: {
            text: `The hauler's captain surrenders with his hold half empty and his nerve entirely gone. You hand him to the Yokebreakers when they arrive. The children he was carrying watch him go, and one of them spits, with great precision, at his boots.`,
            effects: { rep: { mhirsa: 2, blackvein: -1 }, loot: 'mid' },
          },
        },
      },
      {
        text: '(Grav anchor) Tether the hauler and wait for the Yokebreakers.',
        req: { system: 'gravanchor' },
        then: {
          text: `You lock your Grav Anchor onto the hauler and it goes nowhere. Its captain tries charm, then threats, then money, then begging, and fires on you for the first hour until his guns overheat. Six hours later the Yokebreakers arrive and the begging stops. They pay for the catch and offer you a drink, which from a Yokebreaker is a medal.`,
          effects: { hull: -3, rep: { mhirsa: 2, blackvein: -2 }, loot: 'mid' },
        },
      },
      {
        text: 'Take the cut.',
        then: {
          text: `The cut arrives in your account before you've finished saying yes. You fly on. Behind you, forty small heat signatures dwindle into the dark. You never tell the Yokebreakers. The Yokebreakers, you learn later, find out anyway. They always do.`,
          effects: { scrap: 40, rep: { mhirsa: -2, blackvein: 1 } },
        },
      },
    ],
  },
];

export default events;
