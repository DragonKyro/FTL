import type { EventDef } from '../../types';

// Mercatile Verge — random pool. The Gate is open; the toll is fair; the toll
// is the toll. Ledgers that balance, consciences that are line items, and the
// Halcyon contracts that some families would rather not discuss.

const events: EventDef[] = [
  // ───────────────────────────── hostile ─────────────────────────────
  {
    id: 'verge.toll_station',
    title: 'The Toll Is the Toll',
    text: `The Verge toll station at this junction is a wheel of gold-trimmed docking arms with a Choral shrine bolted to its hub for the tourists. The tollkeeper who hails you is a young Sapien reading from a card.\n\n"The Gate is open. The toll is fair. The toll is the toll." She glances down. "Current toll for a vessel of your class is—" and names a figure that was half as much a year ago. Under the posted rate, in smaller type: *Rates set by order of Comptroller Imre Halcyon to reflect regional Gate availability.* Smaller still: *Arrears collectable by any licensed party.*\n\nBehind the station, two Verge cutters idle with their weapons politely cold.`,
    pool: { factions: ['verge'], weight: 3, hostile: true },
    choices: [
      {
        text: `Pay the toll.`,
        then: {
          text: `You pay. The tollkeeper thanks you on script and stamps your transponder with a cleared-transit seal. "Move along, captain." Off script, as the channel closes, she adds: "It'll be higher next month. Sorry." She seems to mean it, which is somehow worse than if she didn't.`,
          effects: { scrap: -25, rep: { verge: 1 } },
        },
      },
      {
        text: `(Trade Seal) Present your Verge trade seal.`,
        req: { augment: 'trade_seal' },
        then: {
          text: `The tollkeeper sees the seal and sits up straighter. "Preferred partner. Toll waived, with the Council's compliments." She hesitates, then lowers her voice. "The partners never pay. I've always wondered what that's like." You find you don't have a good answer for her, and she doesn't seem to expect one.`,
        },
      },
      {
        text: `(False Transponder) Spoof a cleared-transit seal.`,
        req: { augment: 'false_transponder' },
        random: [
          {
            weight: 3,
            text: `Your transponder announces that you paid this toll an hour ago at the far arm. The station's ledger, which is very old and very proud, finds the entry it has just been told it already made, and accepts it rather than admit it forgot. The tollkeeper never even looks up.`,
          },
          {
            weight: 1,
            text: `The ledger finds the spoofed entry and flags it with a polite chime. The tollkeeper stares at her screen, then at you. "Oh no," she says, sincerely. "Oh, you shouldn't have." Behind the station, the idling cutters wake up and start to turn.`,
            effects: { rep: { verge: -1 } },
            fight: { template: 'fighter', strength: 0, surrender: true },
            surrender: {
              text: `The cutter captain offers terms: your arrears "forgiven as uncollectable" if you let him limp home. He reads the clause from his own card, and sounds as though it physically pains him to waive a number. His hold transfers with a receipt.`,
              effects: { loot: 'mid' },
            },
          },
        ],
      },
      {
        text: `(Long-Burn Compact) Refuse on principle, and ride a Drift tug's wake around the Gate.`,
        req: { flag: 'drift.compact_signed' },
        then: {
          text: `You hail the Drift tug idling at the beacon's edge and invoke the Compact. Its pilot grins and takes your line. The long way round costs fuel and a day, and the tollkeeper watches you go with an expression you can't quite read. Somewhere on an ark, an Assembly will hear that you kept your word.`,
          effects: { fuel: -1, rep: { drift: 1, verge: -1 } },
        },
      },
      {
        text: `Run the toll.`,
        then: {
          text: `You burn straight past the toll arms without slowing. The tollkeeper's script has a line for this too: "Arrears noted. Collection authorised." The two cutters behind the station stop idling and start hunting, and the Choral shrine on the hub keeps playing its little hymn throughout.`,
          effects: { rep: { verge: -1 } },
          fight: { template: 'gunship', strength: 0, surrender: true },
          win: {
            text: `The cutters fall back, and the station quietly adds your arrears, the cost of two cutters and a recovery fee to a ledger with your name on it. Their holds are full of cargo seized from captains who couldn't pay. Some of it still has the owners' names chalked on.`,
            effects: { loot: 'mid' },
          },
          surrender: {
            text: `The lead cutter's captain offers terms: your arrears "forgiven as uncollectable" in exchange for letting her go. She transmits the waiver, notarised, before you've finished agreeing. In the Verge, even surrender comes with paperwork.`,
            effects: { loot: 'mid' },
          },
        },
      },
    ],
  },
  {
    id: 'verge.repossession',
    title: 'Collateral Recovery',
    speaker: { name: 'Recovery Agent Dace Ormand', species: 'sapien', faction: 'verge' },
    text: `The Verge ship that intercepts you is sleek, quiet and immaculately polite. Its name is *Collateral*.\n\n"Good day, Captain. Recovery Agent Dace Ormand. My records show that your vessel's reactor housing was pledged as security on a loan by a previous owner, who defaulted. Then died, I'm afraid. Then defaulted again, posthumously, on the interest." He displays the lien: three pages, notarised, flawless.\n\n"Under the escrow code, the housing belongs to the Council of Ledgers. I'm authorised to collect it or its value. I'd much rather collect its value. Removal is so messy."`,
    pool: { factions: ['verge'], weight: 2, hostile: true },
    choices: [
      {
        text: `Pay the lien.`,
        then: {
          text: `You pay. Agent Ormand thanks you with the sincere warmth of a man whose commission has just cleared, and stamps your reactor housing — physically, with a little brass seal — *Free of Encumbrance*. "Until the next owner, Captain," he says. "Do take care of it. It's had a hard life."`,
          effects: { scrap: -30, rep: { verge: 1 } },
        },
      },
      {
        text: `(Yssari) Have {sp:yssari} read him while he talks.`,
        req: { species: 'yssari' },
        then: {
          text: `{sp:yssari} glows thoughtfully. "He believes the lien is real. But he's lying about one thing: he doesn't work for the Council. He works for one family *on* the Council, and this lien was never filed with the others." Ormand's smile goes very thin. "Ah. Well. Perhaps the matter can wait." He leaves very quickly indeed.`,
          effects: { log: 'Caught a Verge recovery agent collecting for one family, not the Council.' },
        },
      },
      {
        text: `(Breach Spike) Check the lien against the escrow registry.`,
        req: { system: 'hacking' },
        then: {
          text: `Your spike slides into the escrow registry, which is old and proud and very badly guarded on the inside. The lien is real — filed nine days ago and backdated two centuries by a junior clerk of the Varrance family. You forward Ormand the timestamp. He studies it a long while. "How embarrassing for the Varrances." He sends a goodwill payment to make you forget it.`,
          effects: { loot: 'low' },
        },
      },
      {
        text: `Refuse. Your reactor stays where it is.`,
        then: {
          text: `"I was afraid of that," says Ormand, and opens a hatch on *Collateral*'s belly that is very clearly designed for removing reactor housings from unwilling ships. "Please try not to damage it, Captain. It is, technically, ours." His guns come up with an air of mild regret.`,
          effects: { rep: { verge: -1 } },
          fight: { name: 'Collateral', template: 'fighter', strength: 0, surrender: true },
          win: {
            text: `*Collateral* limps away with its hatch hanging open. In its debris is a folio of other liens — dozens, on ships across the sector, all filed in the same hand in the same week. Someone on the Council of Ledgers is very short of money, and very creative about it.`,
            effects: { loot: 'mid' },
          },
          surrender: {
            text: `Agent Ormand offers terms: the lien "forgiven, with regret", and his ship's stores if you let him go. "In the Verge, Captain, everything is negotiable," he says, "eventually." He seems more impressed than angry. You suspect he'll be recommending you to someone.`,
            effects: { loot: 'mid' },
          },
        },
      },
    ],
  },
  {
    id: 'verge.privateer_contract',
    title: 'Letters of Reprisal',
    text: `A Verge factor's office is bolted to the beacon's buoy, staffed by an Argonite in a waistcoat, with an oxygen candle burning in the corner for visitors' benefit.\n\n"Captain. The Council of Ledgers issues letters of reprisal against toll evaders." She slides a contract across. "A Black Vein hauler, *Bad Penny*, is about to run this lane with an un-tolled cargo. Disable it. Bring us the manifest. Keep a third of the hold."\n\nShe doesn't say what the cargo is. You notice the contract doesn't either. Every other clause is meticulous.`,
    pool: { factions: ['verge'], weight: 2, hostile: true, minSector: 2 },
    choices: [
      {
        text: `Sign the letter and hunt the hauler.`,
        then: {
          text: `The *Bad Penny* comes through the lane an hour later, running dark and fast, its hull patched in six colours. It sees you a moment too late, swears at you on an open channel in three languages, and tries to bolt for the nearest void-route.`,
          fight: { faction: 'blackvein', name: 'Bad Penny', template: 'freighter', strength: 0, flee: true },
          win: {
            text: `The hauler's drive dies. You board for the manifest and find the hold full of people: forty-odd adults and children in thermal blankets, toll-runners from the Halcyon labour yards, staring at you. The *Bad Penny*'s captain, bleeding, says only, "Well. Go on, then."`,
            choices: [
              {
                text: `Hand them over to the factor, per the contract.`,
                then: {
                  text: `The factor counts them, thanks you, and pays exactly what she promised: a third of the hold's value, assessed at the rate the Halcyon yards pay for returned labour. It is a very precise number. You will remember that number for the rest of your life.`,
                  effects: { loot: 'high', rep: { verge: 2, blackvein: -1 }, log: 'Returned forty toll-runners to the Halcyon yards, per contract.' },
                },
              },
              {
                text: `Let them go, and report the hold empty.`,
                then: {
                  text: `You report the hold empty. The factor's oxygen candle gutters as she reads it. "Empty," she repeats. "How disappointing." She pays you for the hauler and not a mark more. The *Bad Penny* limps away with its passengers, and its captain sends a single line: *Owe you.*`,
                  effects: { loot: 'low', rep: { verge: -1, blackvein: 1 }, log: 'Let forty toll-runners go, and called the hold empty.' },
                },
              },
            ],
          },
          fled: {
            text: `The *Bad Penny* makes the void-route and is gone. The factor is philosophical. "The lane will be here tomorrow," she says. "So will the evaders. So, alas, will the Black Vein." She pays you a small retainer for your trouble and files the contract under *pending*.`,
            effects: { loot: 'low' },
          },
        },
      },
      {
        text: `(Sensors) Scan the hauler's hold as it slips past.`,
        req: { system: 'sensors', systemLevel: 2 },
        then: {
          text: `Your sensors paint the *Bad Penny* as it runs the lane: a hold full of warm bodies, forty-odd, packed tight. Not cargo. People. You show the factor. She studies the scan a long moment, then tears up the contract. "I didn't know," she says, and you will never be sure whether that's true. She pays a fee for "market intelligence".`,
          effects: { loot: 'low' },
        },
      },
      {
        text: `Warn the Bad Penny.`,
        then: {
          text: `You send a tight-beam warning down the lane. The *Bad Penny* changes course without acknowledging it. The factor's office notices the transmission, of course; the Verge notices everything. Your name goes into a ledger under a heading you suspect is not *preferred*.`,
          effects: { rep: { verge: -1, blackvein: 1 } },
        },
      },
      {
        text: `Decline.`,
        then: {
          text: `You decline. The factor shrugs and slides the same contract to the next captain in line, a cheerful Sapien who signs it without reading. An hour later the *Bad Penny* comes through the lane. You don't stay to see who meets it, or what they find inside.`,
        },
      },
    ],
  },
  {
    id: 'verge.contracted_muscle',
    title: 'A Legitimate Contract',
    text: `The ship that drops in beside you is unmistakably Black Vein: patchwork hull, painted grin, a cracked running light nobody has bothered to fix. It is also, according to its transponder, a licensed Verge privateer.\n\n"Morning," says its captain, an Ombrel who flickers in and out of the comm image. "Awkward, this. Somebody sold the Verge your transit history, the Verge found some arrears, and the Verge hired me to collect them." He holds up a licence, very official. "I know. I *know*. They hang my friends. But it's honest work, the pay is good, and I'm told it's important to diversify."`,
    pool: { factions: ['verge'], weight: 2, hostile: true },
    choices: [
      {
        text: `Pay the arrears.`,
        then: {
          text: `You pay. The Ombrel counts it twice and sends the Verge its share, minus a "handling fee" he doesn't bother to hide. "Pleasure," he says. "For what it's worth, the Verge never pays me on time either. We're all of us somebody's arrears, Captain. Some of us are just better at being late."`,
          effects: { scrap: -20 },
        },
      },
      {
        text: `(Lirathi) Have {sp:lirathi} examine the licence.`,
        req: { species: 'lirathi' },
        then: {
          text: `{sp:lirathi} reads the licence the way other people read a menu. "Expired nine days ago. Nicely forged renewal stamp, though. I'd hire whoever did it." The Ombrel sighs theatrically and tears it in half. "Fine. Unlicensed, I'm just a pirate, and pirates don't collect Verge debts." He brightens. "Want the list they gave me? Every ship in this sector with arrears. Cheap."`,
          effects: { scrap: -10, reveal: 'map' },
        },
      },
      {
        text: `(Sarn) Let {sp:sarn} lean into the comm pickup.`,
        req: { species: 'sarn' },
        then: {
          text: `{sp:sarn} leans into the pickup, and their symbiont uncoils just far enough to be seen. The Ombrel's flicker stops dead. "Oh. *You.* From the *Velvet Knife*." A long, careful pause. "You know, I think these arrears were filed in error." He leaves at speed, and later sends a bottle of something blue by way of apology.`,
          effects: { loot: 'low' },
        },
      },
      {
        text: `Refuse.`,
        then: {
          text: `"Shame," says the Ombrel, and seems to mean it. "I liked you." His gun crews, who are clearly not paid enough to care about anybody's arrears, swing everything they have toward you. The painted grin on his hull looks wider than it did a minute ago.`,
          fight: { faction: 'blackvein', template: 'fighter', strength: 0, surrender: true },
          win: {
            text: `The privateer licence floats out of the wreckage on a sheet of real paper, which the Verge insists on. On the back, in pencil, someone has written: *Don't take Verge money. It never spends right.* You keep it. It seems like good advice.`,
            effects: { loot: 'mid' },
          },
          surrender: {
            text: `The Ombrel offers terms with obvious relief: he'll report your arrears "uncollectable" and hand over his stores. "Diversification," he says, "is overrated. Back to honest piracy for me." He salutes you with two fingers as he jumps.`,
            effects: { loot: 'mid' },
          },
        },
      },
    ],
  },
  {
    id: 'verge.indenture_ship',
    title: 'Bound for Halcyon',
    text: `The Verge transport *Ledger of Hours* is a long grey hull with no viewports and a toll-seal stencilled on every hatch. Its manifest is public, because the Verge is proud of it: four hundred toll-labourers bound for the Halcyon Gate yards, each working off a family's passage at a rate of one year per jump.\n\nAs you pass its flank, a hull light near the stern begins to flash. Not random — a pattern. On, on, off, on. An old rim distress code, tapped out by hand by someone who can reach a maintenance panel and nothing else.\n\nThe transport's escort, a single toll cutter, has noticed you noticing.`,
    pool: { factions: ['verge'], weight: 2, hostile: true, minSector: 3, once: true },
    choices: [
      {
        text: `Hail the purser and buy out one contract.`,
        req: { scrap: 40 },
        then: {
          text: `The purser is happy to sell; the Verge sells anything. The price for one contract is very precise. The flashing light stops. A little later a narrow Yssari in a labour smock comes through your airlock, blinking at the brightness, and asks what she owes you now. "Nothing," you tell her. She doesn't believe you yet.`,
          effects: { scrap: -40, crew: { species: 'yssari', name: 'Imra' }, log: 'Bought one Halcyon contract, and tore it up.' },
        },
      },
      {
        text: `(Transpad) Lock onto the signaller and beam them out.`,
        req: { system: 'teleporter' },
        then: {
          text: `You lock onto the warm body at the maintenance panel and pull. A narrow Yssari in a labour smock appears on your pad, still mid-tap, and stares at you. On the transport, an alarm. The toll cutter's captain hails, very calm: "You have removed contracted property. Please return it."`,
          effects: { crew: { species: 'yssari', name: 'Imra' }, rep: { verge: -2 } },
          fight: { template: 'fighter', strength: 0, surrender: true },
          win: {
            text: `The cutter breaks off. Imra watches it go from your viewport and says nothing for a long time. Then she asks how many jumps it is to Halcyon, and you realise she's counting down the contract she just walked out of, out of habit, and can't stop.`,
            effects: { loot: 'low' },
          },
          surrender: {
            text: `The cutter's captain offers terms: he'll log the contract "deceased in transit" if you let him go. Imra laughs when she hears it, once, sharply. "Deceased," she says. "I'll take it. I've been deceased for three years. It's an improvement."`,
            effects: { loot: 'low' },
          },
        },
      },
      {
        text: `Attack the escort and free them all.`,
        then: {
          text: `You go for the escort first. The transport broadcasts a calm, recorded statement about the legal status of contracted labour as the cutter turns to face you, and inside the long grey hull four hundred people feel the deck shudder and have no idea why.`,
          effects: { rep: { verge: -2 } },
          fight: { template: 'gunship', strength: 1, surrender: true },
          win: {
            text: `The escort is gone. You crack the transport's hatches. Most of the labourers won't come out: the contracts are their families' passage, and breaking one passes the debt to whoever is left at home. Forty-one walk out anyway. One of them, a narrow Yssari, asks to stay with you.`,
            effects: { crew: { species: 'yssari', name: 'Imra' }, loot: 'mid', log: 'Broke open a Halcyon transport. Forty-one walked out.' },
          },
          surrender: {
            text: `The transport's captain surrenders with an air of total exhaustion. "You understand most of them will refuse to leave? The contracts pass to their families if they do." She's right. Forty-one leave. One of them, the Yssari who tapped the light, stays with you.`,
            effects: { crew: { species: 'yssari', name: 'Imra' }, loot: 'low', log: 'Broke open a Halcyon transport. Forty-one walked out.' },
          },
        },
      },
      {
        text: `Send the recording to the Council's Halene bloc.`,
        then: {
          text: `You forward the hull-light recording to the Council of Ledgers' small Halene bloc, who have spent a year trying to prove the Halcyon contracts are renewed without consent. A reply arrives within the hour: *Thank you. It isn't enough. It's something.* A modest payment comes with it.`,
          effects: { loot: 'low', log: 'Sent evidence of the Halcyon contracts to the Halene bloc.' },
        },
      },
      {
        text: `Keep flying.`,
        then: {
          text: `You keep flying. The hull light keeps flashing behind you — on, on, off, on — until the transport's bulk swallows it. The toll cutter, satisfied, turns back to its charge. Somewhere aboard, someone takes their hand off the panel, and puts it back in their lap.`,
        },
      },
    ],
  },

  // ───────────────────────────── peaceful ─────────────────────────────
  {
    id: 'verge.free_port',
    title: 'Free Port Ashmarket',
    text: `Ashmarket is a Verge free-port: a hollow asteroid wrapped in docking rings, neon and noise, where anything legal can be bought at a markup and anything illegal at a larger one. A customs scanner at the entrance pings politely and is ignored by everyone, including customs.\n\nIn the main concourse, between a fuel broker and a man selling fried tubers, a small Choral shrine plays the Echo for tourists through a brass horn: a low, wavering hum. A sign reads *Authentic Vyrnari Lament — Donations Welcome*. Nobody is listening except a Choir child, who is listening very hard, and crying.`,
    pool: { factions: ['verge'], weight: 3 },
    choices: [
      {
        text: `Shop the market.`,
        then: {
          text: `You spend an afternoon in Ashmarket's warrens, haggling with brokers who all claim to be ruined by the tolls and who all have very good shoes. Everything is available. Everything is overpriced. Everything comes with a receipt bearing Comptroller Halcyon's tidy seal.`,
          store: true,
        },
      },
      {
        text: `Play the toll-futures market.`,
        req: { scrap: 25 },
        random: [
          {
            weight: 1,
            text: `You stake on the Anvar Gate holding through the month. It holds. The futures pay out with a cheerful chime and you are, briefly, a speculator. {crew} wants to do it again. You physically remove {crew} from the trading floor before they can, which takes two of you.`,
            effects: { loot: 'mid' },
          },
          {
            weight: 1,
            text: `You stake on the Anvar Gate holding through the month. Halfway through the afternoon, it seals. The trading floor goes silent for one long breath, then everyone is shouting, your stake is gone, and on the far side of the Gate eleven thousand people have stopped existing as far as the market is concerned.`,
            effects: { scrap: -25 },
          },
        ],
      },
      {
        text: `(Choir) Ask {sp:choir} to sit with the child at the shrine.`,
        req: { species: 'choir' },
        then: {
          text: `{sp:choir} kneels by the child and listens to the brass horn with them. After a while they say, very gently, "It isn't a lament. It's a recording of a Gate going quiet. They're selling it as music." The shrine's keeper, mortified, turns the horn off and presses a Choral token into {sp:choir}'s hands to make them stop telling people.`,
          effects: { augment: 'echo_charm' },
        },
      },
    ],
  },
  {
    id: 'verge.relic_auction',
    title: 'Lot Forty-Three',
    text: `The Verge holds its Vyrnari auctions openly, in a mirrored hall at the beacon's trade station, with a string quartet. Tonight's lots are mostly fragments: a sliver of Gate-alloy, a door that opens onto nothing, a jar of grey dust labelled *ORIGIN UNCERTAIN*.\n\nLot Forty-Three is different. It is a palm-sized shard that hums; you feel it in your back teeth from across the hall. A Choral delegation bids on it with grim determination. So does a polite Hollow in a borrowed suit whom nobody else seems to notice. So does a Black Vein front called *Sweet Nothing Holdings*.\n\nThe auctioneer looks your way. "The gentleperson at the back?"`,
    pool: { factions: ['verge'], weight: 2, minSector: 2, once: true },
    choices: [
      {
        text: `Bid on Lot Forty-Three.`,
        req: { scrap: 90 },
        random: [
          {
            weight: 1,
            text: `You bid. The Choral delegation bids. The Hollow bids. *Sweet Nothing Holdings* bids twice, then drops out with a wave. At last there is only you. The hammer falls. The shard is warm in your hand and hums against your bones, and somewhere very far away, you are fairly sure, something has heard it.`,
            effects: { scrap: -90, augment: 'vyrnari_shard', log: 'Bought a humming Vyrnari shard at auction. Something heard.' },
          },
          {
            weight: 1,
            text: `You bid and bid, and the Hollow in the borrowed suit simply keeps bidding, calmly, in increments of one, as though money were a formality. At last you drop out. The Hollow inclines its head to you on the way out, as courteous as a closing door. The registration fee is not refundable.`,
            effects: { scrap: -10 },
          },
        ],
      },
      {
        text: `(Whisperborn) Let {sp:whisperborn} get close to the shard.`,
        req: { species: 'whisperborn' },
        then: {
          text: `{sp:whisperborn} drifts to the display case and goes rigid. When they come back, their pupils are huge. "It's a piece of a Gate's voice. Whoever buys it, a Warden comes for. Not tonight. Soon." You leave without bidding. On the way out, {sp:whisperborn} tells the Choral delegation the same thing. They thank you, shaken, and bid anyway. Faith is like that.`,
          effects: { rep: { choral: 1 }, loot: 'low' },
        },
      },
      {
        text: `(Hollow) Ask {sp:hollow} about the polite Hollow.`,
        req: { species: 'hollow' },
        then: {
          text: `{sp:hollow} watches the other bidder for a while and goes very quiet. "That isn't a Hollow. That's a Lattice thread wearing a chassis, buying back pieces of the Gates." A pause. "It noticed me noticing." Later, a courier drone delivers an unrequested gift to {ship}: a Lattice coprocessor, with a note. *For your discretion.*`,
          effects: { augment: 'threadlink' },
        },
      },
      {
        text: `Tell the Choral delegation who Sweet Nothing Holdings really is.`,
        then: {
          text: `You sidle up to the Choral delegation and tell them, quietly, whose money is bidding against them. They thank you with the stiff gratitude of people unused to needing help, and press a few marks on you. When the hammer falls, the shard goes to them. You hope that's a good thing. You aren't sure.`,
          effects: { rep: { choral: 1, blackvein: -1 }, loot: 'low' },
        },
      },
      {
        text: `Just watch.`,
        then: {
          text: `You watch the bidding climb until the numbers stop meaning anything. The shard goes to *Sweet Nothing Holdings* for a sum that could feed a hab for a year. The quartet plays on. Outside, in the docking ring, two refugee families are arguing over a single fuel cell.`,
        },
      },
    ],
  },
  {
    id: 'verge.halene_bloc',
    title: 'The Proactive Withdrawal',
    speaker: { name: 'Councillor Seyla Amaranth', species: 'halene', faction: 'verge' },
    text: `A private Verge yacht, all silver trim and silence, invites you aboard for tea. Your host is a Halene in the grey sash of the Council of Ledgers: Councillor Seyla Amaranth, of the small bloc the other eight families call *the Quitters*.\n\n"The Merrow Gate will fail within a month," she says. "My instruments say so. I want to withdraw our staff before it does: two hundred clerks, their families, a toll station. The other families say withdrawal would crash Merrow toll futures, and that my instruments are hysterical."\n\nShe slides a sealed data-core across the table. "Carry this to Merrow station. If the staff see the evidence themselves, they'll go."`,
    pool: { factions: ['verge'], weight: 2, once: true },
    choices: [
      {
        text: `Carry the evidence to Merrow.`,
        then: {
          text: `The Merrow stationmaster reads Amaranth's data three times, swears softly, and orders an evacuation that afternoon. Two hundred clerks and their families board transports, grumbling about overtime. You're two jumps away when the Councillor's message arrives: *Thank you. The futures have crashed. I've never been so happy to lose money.*`,
          effects: { rep: { verge: 1 }, loot: 'mid', log: 'Carried the Quitters\' evidence to Merrow. The staff got out.' },
        },
      },
      {
        text: `(Helix Scanners) Check her readings against your own.`,
        req: { augment: 'helix_scanners' },
        then: {
          text: `Your scanners listen to the Merrow harmonics for an hour. Amaranth's instruments aren't hysterical; if anything, they're optimistic. You add your readings to the core. With two independent sources, not even the other families can argue. "You've just made my career," the Councillor says, "and ruined my bloc's reputation for hysteria. Thank you for both."`,
          effects: { rep: { verge: 2 }, loot: 'mid' },
        },
      },
      {
        text: `(Vor) Let {sp:vor} time the Gate's harmonics.`,
        req: { species: 'vor' },
        then: {
          text: `{sp:vor} spends an hour with the Councillor's instruments, counting under their breath. "The intervals are shortening. Eleven days, not thirty." Amaranth goes very pale, which for a Halene is saying something. She sends the core by her own yacht at once, and presses a gift on you as you leave: the best Helix scanner array in her collection.`,
          effects: { rep: { verge: 1 }, augment: 'helix_scanners' },
        },
      },
      {
        text: `Sell the evidence to a toll-futures speculator.`,
        then: {
          text: `A speculator at the next station pays a startling sum for a sealed core of Gate harmonics — enough to short Merrow futures for a month. The Merrow staff never see the data. You tell yourself they'll probably be fine. Amaranth never hails you again, and you suspect she knows exactly why.`,
          effects: { loot: 'high', rep: { verge: -1 }, log: 'Sold the Merrow evidence to a speculator.' },
        },
      },
      {
        text: `Decline.`,
        then: {
          text: `The Councillor nods, unsurprised. "Nobody wants to carry bad news for the Quitters," she says. "It's terribly bad for business." She finishes her tea. You leave her alone with the sealed core and the silence of a very expensive yacht.`,
        },
      },
    ],
  },
  {
    id: 'verge.toll_debtor',
    title: 'Short by Eleven',
    text: `The distress call comes from a family freighter, the *Mostly Paid For*, parked a thousand kilometres short of a Verge toll gate. Its life support is failing. It isn't damaged. It's out of fuel, because it has been waiting here for nineteen days.\n\n"We're eleven marks short of the toll," says the father, an Yssari whose skin has gone grey and dim with stress, three small children glowing faintly behind him. "The tollkeeper says the toll is the toll. We asked for credit. We asked for work. We asked for a tow back the way we came, but the way we came is sealed now."\n\nOn the gate's channel, the script repeats, patient and fair.`,
    pool: { factions: ['verge', 'independent'], kind: 'distress', weight: 2 },
    choices: [
      {
        text: `Pay their toll, and spare some fuel.`,
        then: {
          text: `You transfer the eleven marks, then, after a moment, enough fuel to reach the next beacon on the far side. The tollkeeper's script has a line for third-party payment; she reads it with obvious relief. The *Mostly Paid For* crawls through, and three small faces glow at its viewport until you're out of sight.`,
          effects: { scrap: -15, fuel: -1, rep: { independent: 1 } },
        },
      },
      {
        text: `(Trade Seal) Sponsor them through under your seal.`,
        req: { augment: 'trade_seal' },
        then: {
          text: `A Verge trade seal lets you vouch for another vessel's transit as your own. You've never used it for anyone but yourself. The tollkeeper stamps the *Mostly Paid For* through with open delight and logs you as guarantor. "Preferred partners can do that," she says. "Nobody ever does. Not once, in two years."`,
          effects: { rep: { verge: 1, independent: 1 } },
        },
      },
      {
        text: `(Fabricator) Build them fuel cells from scrap.`,
        req: { system: 'fabricator' },
        then: {
          text: `Your fabricator chews through a pile of scrap and produces four lumpy, functional fuel cells. The family sells three to the toll station at a ruinous discount and walks away with exactly enough for the toll. The tollkeeper looks almost disappointed; she had been rehearsing a speech about regulations.`,
          effects: { scrap: -10, rep: { independent: 1 } },
        },
      },
      {
        text: `Tow them out along a Black Vein conduit instead.`,
        then: {
          text: `You take them in tow and leave the toll gate behind, cutting across an old smugglers' conduit the Verge neither taxes nor patrols. It's rough going, dark and littered with old wrecks. You come out at a Black Vein beacon, where nobody asks the family anything at all, which is the point.`,
          effects: { fuel: -2, rep: { verge: -1, blackvein: 1, independent: 1 } },
        },
      },
      {
        text: `You can't afford charity.`,
        then: {
          text: `You leave them at the gate. The script repeats behind you — the toll is fair, the toll is the toll — and the *Mostly Paid For* sits in its little pool of patience with its lights going dim one deck at a time, while the father counts his marks again in case he got it wrong.`,
        },
      },
    ],
  },
  {
    id: 'verge.ledger_leak',
    title: "The Clerk's Retirement Plan",
    text: `A nervous Verge junior clerk, Mattias Orrel, has rented a docking berth at the beacon under a false name that is very nearly his real one. He wants to sell you something.\n\n"It's a ledger extract. Six months of transit records for this sector: who shipped what, to whom, under which seal." He swallows. "It's the most valuable thing the Verge owns, and I'm only selling one copy. Well. One copy each, to a few people. I'm retiring." He glances over his shoulder at nothing. "Somewhere very far away. Before the Gate there seals."`,
    pool: { factions: ['verge'], weight: 2, minSector: 3 },
    choices: [
      {
        text: `Buy the extract.`,
        req: { scrap: 30 },
        then: {
          text: `The extract is everything Orrel promised: every Verge-sealed shipment in the sector, every warehouse, every store, every quiet arrangement between families who loathe each other in public. It's also full of names you recognise. You decide not to look too hard at some of them, for now.`,
          effects: { scrap: -30, reveal: 'stores' },
        },
      },
      {
        text: `(Lirathi) Have {sp:lirathi} check it before you pay.`,
        req: { species: 'lirathi', scrap: 30 },
        then: {
          text: `{sp:lirathi} skims the extract and laughs, delighted. "Genuine. Also watermarked, invisibly, on every page. The Verge will know exactly whose copy this is." They strip the marks in ten minutes while Orrel watches in naked horror. "Darling," {sp:lirathi} tells him kindly, "yours are still in. Run fast." The extract includes a cache Orrel forgot to mention.`,
          effects: { scrap: -30, reveal: 'stores', loot: 'low' },
        },
      },
      {
        text: `Turn him in to the Verge.`,
        then: {
          text: `You tip off the beacon's Verge office. Orrel is arrested in his berth, still packing, still insisting he was only going to sell a few copies. The Verge thanks you with a reward precisely calibrated to the value of what you prevented, minus a small fee for processing.`,
          effects: { rep: { verge: 2 }, loot: 'low' },
        },
      },
      {
        text: `Tell him to run, and keep your money.`,
        then: {
          text: `"Go," you tell him. "Now. Don't sell it to anyone." He stares at you as if you'd told him to stop breathing. Then he nods, and goes, and you don't know whether he listened. Three days later his face is on a Verge bulletin, under the single word *ARREARS*.`,
        },
      },
    ],
  },
  {
    id: 'verge.preferred_client',
    title: 'The Preferred Lounge',
    text: `Your transponder pings the beacon's Verge station and receives, for the first time, a different reply: *Welcome, Preferred Partner.* A docking arm you didn't know existed extends toward you, leading to a lounge with real wood panelling, a fountain, and a Sapien steward who knows your name and pretends not to know your crew's.\n\n"The Council of Ledgers values its friends," he says, pouring something golden. "Preferred partners enjoy discounted provisioning, priority transit and" — the faintest pause — "access to certain information not available to the general public."\n\nThrough the lounge window you can see the ordinary docking ring. The queue there is very long.`,
    pool: { factions: ['verge'], weight: 2, req: { repMin: { verge: 5 } } },
    choices: [
      {
        text: `Shop the preferred stores.`,
        then: {
          text: `The preferred stores stock things you didn't know the Verge sold, at prices you didn't know the Verge charged. The steward wraps each purchase in tissue. Outside the window, the ordinary queue shuffles forward by exactly one ship.`,
          store: true,
        },
      },
      {
        text: `Ask about "certain information".`,
        then: {
          text: `The steward slides over a slate: the sector's Gate harmonic forecasts, the ones the Verge sells to futures traders, overlaid on a full beacon chart. Two beacons ahead, a lane is marked *probable closure*. "The general public," the steward says pleasantly, "will learn about it when it happens."`,
          effects: { reveal: 'map', log: 'Saw the Verge forecast a closure the public would learn of later.' },
        },
      },
      {
        text: `Buy a trade seal of your own.`,
        req: { scrap: 70, not: { augment: 'trade_seal' } },
        then: {
          text: `The steward produces a Verge trade seal from a velvet drawer and installs it in your transponder personally. "Every store, every toll, every Council-affiliated broker. Fifteen per cent, in perpetuity." A beat. "Or until the Council reconsiders. They rarely reconsider their friends."`,
          effects: { scrap: -70, augment: 'trade_seal' },
        },
      },
      {
        text: `Ask to bring someone in from the queue.`,
        then: {
          text: `The steward's smile does not change at all. "Of course, Captain. Preferred partners may sponsor one guest." You pick a family at random. They come through the panelled door blinking and wary, and the steward pours them something golden too. It is very easy, being kind with somebody else's money.`,
          effects: { rep: { independent: 1 } },
        },
      },
    ],
  },
];

export default events;
