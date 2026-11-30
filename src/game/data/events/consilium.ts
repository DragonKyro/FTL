import type { EventDef } from '../../types';

// Consilium of Stars — random pool. Decent, slow, frightened, and quietly
// abandoning its edges. The charter, the Bureau, the triage lists, the queue.

const events: EventDef[] = [
  // ───────────────────────────── hostile ─────────────────────────────
  {
    id: 'consilium.customs_review',
    title: 'Article Nine Inspection',
    speaker: { name: 'Inspector Thessaly Rune', species: 'drevant', faction: 'consilium' },
    text: `A Plenary customs cutter, the *Second Reading*, slides alongside with its gunports politely closed. The inspector who hails you is a Drevant in a pressed grey heat-mask, reading from a slate.\n\n"Under Article Nine of the Transit Charter, this vessel is subject to inspection for undeclared persons, relics and Concordat correspondence. Please lower your shields. The Consilium does not fire first." A pause; a scroll. "It does fire second, and the charter is very flexible about what counts as first."\n\nBehind the cutter, a queue of rim freighters waits its turn, engines idling, their crews visibly counting fuel.`,
    pool: { factions: ['consilium'], weight: 3, hostile: true, maxSector: 6 },
    choices: [
      {
        text: `Lower your shields and submit to inspection.`,
        random: [
          {
            weight: 2,
            text: `The inspection takes four hours and finds nothing but {crew}'s private stash of sweets, which is logged, photographed and returned. The inspector stamps your manifest with real warmth. "Thank you for your patience. Patience is the charter's oldest article." Behind you, a freighter that refused is being towed away by the nose.`,
            effects: { rep: { consilium: 1 } },
          },
          {
            weight: 1,
            text: `They find nothing illegal, but they find enough that is *irregular* — an unlisted spare, a fuel cell with a rim stamp — to levy a processing fee. The inspector apologises for the fee in a tone suggesting the apology is also a form, and that you will be receiving a copy.`,
            effects: { scrap: -15, rep: { consilium: 1 } },
          },
        ],
      },
      {
        text: `(Yssari) Have {sp:yssari} listen to the inspector while you talk.`,
        req: { species: 'yssari' },
        then: {
          text: `{sp:yssari} glows a soft, uneasy amber. "She believes in the article. She doesn't believe in her own list. Someone sent her our transponder before we arrived." The inspector's mask tilts. After a long silence she waves you through and forwards the requisition: a Ninth Bureau tag, no name. "I object to being used," she says. "Formally. In writing." She also sends a crate of confiscated sundries whose owner never came back for them.`,
          effects: { loot: 'low', log: 'An Article Nine inspector objected, in writing, to being used.' },
        },
      },
      {
        text: `(False Transponder) Broadcast a core-registered ident and look bored.`,
        req: { augment: 'false_transponder' },
        random: [
          {
            weight: 3,
            text: `Your transponder announces you as a bonded core-lane courier with nine years of spotless filings. The inspector glances at it, glances at the queue, and visibly decides that nine years of spotless filings are not her problem today. "Proceed, courier. Mind the rim traffic." You proceed, and mind it.`,
          },
          {
            weight: 1,
            text: `The ident is good. The inspector is better. "This courier licence," she says, "was revoked last spring, when its owner was hanged." Her gunports open with a sound like a sigh. "That counts as first."`,
            effects: { rep: { consilium: -1 } },
            fight: { template: 'fighter', strength: 0, surrender: true },
            surrender: {
              text: `The cutter's captain offers terms in the language of the charter: you will be noted, not pursued, and the cutter's spare stores are "released for humanitarian transfer". The inspector signs the release herself, with a pen that very nearly tears the slate.`,
              effects: { loot: 'mid' },
            },
          },
        ],
      },
      {
        text: `Refuse. Your hold is your business.`,
        then: {
          text: `"Noted," says the inspector, and opens her gunports in perfect sequence. "You are now the second party." The waiting freighters scatter like startled birds, and the cutter's captain begins reading the charter's use-of-force clause aloud, at length, over an open channel, while her guns warm.`,
          effects: { rep: { consilium: -1 } },
          fight: { template: 'fighter', strength: 0, surrender: true },
          surrender: {
            text: `The cutter's captain offers terms in the language of the charter: she will log you as "inspected", and her spare stores are released for humanitarian transfer. She makes it sound like a favour. It is one, mostly to herself.`,
            effects: { loot: 'mid' },
          },
        },
      },
    ],
  },
  {
    id: 'consilium.cordon',
    title: 'The Periphery Order',
    text: `A line of Plenary pickets hangs across the lane like a fence across a road, beacons blinking in a slow, reasonable rhythm. A recorded voice repeats on every channel.\n\n"By order of the Plenary Committee for Continuity, vessels originating in Periphery sectors may not proceed coreward pending health review. The Committee regrets the inconvenience. Review times are currently estimated at—" and then a number so large it has to be a clerical error.\n\nA live officer cuts in, young and tired and rim-accented. "Turn around, {ship}. Please. I don't want to shoot anyone today. I've done it twice this week and the forms are awful."`,
    pool: { factions: ['consilium'], weight: 2, hostile: true, minSector: 2 },
    choices: [
      {
        text: `Turn back and find another lane.`,
        then: {
          text: `You burn fuel swinging wide around the cordon. On the long arc you pass the review queue: three hundred ships, some already dark, their crews waiting on a number that will not come down. The young officer sends a short "thank you", and nothing else, and you suspect it cost him something to send it.`,
          effects: { fuel: -1 },
        },
      },
      {
        text: `(Drevant) Have {sp:drevant} read the pickets' heat for a gap.`,
        req: { species: 'drevant' },
        random: [
          {
            weight: 3,
            text: `{sp:drevant} tilts their head, tasting the line's thermal glow. "That one's reactor is cold. They're running on batteries to save fuel. Its guns are a bluff." You thread the gap at full burn. Nobody fires. Somewhere in the cordon, a tired young officer chooses not to see you.`,
          },
          {
            weight: 1,
            text: `The gap is real, but the picket beyond it is not bluffing, and its captain is not tired. Her first shot is a warning, exactly by the book. Her second shot is also by the book, just from a later chapter.`,
            fight: { template: 'scout', strength: -1, flee: true },
          },
        ],
      },
      {
        text: `(Veil) Cloak and drift through the line.`,
        req: { system: 'cloaking' },
        then: {
          text: `The pickets are spaced for rim freighters, not for a ship that isn't there. You drift through the line at a crawl, close enough to read hull numbers and the graffiti someone has scratched beside one of them — *HOME IS THAT WAY* — and uncloak on the core side with the queue still blinking behind you.`,
        },
      },
      {
        text: `Run the cordon.`,
        then: {
          text: `You go to full burn. The officer swears, softly and sincerely, and opens fire. Two pickets peel off the line to chase you, and the recorded voice keeps on apologising for the inconvenience in exactly the same tone, which somehow makes it worse.`,
          effects: { rep: { consilium: -1 } },
          fight: { template: 'gunship', strength: 0 },
          win: {
            text: `The pickets break off and limp back to the line. Among their salvage is a crate of health-review forms, pre-stamped APPROVED, and never used. Someone in the Committee for Continuity once had very optimistic projections.`,
            effects: { loot: 'mid' },
          },
        },
      },
    ],
  },
  {
    id: 'consilium.second_strike',
    title: 'The Second Party',
    text: `Your proximity alarm and your comm light up together. A Plenary frigate, *Fair Hearing*, has a fresh scorch across its bow and a target lock on you.\n\n"Unidentified vessel. You have fired on a Consilium warship under charter protection. Under the doctrine of second response, we are entitled to—"\n\nYou haven't fired on anyone. At the edge of your sensors, a small cold shape is sliding away into the dust: a decoy buoy, the kind that fakes a weapons signature and then plays dead. The frigate hasn't seen it. The frigate is full of people who have been shot at a great deal lately, and who want very badly for this to be simple.`,
    pool: { factions: ['consilium'], weight: 2, hostile: true, minSector: 3 },
    choices: [
      {
        text: `(Sensors) Send them your sensor track of the decoy.`,
        req: { system: 'sensors', systemLevel: 2 },
        then: {
          text: `You send the raw track. A long silence; then an older voice. "Concordat spoofing buoy. Third one this month. They want us shooting neutrals." The lock drops. The captain doesn't apologise, exactly, but she transfers a share of the standing bounty on spoofers, which is the Consilium's way of saying sorry.`,
          effects: { rep: { consilium: 1 }, loot: 'low' },
        },
      },
      {
        text: `(Ion weapon) Ion the decoy before it slips away, and let them watch.`,
        req: { weaponFamily: 'ion' },
        then: {
          text: `Your shot lights the buoy up like a lantern; its false weapon signature dies in a spray of blue static, right in front of the frigate's sensors. Their gunnery officer actually laughs. "Well," says the captain, "that's evidence." They tow the buoy away for study and pay you a finder's fee.`,
          effects: { rep: { consilium: 1 }, loot: 'low' },
        },
      },
      {
        text: `Submit to boarding and let them see your guns are cold.`,
        random: [
          {
            weight: 2,
            text: `Their marines come aboard braced for a fight and find your weapons cold to the touch. The lieutenant looks relieved, then embarrassed, then takes a long statement from everyone, twice. It costs you most of a day and a little dignity. They leave a ration crate as "charter restitution".`,
            effects: { loot: 'low' },
          },
          {
            weight: 1,
            text: `The marines find cold guns and a crew too irritated to be polite about it. {crew} says something about Consilium manners that is not technically a crime but is noted anyway. You are fined for "obstruction of a lawful second response", a charge that seems to have been invented on the spot.`,
            effects: { scrap: -20 },
          },
        ],
      },
      {
        text: `Break lock and run.`,
        then: {
          text: `You hit the engines. To the frigate, that looks exactly like what a guilty ship would do, and its captain has been waiting all week to strike second at somebody. Her first volley is almost a relief to her. You can hear it in her voice as she reads you the doctrine.`,
          effects: { rep: { consilium: -1 } },
          fight: { template: 'cruiser', strength: 1, surrender: true },
          win: {
            text: `The *Fair Hearing* breaks off, venting atmosphere and outrage. In the debris you find the decoy buoy, which drifted back toward the wreck as if curious. Someone, somewhere in the Concordat, will be pleased with today's work. You are less pleased.`,
            effects: { loot: 'mid' },
          },
          surrender: {
            text: `The frigate's captain offers terms through gritted teeth: a cessation of the second response, her spare stores, and the right to file a very long report about you. You accept. You suspect the report will be the part that lasts.`,
            effects: { loot: 'mid' },
          },
        },
      },
    ],
  },
  {
    id: 'consilium.deserters',
    title: 'Amendment',
    text: `A Plenary corvette screams past your bow, running hot, its transponder freshly scraped to read *AMENDMENT — INDEPENDENT*. A heartbeat later a Consilium pursuit cutter drops out of FTL behind it.\n\nThe corvette hails first. Eleven rim-born sailors, a stolen ship, and a destination they say out loud: Concordat space. "Our homes are on the triage list. We asked to be posted to defend them. They posted us to the core. So we're posting ourselves."\n\nThe cutter hails second. "That vessel is Consilium property crewed by deserters. Assist in their detention and you'll be compensated. Obstruct us and you'll be named in the warrant."`,
    pool: { factions: ['consilium'], weight: 2, hostile: true, minSector: 2 },
    choices: [
      {
        text: `Help the cutter detain the deserters.`,
        then: {
          text: `You swing in to cut off the corvette's run. Its pilot is good and desperate; its gunner is neither, and fires anyway. Over the open channel, someone aboard the *Amendment* is shouting the name of a colony, again and again, as though you might know it.`,
          fight: { name: 'Amendment', template: 'scout', strength: -1, flee: true },
          win: {
            text: `The corvette's drive dies and the cutter's marines take the sailors off one by one. The youngest asks you, quite politely, which colony you're from. You don't have to answer. The cutter's captain pays the bounty in consul-marks and doesn't meet your eye.`,
            effects: { rep: { consilium: 1 }, loot: 'mid' },
          },
          fled: {
            text: `The corvette's drive flares and it is gone: eleven sailors and a stolen ship, bound for someone else's war. The cutter's captain thanks you for the attempt in a voice that suggests the attempt has been noted, and will be weighed.`,
          },
        },
      },
      {
        text: `Put yourself between the cutter and the corvette.`,
        then: {
          text: `You place {ship} squarely across the cutter's firing line, shields up and guns warm. The cutter's captain reads your registry into the warrant, letter by letter, so that there can be no misunderstanding later. Then she opens fire. Behind you, the corvette begins to charge its drive.`,
          effects: { rep: { consilium: -1, concordat: 1 } },
          fight: { template: 'fighter', strength: 0, surrender: true },
          win: {
            text: `The cutter breaks off, venting. Far ahead, the corvette flashes its running lights twice — thank you, or goodbye — and jumps for the front. Eleven more guns for the Concordat. Eleven people who only ever wanted to go home.`,
            effects: { loot: 'mid' },
          },
          surrender: {
            text: `The cutter's captain offers terms: she will report the deserters lost in pursuit, and you were never here. She sounds relieved to have been given a reason to stop. Her stores transfer before you've finished agreeing.`,
            effects: { loot: 'mid' },
          },
        },
      },
      {
        text: `(Grav Anchor) Tether the corvette and talk everyone down.`,
        req: { system: 'gravanchor' },
        then: {
          text: `The anchor bites and the corvette shudders to a stop, its drive howling uselessly. Then you talk — to the sailors, to the cutter, to both. It takes an hour. In the end the cutter's captain agrees to log them as "returned under negotiation", which means a hearing and a lighter sentence. The sailors are not happy. They are alive.`,
          effects: { rep: { consilium: 1 }, log: 'Talked eleven deserters into a hearing instead of a grave.' },
        },
      },
      {
        text: `Stay out of it.`,
        then: {
          text: `You hold position and let the two ships settle it between themselves. The corvette jumps. The cutter jumps after it. Neither comes back, and you'll never learn which ending this story had, only that it had one without you.`,
        },
      },
    ],
  },
  {
    id: 'consilium.bureau_cleaner',
    title: 'Records Retention',
    text: `The ship that hails you has no name on its hull, only a registry number from a series that officially doesn't exist. Its captain is a soft-voiced Sapien in a grey civil-service coat.\n\n"Ninth Bureau, Records Retention. You passed the Ollen system on your way here. Ollen's Gate sealed eleven days before its evacuation was scheduled." A gentle smile. "Your sensor logs from that pass are of historical interest. We'd like them. All copies. We'll wipe your cores ourselves — it's quicker, and we're very tidy."\n\nThe Bureau ship's weapons are already warm. They are being very polite about it.`,
    pool: { factions: ['consilium'], weight: 2, hostile: true, minSector: 4, once: true },
    choices: [
      {
        text: `Hand over the logs.`,
        then: {
          text: `Their technicians are quick, courteous and thorough. When they leave, your sensor archive is a clean white field, and Ollen is a gap where a colony used to be. The captain thanks you for your civic spirit and leaves a voucher for a core-lane refit. {crew} doesn't speak to anyone for an hour.`,
          effects: { rep: { consilium: 1 }, loot: 'low' },
        },
      },
      {
        text: `(Hollow) Let {sp:hollow} copy the logs into memory first.`,
        req: { species: 'hollow' },
        then: {
          text: `{sp:hollow} sits very still for ninety seconds while the archive streams into a mind that is, technically, hardware. The Bureau wipes your cores and finds nothing missing. Later, in the galley, {sp:hollow} recites Ollen's last broadcast word for word: a school choir, practising for an evacuation that was cancelled. "Someone should remember it," they say. "I am someone."`,
          effects: { loot: 'low', flag: 'consilium.ollen_record', log: 'Kept the Ollen record, in a mind the Bureau could not wipe.' },
        },
      },
      {
        text: `(Breach Spike) Feed their wipe a forged archive.`,
        req: { system: 'hacking' },
        random: [
          {
            weight: 2,
            text: `Your spike slips into their uplink and hands them a beautiful, boring archive — dust, a minor flare, nothing at Ollen at all. The real logs sit in a partition they never see. The captain thanks you and leaves. You have, you realise, just lied to the people whose entire job is catching liars.`,
            effects: { flag: 'consilium.ollen_record' },
          },
          {
            weight: 1,
            text: `Their counter-intrusion is better than your spike. The captain's smile doesn't change at all. "Ah," she says, with real warmth. "A historian." On your screen the Bureau ship's weapons finish warming, and its gunports open in a neat row, like a ledger.`,
            fight: { template: 'cruiser', strength: 1 },
            win: {
              text: `In the wreckage you find a sealed archive core with Ollen's name on it — and nine other systems' names, each struck through in neat grey ink. You keep it. You are not yet sure who you could possibly give it to.`,
              effects: { flag: 'consilium.ollen_record', loot: 'high' },
            },
          },
        ],
      },
      {
        text: `(Bureau countersign) Give them the countersign your last employer issued.`,
        req: { flag: 'consilium.bureau_asset' },
        then: {
          text: `The captain checks it, blinks, and laughs. "One of ours. Well — one of somebody's." She wipes nothing. She doesn't even ask. "Keep your logs, Captain. Just keep them very quiet. We are, after all, the people who'd find out." She leaves you a bottle of something expensive, which is either a gift or a reminder.`,
          effects: { flag: 'consilium.ollen_record', loot: 'low' },
        },
      },
      {
        text: `Refuse. The logs stay with you.`,
        then: {
          text: `The captain sighs as if you've cost her a weekend. "Records Retention doesn't take *no* for an answer, Captain. It takes it for the record." Her ship turns, unhurried, to bring its full broadside to bear on you, and a gentle chime tells you you are being recorded.`,
          effects: { rep: { consilium: -1 } },
          fight: { template: 'cruiser', strength: 1, surrender: true },
          win: {
            text: `In the wreckage you find a sealed archive core with Ollen's name on it — and nine other systems' names, each struck through in neat grey ink. You keep it. You are not yet sure who you could possibly give it to.`,
            effects: { flag: 'consilium.ollen_record', loot: 'high' },
          },
          surrender: {
            text: `The Bureau captain proposes a trade: her ship's stores for your silence about this meeting. "Neither of us," she says, "was ever here." You keep your logs. She keeps her smile. You both keep a copy of the agreement, which does not exist.`,
            effects: { flag: 'consilium.ollen_record', loot: 'mid' },
          },
        },
      },
    ],
  },
  {
    id: 'consilium.roster_audit',
    title: 'Audit of the Tessaly Roster',
    speaker: { name: 'Auditor Veil-of-Morning', species: 'yssari', faction: 'consilium' },
    text: `A Ninth Bureau corvette falls in beside you with no fuss and no running lights. Its captain is an Yssari, all patient blue luminescence and folded hands.\n\n"Captain. The Tessaly evacuation roster reached its fleet carrying an amendment. A ship went to Hearthmoor instead of Marrowfield. Hearthmoor's evacuation went well. Marrowfield's Gate sealed nine days ago." He lets that sit.\n\n"I'm not here to punish you. I'm here to learn who made the amendment, so we can decide whether to punish her. You can help with that. Or you can be the person we punish instead."`,
    pool: { factions: ['consilium'], weight: 3, hostile: true, minSector: 3, once: true, req: { flag: 'consilium.forged_roster' } },
    choices: [
      {
        text: `Give him Odile Fenn's name.`,
        then: {
          text: `The Yssari glows a gentle, satisfied blue. "Thank you. She'll be tried under the charter. It's a fair process. It's very slow." He pauses at the airlock. "For what it's worth, the Hearthmoor evacuees included her mother. She made it. Marrowfield's mothers didn't. The arithmetic was always going to be cruel to someone."`,
          effects: { rep: { consilium: 1 } },
        },
      },
      {
        text: `(Yssari) Let {sp:yssari} answer him in light.`,
        req: { species: 'yssari' },
        then: {
          text: `{sp:yssari} answers the auditor in a fast, flickering exchange you can't follow. When it ends his glow has dimmed. "Your crewmate says I already know her name," he says, "and that I came to learn whether you'd give it to me." He sounds almost pleased. "You've told me what I needed." He leaves without either name.`,
        },
      },
      {
        text: `Take the blame yourself.`,
        then: {
          text: `You tell him you made the amendment. He knows you're lying — he's Yssari — and he writes it down anyway, slowly, with what might be respect. The fine is enormous and payable immediately. "Charter justice," he says. "It isn't fast, but it is thorough, and occasionally it is even kind."`,
          effects: { scrap: -30, rep: { consilium: -1 } },
        },
      },
      {
        text: `Refuse to answer.`,
        then: {
          text: `"Then you're the amendment," the auditor says, almost kindly, and his corvette's gunports open one by one, like eyes. He keeps his hands folded the whole time. You get the impression he has done this before, and that he has never once enjoyed it.`,
          effects: { rep: { consilium: -1 } },
          fight: { template: 'fighter', strength: 1, surrender: true },
          win: {
            text: `The Bureau corvette breaks apart without ever having had a name. Somewhere, a file on Odile Fenn closes for lack of witnesses, and a file on you opens. Marrowfield stays sealed either way. The dead do not care whose name is on the form.`,
            effects: { loot: 'mid' },
          },
          surrender: {
            text: `The auditor offers to close his inquiry "for lack of evidence" if you let him limp home. He seems to find this outcome acceptable, even restful. "The roster," he says, "was always going to cost somebody. Today it cost me a ship."`,
            effects: { loot: 'mid' },
          },
        },
      },
    ],
  },

  // ───────────────────────────── peaceful ─────────────────────────────
  {
    id: 'consilium.triage_roster',
    title: 'An Amended List',
    speaker: { name: 'Sub-Registrar Odile Fenn', species: 'sapien', faction: 'consilium' },
    text: `A Consilium logistics tender drifts at the beacon, drive cold, while its only officer hails you on an open band. Sub-Registrar Odile Fenn looks as though she hasn't slept since the Gates started failing.\n\n"I need a courier. Not a Consilium one." She holds up a slate. "This is the Admiralty's evacuation roster for the Tessaly cluster. Seven colonies. Four get ships. Three don't. One of the three is Hearthmoor. My mother lives on Hearthmoor."\n\nShe doesn't say she's altered it. She doesn't have to. "The fleet's relay picks up at the next beacon. If it arrives in an independent ship's packet, nobody checks the seal. Please."`,
    pool: { factions: ['consilium'], weight: 2, minSector: 2, maxSector: 6, once: true },
    choices: [
      {
        text: `Carry the amended roster.`,
        random: [
          {
            weight: 2,
            text: `The relay swallows the packet without a hiccup. Two sectors from now, a ship meant for somewhere else will go to Hearthmoor instead. You try not to think about the somewhere else. Fenn sends one line — *She's on the list* — and then sends you everything left in her tender's stores.`,
            effects: { flag: 'consilium.forged_roster', loot: 'mid', log: 'Carried a forged evacuation roster for the Tessaly cluster.' },
          },
          {
            weight: 1,
            text: `The relay accepts the packet. A minute later it flags a checksum error and quarantines the roster for review — with your transponder in the header. The amendment may still go through. Your name certainly will. Fenn sends her stores anyway, and an apology, which is worth less.`,
            effects: { flag: 'consilium.forged_roster', loot: 'low', rep: { consilium: -1 }, log: 'Carried a forged evacuation roster for the Tessaly cluster.' },
          },
        ],
      },
      {
        text: `(Lirathi) Let {sp:lirathi} make the forgery worthy of the name.`,
        req: { species: 'lirathi' },
        then: {
          text: `{sp:lirathi} studies the Admiralty seal for a long minute and sniffs. "Three generations behind the White Cipher's work. Adorable." Twenty minutes later the roster carries a seal so perfect the Admiralty would sooner doubt itself. Fenn covers her mouth with both hands. She gives you her tender's spare fuel, which may also be stolen.`,
          effects: { flag: 'consilium.forged_roster', fuel: 2, loot: 'low', log: 'Carried a forged evacuation roster for the Tessaly cluster.' },
        },
      },
      {
        text: `Refuse. That roster is somebody else's mother too.`,
        then: {
          text: `Fenn nods as if she expected it. "They're all somebody's," she says. "I only have the one." She doesn't argue. When you jump, her tender is still drifting at the beacon, slate in hand, waiting for a courier who says yes. Someone will, eventually. Someone always does.`,
        },
      },
      {
        text: `Report her to the Admiralty.`,
        then: {
          text: `You forward her hail to the nearest Plenary relay. A patrol arrives within the hour. Fenn goes quietly; she seems almost relieved to be out of choices. The Admiralty sends a commendation for your integrity, with a small honorarium attached, which turns out to be exactly the size of a conscience.`,
          effects: { rep: { consilium: 1 }, loot: 'low' },
        },
      },
    ],
  },
  {
    id: 'consilium.halene_question',
    title: 'The Priority Lane',
    text: `The refugee processing hub at this beacon is a ring of docking arms and a queue eleven days long. Consilium clerks work it with exhausted courtesy. You're here for fuel, but you can't miss the second lane: short, quiet, lit in soft silver, and moving.\n\n"Medical priority," says a clerk, when you ask. "Halene are fragile." Every passenger in the silver lane is Halene. Every Halene in the hub is in it.\n\nA Sapien father in the long queue catches your eye. Two kids, one bag. "You've got a crew roster," he says. "Crew go through the transit lane. Put us on it. Please. My youngest learned to walk in this line."`,
    pool: { factions: ['consilium'], weight: 2 },
    choices: [
      {
        text: `List the family on your roster as deck apprentices.`,
        random: [
          {
            weight: 2,
            text: `The clerk looks at your roster, at the two children listed as "deck apprentices", and at you. Then she stamps it. "Welcome aboard, apprentices," she says, and doesn't look up again. The father tries to press his last consul-marks on you. You make him keep them. He'll need them on the other side.`,
            effects: { log: 'Signed two children on as deck apprentices for the length of a corridor.' },
          },
          {
            weight: 1,
            text: `The clerk runs the names. "These apprentices were registered as refugees nine days ago," she says, and sighs, and fines you, and sends the family back to the end of the line. It isn't her fault. It isn't anyone's fault, which is the whole problem with the Consilium in a sentence.`,
            effects: { scrap: -20, rep: { consilium: -1 } },
          },
        ],
      },
      {
        text: `(Halene) Ask {sp:halene} what they make of the silver lane.`,
        req: { species: 'halene' },
        then: {
          text: `{sp:halene} watches the lane a long time. "It isn't medical. Each of us is a reactor bar the core is short of." They walk to the clerk and ask, loudly, to be processed — then, louder, to give their place to the family. Nobody refuses a Halene here. The family goes through. {sp:halene} comes back shaking. "I have never been so valuable," they say. "I hated it."`,
          effects: { rep: { consilium: -1 }, log: 'A Halene crewmate spent their value on a stranger.' },
        },
      },
      {
        text: `File a charter complaint about the lane.`,
        then: {
          text: `A charter ombudsman, an elderly Yssari with a voice like wet gravel, reads your complaint, agrees with every word, and shows you the forty-one identical complaints filed before it. "The charter forbids prizing one species over another. The Committee has suspended the charter for the duration of the emergency." The emergency has no end date. She gives you a fuel coupon. It's all she has.`,
          effects: { fuel: 1, rep: { consilium: 1 } },
        },
      },
      {
        text: `Buy your fuel and go.`,
        then: {
          text: `You buy your fuel. The silver lane keeps moving; the long queue doesn't. When you undock, the father is still standing where he was, holding his youngest's hand, watching the silver lights go by as though they were a parade.`,
          effects: { fuel: 1, scrap: -10 },
        },
      },
    ],
  },
  {
    id: 'consilium.bureau_offer',
    title: "A Department That Doesn't Exist",
    text: `A courier pod docks with you uninvited and unlocks itself. Inside: a cup of excellent tea, still hot, and a slate playing a recording of a pleasant Drevant in a heat-mask.\n\n"Captain. I represent an office that does not exist, on behalf of a Bureau that has no number. There's a Black Vein fence at the next beacon — a Sarn called Tolly Two-Shells — who moves Andrachen money through refugee charities. We'd like a tracker on his ship. We would rather it wasn't one of ours who put it there. Payment is generous. Deniability is mutual."\n\nThe tea, you notice, is exactly how {crew} likes it. That is a message too.`,
    pool: { factions: ['consilium'], weight: 2, maxSector: 6 },
    choices: [
      {
        text: `Take the job.`,
        then: {
          text: `The tracker is the size of a fingernail and weighs nothing at all. The fence's ship, *Quiet Partner*, sits at the next beacon with its cargo doors open and its crew bored. Tolly Two-Shells himself is visible through a viewport, eating noodles. You'll need to get close.`,
          choices: [
            {
              text: `(Ombrel) Send {sp:ombrel} through the hull with it.`,
              req: { species: 'ombrel' },
              then: {
                text: `{sp:ombrel} steps into your bulkhead, out of theirs, and a quarter hour later steps back out of yours with empty hands and a stolen biscuit. The tracker is under the fence's own bunk. The Bureau's payment arrives before you've finished laughing. So, somehow, does a second cup of tea.`,
                effects: { loot: 'mid', rep: { consilium: 1 }, flag: 'consilium.bureau_asset' },
              },
            },
            {
              text: `(Transpad) Beam it onto their hull.`,
              req: { system: 'teleporter' },
              then: {
                text: `The transpad drops the tracker onto the fence's outer plating, flush against a sensor housing where it will pass for a rivet. Nobody aboard notices; nobody aboard is paid enough to notice. The Bureau pays promptly, into an account under a name that isn't yours but answers when you call it.`,
                effects: { loot: 'mid', rep: { consilium: 1 }, flag: 'consilium.bureau_asset' },
              },
            },
            {
              text: `Dock to trade, and plant it by hand.`,
              random: [
                {
                  weight: 1,
                  text: `You dock, haggle over three crates of nothing much, and leave the tracker behind a coolant valve while {crew} distracts the fence with a long story about an aunt. Easy. The Bureau pays on the hour, to the minute, which is somehow the most frightening part.`,
                  effects: { loot: 'mid', flag: 'consilium.bureau_asset' },
                },
                {
                  weight: 1,
                  text: `The fence's Sarn bodyguard watches your hand drift toward the coolant valve, and the symbiont inside his shell uncoils with interest. "Ah," says Tolly Two-Shells, putting down his noodles. "Consilium manners." His crew is already running for their guns.`,
                  fight: { faction: 'blackvein', name: 'Quiet Partner', template: 'fighter', strength: 0, surrender: true },
                  win: {
                    text: `The Bureau pays anyway — less, and with a note: *Messier than we'd have liked. Do keep in touch.* Tolly Two-Shells's charity ledgers are in his safe. You could read them. You decide you'd sooner not know whose names are in there.`,
                    effects: { loot: 'low', flag: 'consilium.bureau_asset' },
                  },
                },
              ],
            },
          ],
        },
      },
      {
        text: `Decline, and drink the tea.`,
        then: {
          text: `You send the pod back empty but for the cup, washed. Two jumps later an unmarked ship passes you at a polite distance and does not hail. You are fairly sure you have been filed somewhere. You are fairly sure the file is thicker than you'd like.`,
        },
      },
      {
        text: `Warn the fence instead.`,
        then: {
          text: `You hail the *Quiet Partner* and tell its captain someone wants to know where he sleeps. Tolly Two-Shells is grateful in the way of people who are used to it — a crate of good parts and a promise to remember. The Bureau, you assume, will also remember.`,
          effects: { rep: { blackvein: 1, consilium: -1 }, loot: 'low' },
        },
      },
    ],
  },
  {
    id: 'consilium.plenary_favour',
    title: 'Friends in the Fleet',
    text: `A Plenary patrol frigate, the *Patient Light*, matches your course and hails with an open channel and an open smile. Its captain, a broad Sapien with a rim accent he has spent years sanding down, has your record on his screen.\n\n"Captain. You've been helpful to the Consilium. That's rare enough these days that I'd like to be helpful back." He hesitates. "Officially, we provide aid to charter-friendly vessels. Unofficially, we've been ordered back to the core lanes at the end of the week, and I'd rather give our stores to someone out here than haul them home."`,
    pool: { factions: ['consilium'], weight: 2, req: { repMin: { consilium: 4 } } },
    choices: [
      {
        text: `Accept their resupply.`,
        then: {
          text: `Their quartermaster is thorough and slightly tearful. Fuel, missiles, a box of drone parts with the seals unbroken. "For the rim," the captain says, "since we won't be." He salutes you, which he is not supposed to do for a civilian, and holds it until the channel closes.`,
          effects: { fuel: 3, missiles: 3, droneParts: 2 },
        },
      },
      {
        text: `Ask to trade with their quartermaster.`,
        then: {
          text: `The quartermaster opens her ledgers and her lockers, and prices everything at what it cost the Consilium rather than what it would cost you anywhere else. "Charter rates," she says. "Last week of them. Take whatever you like before they become a historical curiosity."`,
          store: true,
        },
      },
      {
        text: `Ask what the core is pulling back from.`,
        then: {
          text: `The captain goes quiet. Then he sends you a patrol chart: every beacon in this sector, every hazard, every refugee knot. "The Committee calls it *consolidation*. It means we stop coming out here." He looks off-screen at someone. "Somebody should know where everyone is, after we're gone."`,
          effects: { reveal: 'map', log: 'A Plenary captain gave away his patrol chart before the fleet withdrew.' },
        },
      },
      {
        text: `(Drevant) Have {sp:drevant} trade notes with their engineers.`,
        req: { species: 'drevant' },
        then: {
          text: `Two Drevant engineers, two rival shipyards, one long and joyfully technical argument about emitter phase. When it ends, {sp:drevant} returns carrying a frigate-grade shield harmonizer and wearing an expression you have never seen on them before. It takes you a moment to identify it as smugness.`,
          effects: { augment: 'shield_harmonizer' },
        },
      },
    ],
  },
  {
    id: 'consilium.last_ferry',
    title: "The Last Ferry from Corran's Landing",
    text: `The distress call is on a Consilium civil band, read by a voice that has read it many times. "Evacuation ferry *Assent*, out of Corran's Landing. Four hundred and twelve aboard. Drive failure. The escort fleet departed on schedule."\n\nIt did. You can see the schedule: published, stamped, posted at every dock for a month. Depart 0600. The ferry's drive failed at 0540. There was no line in the timetable for *late*.\n\nThe *Assent* hangs at the beacon with its lights dimmed to save power, a fat civilian hull with faces at every port. Its captain is a retired schoolteacher. She says the children are being very good.`,
    pool: { factions: ['consilium', 'independent'], kind: 'distress', weight: 2, maxSector: 6, once: true },
    choices: [
      {
        text: `Tow them to the next beacon.`,
        random: [
          {
            weight: 3,
            text: `Towing a ferry is slow, ugly work; your drive groans the whole way. At the next beacon a refugee hub takes the *Assent* in, and four hundred and twelve people cheer you over an open channel, a sound you will keep for a long time. The hub files a commendation. The children send drawings.`,
            effects: { fuel: -2, rep: { consilium: 2 }, log: "Towed the last ferry from Corran's Landing to safety." },
          },
          {
            weight: 1,
            text: `Halfway through the tow, a Black Vein raider drops in, smelling an easy prize: a crippled ferry and a ship that can't manoeuvre. You cut the tow line and turn to fight. Through the ferry's ports, four hundred faces watch you do it.`,
            effects: { fuel: -1 },
            fight: { faction: 'blackvein', template: 'fighter', strength: -1, flee: true },
            win: {
              text: `With the raider gone you take up the tow again. At the next beacon the schoolteacher captain makes everyone aboard say thank you in unison. It takes a while to organise. Four hundred and twelve is a lot of people, and some of them are very small.`,
              effects: { fuel: -1, rep: { consilium: 2 }, log: "Towed the last ferry from Corran's Landing to safety." },
            },
            fled: {
              text: `The raider breaks off and runs, which is good enough. You take up the tow again and deliver the *Assent* to the next hub, where four hundred and twelve people cheer you over an open channel and the children send drawings of your ship with far too many guns.`,
              effects: { fuel: -1, rep: { consilium: 2 }, log: "Towed the last ferry from Corran's Landing to safety." },
            },
          },
        ],
      },
      {
        text: `(Argonite) Send {sp:argonite} into the ferry's drive housing.`,
        req: { species: 'argonite' },
        then: {
          text: `{sp:argonite} spends six hours in the ferry's drive housing, eating corroded couplings and hand-forging new ones from scrap. The children watch through the inspection glass and name them "the Iron Eater". The *Assent* limps away under its own power. Its captain sends you the ferry's emergency stores, which she says nobody will miss, because nobody is coming.`,
          effects: { rep: { consilium: 2 }, loot: 'low' },
        },
      },
      {
        text: `Give them fuel and wish them luck.`,
        then: {
          text: `You transfer what you can spare. It won't fix a drive, but it will keep the heaters on another week, and someone else might come. The schoolteacher thanks you in a very steady voice. As you leave, she uses that voice to begin telling the children a story.`,
          effects: { fuel: -1, rep: { consilium: 1 } },
        },
      },
      {
        text: `Leave them.`,
        then: {
          text: `You can't save everyone. The ferry's lights recede on your scope until they are one more cold point among the stars. Nobody says anything. Somebody sets the distress band to mute, and nobody turns it back on, and nobody mentions it again.`,
        },
      },
    ],
  },
  {
    id: 'consilium.committee_of_one',
    title: 'Vigil-Nine',
    speaker: { name: 'Registrar Wenna Doss', species: 'sapien', faction: 'consilium' },
    text: `Relay Station Vigil-Nine is a spindle of antennae and a single lit window. Its Gate sealed three years ago. Its staff were recalled. Its registrar was not, owing to what she cheerfully describes as a filing error.\n\n"Registrar Wenna Doss, Consilium civil service, grade six." Neat uniform; a beard of frost on the window behind her. "I submit a status report every day. Nobody has replied in three years. I assume they're very busy." She brightens. "Are you trading? The commissary is fully stocked. I've been extremely careful."`,
    pool: { factions: ['consilium'], weight: 2 },
    choices: [
      {
        text: `Trade with the commissary.`,
        then: {
          text: `Doss runs the commissary exactly to regulation, issuing receipts in triplicate and stamping each one with tremendous satisfaction. She charges the official price, which hasn't changed in three years, because nobody has told her to change it, and she is not the sort to presume.`,
          store: true,
        },
      },
      {
        text: `Offer to carry her reports to a working relay.`,
        then: {
          text: `She hands you three years of reports on a single slate: one thousand and ninety-five of them, a page each, each ending *Awaiting instruction*. "In case one got lost," she says. You promise to deliver them. She gives you the relay's spare fuel cells, "for courier expenses, authorised by me, as the senior officer present".`,
          effects: { fuel: 2, rep: { consilium: 1 } },
        },
      },
      {
        text: `Offer her passage off the station.`,
        random: [
          {
            weight: 1,
            text: `Doss thinks about it for a very long time. Then she packs one bag, locks the commissary, and leaves a note on the console for whoever comes next: *Gone to find out why nobody answers.* She turns out to be terrifyingly good with inventory.`,
            effects: { crew: { species: 'sapien', name: 'Wenna Doss' }, log: 'Registrar Wenna Doss left Vigil-Nine to find out why nobody answers.' },
          },
          {
            weight: 1,
            text: `"I'm the registrar," she says gently, as if explaining something to a child. "If I go, there's no relay. There's only a station." She thanks you, and means it, and gives you a jar of something she has been fermenting in the hydroponics bay. It is not, strictly, regulation.`,
            effects: { loot: 'low' },
          },
        ],
      },
      {
        text: `(The Ollen record) Tell her what happened at Ollen.`,
        req: { flag: 'consilium.ollen_record' },
        then: {
          text: `You tell her about Ollen: the Gate, the evacuation eleven days too late, the Bureau ship that tidied it away. Doss listens with her hands folded. Then she opens a new report, attaches the Ollen record, and copies it to every relay address she has, including several she shouldn't. "There," she says. "Now it's on file."`,
          effects: { rep: { consilium: -1 }, log: 'The Ollen record is on file at every relay Vigil-Nine can reach.' },
        },
      },
    ],
  },
];

export default events;
