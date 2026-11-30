import type { EventDef } from '../../types';

// Black Vein Syndicate — random pool. Cheap, quick, no questions. Some of them
// liberate trade; some of them sell people. Which one you meet depends on the
// day, and on who is watching from the edge of the beacon.

const events: EventDef[] = [
  // ───────────────────────────── hostile ─────────────────────────────
  {
    id: 'blackvein.shakedown',
    title: 'Cheaper Than the Verge',
    text: `Three ships drop out of the dust around you in a loose, practised triangle, the lead one painted with a grin that runs the full length of its hull. Its captain, a cheerful Sapien with gold teeth and a Consilium navy jacket worn inside out, hails with a little wave.\n\n"Afternoon! This is a Black Vein lane, which means no Verge toll. Isn't that nice?" He beams. "Instead there's a *Vein* toll. Much cheaper. A fair slice of your scrap, or we take the lot and you walk home." One of his gunners is audibly eating something crunchy. "We're very reasonable. Ask anyone. Ask the people we didn't kill."`,
    pool: { factions: ['blackvein'], weight: 3, hostile: true },
    choices: [
      {
        text: `Pay the Vein toll.`,
        then: {
          text: `You pay. The captain counts it with real pleasure and transmits a receipt — an actual receipt, a parody of a Verge seal with a grinning skull where the Comptroller's mark should be. "Show that to anyone else in this lane and they'll leave you be. Probably. Mostly. Have a lovely day."`,
          effects: { scrap: -30, rep: { blackvein: 1 } },
        },
      },
      {
        text: `(Karrukai) Let {sp:karrukai} stand where their cameras can see.`,
        req: { species: 'karrukai' },
        then: {
          text: `{sp:karrukai} unfolds to full height in front of the comm pickup and does nothing at all except breathe, slowly, through their teeth. The captain's smile wobbles. "You know," he says, "I think we've had a lovely chat, and that's toll enough." The triangle breaks up at a speed that does credit to its engines.`,
        },
      },
      {
        text: `(Missile weapon) Paint the lead ship with a missile lock.`,
        req: { weaponFamily: 'missile' },
        then: {
          text: `You put a lock on the grinning ship and let them hear the tone. The captain's smile doesn't falter, quite. "Missiles," he says. "So expensive. So *final*." He thinks about it for exactly as long as a sensible pirate should. "Tell you what — first transit's free." The triangle melts back into the dust.`,
        },
      },
      {
        text: `Refuse.`,
        then: {
          text: `"Oh, dear," says the captain, sounding genuinely sad. "Nobody ever takes the receipt." The triangle tightens, and the grinning ship's guns come round with a speed that suggests the cheerfulness was always the least dangerous thing about it.`,
          fight: { template: 'fighter', strength: 0, surrender: true, flee: true },
          win: {
            text: `The grinning ship breaks apart; its two wingmen flee without stopping to discuss it. In the wreckage you find a crate of receipts, a hundred parody Verge seals, and the toll they collected from everyone else this week. Some of it still has names on.`,
            effects: { loot: 'mid' },
          },
          surrender: {
            text: `The captain's smile is gone, and so are two of his teeth. "Terms," he offers. "We pay *you* the toll. And we tell everyone in the lane you're not to be touched." He seems to think this is generous. In the Vein, it might be.`,
            effects: { loot: 'mid' },
          },
        },
      },
    ],
  },
  {
    id: 'blackvein.salvage_claim',
    title: 'Finders',
    text: `The beacon sits on the rim of a sealed Gate's debris field: a ring of freighters that were mid-transit when it shut. Ten kilometres of frozen cargo, cold hulls and long silence. Someone has already strung salvage buoys across the best of it, each painted with the same hand-drawn mark: a knife through a coin.\n\n"Claimed," says the voice on the buoys' channel, an Argonite salvager who sounds like scraping tin. "Vein law. We found it, we flagged it, it's ours. Work the edges if you like. Touch a flagged hull and we take it out of yours."\n\nThrough the scope you can see the prize: a Verge bullion courier, split like an egg.`,
    pool: { factions: ['blackvein'], weight: 2, hostile: true },
    choices: [
      {
        text: `Work the edges.`,
        random: [
          {
            weight: 2,
            text: `You pick over the outer wrecks for a few hours: spare parts, fuel cells, a sealed crate of tinned fruit that {crew} hoards immediately and will not discuss. It isn't a fortune. It's honest salvage by Vein law, and nobody shoots at you, which in the Veins counts as a good day.`,
            effects: { loot: 'low' },
          },
          {
            weight: 1,
            text: `The edges have edges of their own: an unexploded munitions pod, waiting in a gutted hold. It goes off as you approach. The Argonite laughs at you over the channel, a horrible grinding sound, until you've sealed the breach and found something worth the trouble.`,
            effects: { hull: -4, loot: 'low' },
          },
        ],
      },
      {
        text: `(Ombrel) Send {sp:ombrel} into the bullion courier.`,
        req: { species: 'ombrel' },
        then: {
          text: `{sp:ombrel} slips out of your airlock and into the courier's frozen hull without going near a single buoy. They come back an hour later with a satchel and a shrug. Not bullion: the courier's ledger-core, which, it turns out, is worth rather more. The Argonite never notices. You suspect they'll notice tomorrow.`,
          effects: { loot: 'mid' },
        },
      },
      {
        text: `(Transpad) Beam a team straight into the courier's vault.`,
        req: { system: 'teleporter' },
        random: [
          {
            weight: 1,
            text: `You beam two crew into the vault and out again before the buoys finish their first alarm chime. The vault held bullion after all. The Argonite's furious scraping follows you all the way to the jump point, but their ship, sensibly, does not.`,
            effects: { loot: 'high', rep: { blackvein: -1 } },
          },
          {
            weight: 1,
            text: `One of the buoys isn't a buoy; it's a mine keyed to transpad energy. Your team comes back singed and empty-handed, and the Argonite's salvage ship comes in hot, scraping out something about Vein law in a tone that suggests a lesson is about to be taught.`,
            effects: { rep: { blackvein: -1 } },
            fight: { template: 'gunship', strength: 0, flee: true },
          },
        ],
      },
      {
        text: `Offer to split the courier.`,
        then: {
          text: `The Argonite considers it with the deep, metallic hum of an Argonite thinking. "Sixty-forty. Our sixty. You do the cutting." It's a long, cold job, but at the end of it you have your forty, the Argonite has stopped scraping at you, and has even, grudgingly, shared a ration bar.`,
          effects: { loot: 'mid', rep: { blackvein: 1 } },
        },
      },
      {
        text: `Challenge the claim and take the courier.`,
        then: {
          text: `You cut the nearest buoy's line. The channel goes quiet, then fills with a sound like a rockfall, which you eventually identify as the Argonite swearing. A blunt salvage ship detaches from behind the courier, its cutting arms swinging round to become something rather worse.`,
          effects: { rep: { blackvein: -1 } },
          fight: { template: 'gunship', strength: 0, flee: true },
          win: {
            text: `The salvager drifts away, leaking. The courier is yours: not much bullion left, as it turns out, but a great deal of everything else. On every crate, the Argonite has scratched the knife-through-coin mark. You scratch it out, which feels petty and good.`,
            effects: { loot: 'high' },
          },
          fled: {
            text: `The Argonite's ship breaks off and runs, scraping out a promise to tell the Chairs. The courier is yours, for whatever that's worth with a lot of very angry salvagers about to hear the story. You cut quickly.`,
            effects: { loot: 'mid' },
          },
        },
      },
    ],
  },
  {
    id: 'blackvein.slaver_hold',
    title: 'The Quiet Hold',
    text: `The Black Vein freighter *Salt in the Wound* is parked at the beacon with its hold sealed and its transponder lying cheerfully about its cargo: *AGRICULTURAL — LIVESTOCK*. The livestock, your sensors say, are mostly Mhirsa. Some are children.\n\nIts captain doesn't bother to deny it. "Contract labour, friend. Certain old families pay well for the old bloodlines." He grins. "The other Chairs don't like it either, before you start. Everyone hates the slavers. Nobody ever does anything. It's the Vein way."\n\nA second, smaller Vein ship is watching from the edge of the beacon. It doesn't hail. Whoever is aboard, they want to see what you do.`,
    pool: { factions: ['blackvein'], weight: 2, hostile: true, minSector: 2, once: true },
    choices: [
      {
        text: `Attack the slaver.`,
        then: {
          text: `You bring your weapons to bear. The slaver's grin doesn't change; he's done this before, and lost nothing. Then the watching ship at the edge of the beacon lights its own weapons — and points them at him too. Somebody, it seems, was only waiting for somebody else to go first.`,
          fight: { name: 'Salt in the Wound', template: 'boarder', strength: 1, surrender: true },
          win: {
            text: `The hold opens. Thirty-one Mhirsa come out blinking, the adults placing themselves between the children and you without a word. One, a half-finished Yokebreaker tattoo on her arm, asks to come with you. The watching ship sends a message at last, unsigned: *Thank you. Officially, I'm outraged.*`,
            effects: { crew: 'mhirsa', rep: { mhirsa: 2 }, flag: 'blackvein.killed_slavers', loot: 'mid', log: 'Opened the hold of the Salt in the Wound.' },
          },
          surrender: {
            text: `The slaver surrenders, still grinning, still certain someone will buy him out. You open his hold and thirty-one Mhirsa walk out; one asks to stay with you. You hand the captain to the watching Vein ship. It does not, you notice, take him anywhere with a future.`,
            effects: { crew: 'mhirsa', rep: { mhirsa: 2 }, flag: 'blackvein.killed_slavers', loot: 'low', log: 'Opened the hold of the Salt in the Wound.' },
          },
        },
      },
      {
        text: `(Mhirsa) {sp:mhirsa} is already at the weapons console.`,
        req: { species: 'mhirsa' },
        then: {
          text: `{sp:mhirsa} doesn't ask. They're at the weapons console before you've finished reading the manifest, hands steady, eyes not. "You can stop me," they say, without looking round. "You'd have to do it now."`,
          choices: [
            {
              text: `Let them.`,
              then: {
                text: `You say nothing. {sp:mhirsa} fires first, and keeps firing. At the edge of the beacon, the watching Vein ship lights its own guns and adds them to yours, as if it had only been waiting for permission.`,
                fight: { name: 'Salt in the Wound', template: 'boarder', strength: 1, surrender: true },
                win: {
                  text: `The hold opens and thirty-one Mhirsa walk out. {sp:mhirsa} goes to meet them alone. You don't hear what's said. One of the freed adults comes back with them and stays. The watching ship sends one unsigned line: *Thank you. Officially, I'm outraged.*`,
                  effects: { crew: 'mhirsa', rep: { mhirsa: 2 }, flag: 'blackvein.killed_slavers', loot: 'mid', log: 'Opened the hold of the Salt in the Wound.' },
                },
                surrender: {
                  text: `The slaver surrenders. {sp:mhirsa} wants to refuse the surrender, and says so, at length. In the end the captain goes to the watching Vein ship, and thirty-one Mhirsa go free, and one of them stays aboard {ship}.`,
                  effects: { crew: 'mhirsa', rep: { mhirsa: 2 }, flag: 'blackvein.killed_slavers', loot: 'low', log: 'Opened the hold of the Salt in the Wound.' },
                },
              },
            },
            {
              text: `Stop them.`,
              then: {
                text: `You put a hand on their shoulder. {sp:mhirsa} goes rigid, then slowly lifts their hands from the console. They don't speak to you for three jumps. On the fourth, they say only: "I'll remember who you were today." The *Salt in the Wound* leaves at its leisure.`,
                effects: { rep: { mhirsa: -2 }, log: 'Stopped a Mhirsa crewmate from firing on a slaver.' },
              },
            },
          ],
        },
      },
      {
        text: `Buy the children's contracts.`,
        req: { scrap: 60 },
        then: {
          text: `The slaver is delighted to sell. He counts the scrap, unseals a section of hold, and pushes out nine Mhirsa children and the one adult who refuses to be separated from them. "Pleasure," he says. "Come back any time. We get new stock every month." You will be thinking about that sentence for a long time.`,
          effects: { scrap: -60, crew: 'mhirsa', rep: { mhirsa: 1 }, log: 'Bought nine children out of a slaver\'s hold. He thanked you.' },
        },
      },
      {
        text: `Report the freighter to the Mhirsa Compact.`,
        then: {
          text: `You send the slaver's transponder code and heading to a Compact relay. The reply is a single word — *Received* — and coordinates where a Yokebreaker squadron will be in nine hours. The *Salt in the Wound* will be gone in two. You did something. You aren't sure it was enough.`,
          effects: { rep: { mhirsa: 1 } },
        },
      },
      {
        text: `Leave. It's not your fight.`,
        then: {
          text: `You leave. The watching Vein ship leaves a moment later, as if disappointed. Nobody ever does anything, the captain said; it's the Vein way. You have just proved him right in front of a witness, and the witness will remember your registry.`,
        },
      },
    ],
  },
  {
    id: 'blackvein.relic_runners',
    title: 'Hot Cargo',
    text: `A Black Vein courier tumbles out of FTL almost on top of you, its hull scored with long, glassy burns that no weapon you know could make. Its captain is screaming before the channel is fully open.\n\n"Take it! You have to take it, please, it's following the *relic*, not us—"\n\nBehind the courier, at the very edge of your sensors, something enormous is unfolding out of nothing: a Quarantine Warden, ancient and silent, rotating slowly toward the beacon like a lighthouse searching for its own light.\n\nThe courier's cargo bay is already open. Inside, something small is humming.`,
    pool: { factions: ['blackvein'], weight: 2, hostile: true, minSector: 4 },
    choices: [
      {
        text: `Take the relic.`,
        then: {
          text: `You take it aboard: a shard the size of your palm that hums against your teeth. The courier jumps away the instant it's off its hands, without a word of thanks. Behind it, the Warden's slow rotation stops. It has turned, very precisely, to face you.`,
          effects: { augment: 'vyrnari_shard', log: 'Took a relic off a Vein courier. A Warden turned to look.' },
          fight: { faction: 'wardens', template: 'cruiser', strength: 0 },
          win: {
            text: `The Warden doesn't die so much as stop, its lights going out one by one until it's only a shape in the dark. Its hull is rich with salvage no living shipwright could make. The shard hums contentedly in your hold. You try not to hear it as smug.`,
            effects: { loot: 'high' },
          },
          fled: {
            text: `You run, and the Warden lets you, which is somehow worse. The shard hums in your hold. It has a long memory. So, you suspect, does the thing that was following it, and it has all the time in the world.`,
          },
        },
      },
      {
        text: `(Veil) Take the relic, then cloak.`,
        req: { system: 'cloaking' },
        random: [
          {
            weight: 1,
            text: `You take the shard aboard and light the Veil before the Warden completes its turn. It stops, hanging there, turning by degrees, sweeping for something it can hear but cannot see. You drift out of range at a crawl with the shard humming in your hold like a held breath.`,
            effects: { augment: 'vyrnari_shard', log: 'Slipped away from a Warden with a relic in the hold.' },
          },
          {
            weight: 1,
            text: `You take the shard aboard and light the Veil, and the Warden turns anyway — straight to you. It doesn't need to see you. It can hear what you are carrying, and it has been listening for that sound for ten thousand years.`,
            effects: { augment: 'vyrnari_shard' },
            fight: { faction: 'wardens', template: 'cruiser', strength: 0 },
            win: {
              text: `The Warden goes dark by degrees, like a city at night. You pick through its hull with the shard humming in your hold and the uneasy sense that you have just won an argument with something much older than the people who started it.`,
              effects: { loot: 'high' },
            },
          },
        ],
      },
      {
        text: `Shoot out the cargo bay and leave the relic in space.`,
        then: {
          text: `You put a shot through the courier's open bay. The relic tumbles out, humming, into the void. The courier's captain stares at you, then jumps. The Warden turns to the relic and does something to it that leaves a hole in your sensor feed for an hour. It doesn't turn to face you. You don't wait for it to change its mind.`,
          effects: { rep: { blackvein: -1 } },
        },
      },
      {
        text: `Refuse, and get clear.`,
        random: [
          {
            weight: 2,
            text: `You refuse and burn for the jump point. The courier's captain curses you with real artistry. Behind you, the Warden completes its turn and fires once: a single white line that ends the courier and its relic in the same instant. Then it folds back into nothing, as if it had never been.`,
          },
          {
            weight: 1,
            text: `You refuse and burn for the jump point, but the Warden does not distinguish between the courier and the ship beside it. Its first lance ends the courier. Its second is already reaching toward you, and there is nowhere near enough distance between you yet.`,
            fight: { faction: 'wardens', template: 'cruiser', strength: 0 },
            win: {
              text: `The Warden stops. Its lights go out. Somewhere in the courier's wreckage the relic is still humming, faintly, a sound like someone trying to remember a song. You leave it there, and take only what the Warden left behind, which is plenty.`,
              effects: { loot: 'high' },
            },
          },
        ],
      },
    ],
  },
  {
    id: 'blackvein.bounty',
    title: 'An Insulting Price',
    text: `A Vein hunter crew, three ships in mismatched paint, drops out around you and broadcasts a notice you'd recognise from any dive bar between here and the core: a bounty. Your ship's profile. Your registry. Your price.\n\nIt's very low. Insultingly low. The hunter captain, a Sarn whose shell is painted with tally marks, seems almost apologetic. "Somebody on the Chairs wants you taught a lesson, not killed. Cheap lessons, these. Pay the bounty yourself and I'll call it collected. Or we do it the expensive way." The symbiont in his shell shifts. "I do like the expensive way."`,
    pool: {
      factions: ['blackvein'],
      weight: 3,
      hostile: true,
      minSector: 3,
      once: true,
      req: { any: [{ flag: 'blackvein.killed_slavers' }, { flag: 'blackvein.stiffed_korrin' }, { repMax: { blackvein: -2 } }] },
    },
    choices: [
      {
        text: `Pay your own bounty.`,
        then: {
          text: `You pay. The Sarn marks it collected with a flourish and transmits a cancellation to every Vein relay in range. "Don't take it personally," he says. "Everybody's on a list. You're just on a cheap one." He sounds genuinely cheerful about it, as though you've both done rather well.`,
          effects: { scrap: -30, rep: { blackvein: 1 } },
        },
      },
      {
        text: `(Sarn) Let {sp:sarn} challenge him, shell to shell.`,
        req: { species: 'sarn' },
        then: {
          text: `{sp:sarn} crosses to the hunter's ship alone, and the two Sarn circle each other in an airlock for nine minutes while both crews watch on comm. It ends with the hunter's symbiont tapping out against the deck. "Bounty's void," he wheezes. "Matter of honour." He pays the duelling purse, which is larger than the bounty.`,
          effects: { loot: 'low', log: 'Won a bounty void in a shell-to-shell duel.' },
        },
      },
      {
        text: `(Breach Spike) Edit the notice on his own relay.`,
        req: { system: 'hacking' },
        then: {
          text: `Your spike finds the bounty notice on the hunter's relay and edits one line: the target. It is now the hunter's own ship, at the same insulting price. Across the Vein, a dozen other crews receive the update at once. The Sarn reads it, goes very quiet, and leaves at a speed that does him credit.`,
          effects: { rep: { blackvein: -1 }, log: 'Put a Vein bounty hunter on his own bounty.' },
        },
      },
      {
        text: `Fight.`,
        then: {
          text: `"The expensive way," says the Sarn happily, and his three ships spread out to bracket you. His symbiont is visibly excited. So, from the sound of it, is his crew: the bounty is cheap, but the reputation for collecting it would not be.`,
          fight: { template: 'gunship', strength: 1, surrender: true },
          win: {
            text: `The hunter crew scatters, minus its captain's ship. In the wreck you find the bounty notice's original, signed with a Chair's private seal you don't recognise. You keep it. Somebody, somewhere, owes you an explanation, and you would like to collect.`,
            effects: { loot: 'mid' },
          },
          surrender: {
            text: `The Sarn offers terms through a cracked faceplate: he'll mark the bounty void as "uncollectable" and pay you his own fee for the trouble. "Never had to do that before," he says, as if trying out a new taste. "Feels strange."`,
            effects: { loot: 'mid' },
          },
        },
      },
    ],
  },

  // ───────────────────────────── peaceful ─────────────────────────────
  {
    id: 'blackvein.korrin_hail',
    title: 'The Kingfisher',
    speaker: { name: 'Korrin Vell', species: 'vellisian', faction: 'blackvein' },
    text: `A long blue-black ship drops out of FTL beside you so close and so precisely that your proximity alarms don't have time to go off. Its name is *Kingfisher*. Everyone in the Vein knows it.\n\nThe woman who hails you is tall and Vellisian, house tattoos half-hidden under a high collar, smiling like someone who has already worked out what you'll say. "Captain. Korrin Vell. I'm Chair of Chairs this quarter — it's a courtesy title; nobody is courteous." She tilts her head. "I have a crate that needs to be on the far side of a Verge picket by tomorrow. You're going that way. I pay very well and I never ask questions. In return, I'd ask that you don't either."`,
    pool: { factions: ['blackvein'], weight: 2, minSector: 2, once: true },
    choices: [
      {
        text: `Take the crate. No questions.`,
        then: {
          text: `A sealed crate, coffin-length, arrives by tender. It's warm to the touch. Korrin's payment arrives at the same moment, generous as promised, with a personal note in an elegant hand: *Delivered is delivered. Do let me know if it gives you any trouble.* You decide not to wonder what kind of trouble a crate can give.`,
          effects: { loot: 'mid', rep: { blackvein: 2, verge: -1 }, flag: 'blackvein.korrin_cargo', log: 'Took a crate from the Kingfisher. No questions.' },
        },
      },
      {
        text: `(Vellisian) Let {sp:vellisian} answer her in the old court style.`,
        req: { species: 'vellisian' },
        then: {
          text: `{sp:vellisian} answers with a formal Vellis courtesy, three clauses long. Korrin's smile changes — becomes, for an instant, something real and tired. "Nobody's said that to me in twenty years." She asks, very lightly, whether {sp:vellisian} ever knew a boy from the Vell cadet-house who couldn't keep a straight face at court. They didn't. "No," she says. "Nobody ever did." She sends a gift anyway, and no crate.`,
          effects: { loot: 'mid', rep: { blackvein: 1 } },
        },
      },
      {
        text: `(Lirathi) Let {sp:lirathi} take the call.`,
        req: { species: 'lirathi' },
        then: {
          text: `{sp:lirathi} steps into frame. Korrin's eyes flick over their tattoos and her smile turns sharp and delighted. "A Lirathi, crewing for a neutral. How *modern*." The two of them trade four sentences of such exquisite, poisonous courtesy that {crew} has to leave the bridge. Korrin laughs. "Keep this one, Captain. They're worth more than my crate." She pays you just for the conversation.`,
          effects: { loot: 'low', rep: { blackvein: 1 } },
        },
      },
      {
        text: `Take the crate — and sell it to the Verge picket.`,
        then: {
          text: `The Verge picket's customs officer is very interested in a sealed crate off the *Kingfisher*, pays very well for it, and asks a great many questions. You don't know any of the answers, which was the one thing Korrin promised. A day later a short message arrives, unsigned: *Disappointing.*`,
          effects: { loot: 'mid', rep: { verge: 2, blackvein: -2 }, flag: 'blackvein.stiffed_korrin', log: 'Sold Korrin Vell\'s crate to the Verge.' },
        },
      },
      {
        text: `Decline.`,
        then: {
          text: `"Everyone says no the first time," Korrin says, entirely unoffended. "It's charming. It's how I know who's worth asking twice." The *Kingfisher* folds itself back into FTL with the same impossible precision, leaving a faint, absurd impression of expensive perfume on your comm channel.`,
        },
      },
    ],
  },
  {
    id: 'blackvein.korrin_crate',
    title: 'It Knocks',
    text: `A few jumps after the *Kingfisher*, the crate in your hold begins to knock.\n\nThree knocks. A pause. Three knocks. Not a machine; machines are more regular. {crew} is standing in front of it with a pry-bar and a very carefully neutral face. "You said no questions," they say. "It's not a question if I just open it."\n\nYour sensors, which you have very deliberately not pointed at the crate until now, show one warm body, curled small. The Verge picket is one beacon ahead.`,
    pool: { factions: ['blackvein', 'verge', 'independent'], weight: 4, once: true, req: { flag: 'blackvein.korrin_cargo' } },
    choices: [
      {
        text: `Open it.`,
        then: {
          text: `Packed in foam is a young Mhirsa, wary, her wrists bearing the faded marks of an Andrachen breeding-tag. She looks at you the way people look at a door they've been told never opens. Taped inside the lid, in Korrin's elegant hand: *Getting her out. Not a gift. Don't ask.*`,
          choices: [
            {
              text: `Close the lid gently, and deliver her as promised.`,
              then: {
                text: `You close the lid and take her through the Verge picket, where nobody checks. On the far side a Drift tug takes the crate aboard without a word. Korrin's message arrives later: *Delivered is delivered. Thank you for not making it complicated.* From her, you suspect, that is practically a love letter.`,
                effects: { rep: { blackvein: 1 }, loot: 'low' },
              },
            },
            {
              text: `Ask her what she wants.`,
              then: {
                text: `She wants, it turns out, not to be in a crate. She also wants to see the sky through a viewport, eat something hot, and never go back. Her name is Tesk. When you deliver the empty crate, Korrin sends a single line: *Fine. She chose. That's what it was for.*`,
                effects: { crew: { species: 'mhirsa', name: 'Tesk' }, rep: { mhirsa: 1 }, log: 'A Mhirsa named Tesk chose to stay.' },
              },
            },
          ],
        },
      },
      {
        text: `(Yssari) Have {sp:yssari} lay a hand on the crate.`,
        req: { species: 'yssari' },
        then: {
          text: `{sp:yssari} rests a palm on the lid and glows a slow, sad violet. "She's young. She isn't afraid of us. She's afraid of whoever opens this if we don't deliver her." They take their hand away. "Take her where she's going, Captain. Fast." You do. Korrin's thanks arrive with a bonus, and no explanation.`,
          effects: { rep: { blackvein: 1 }, loot: 'low' },
        },
      },
      {
        text: `Leave it shut. No questions.`,
        then: {
          text: `You leave the crate shut. The knocking stops after a while, which is worse. You run the Verge picket with your heart in your mouth; nobody checks. On the far side, a Drift tug takes the crate aboard without a word. You'll never know what was in it. That was the deal.`,
          effects: { rep: { blackvein: 1 } },
        },
      },
      {
        text: `Hand the crate over to the Verge picket.`,
        then: {
          text: `The picket's officer opens it and finds a young Mhirsa with a faded Andrachen breeding-tag, who looks at him in absolute terror. He makes a note. The Verge has a protocol for this; it involves an escrow hold and a buyer. Korrin's message arrives within the hour: *I'll remember this.*`,
          effects: { rep: { verge: 1, blackvein: -2, mhirsa: -1 }, flag: 'blackvein.stiffed_korrin' },
        },
      },
    ],
  },
  {
    id: 'blackvein.black_market',
    title: 'The Hollow Rock',
    text: `The Hollow Rock is an asteroid the size of a small moon, mined out a century ago and then mined again by people selling things that were never in it. Its corridors are lit with stolen Verge signage. Its customs desk is a Karrukai asleep on a pile of seized crates.\n\nEverything is for sale: guns with filed serials, fuel with no toll-stamp, crew contracts of uncertain provenance, Vyrnari "relics" that are mostly painted rock. A fence with a Spliced arm of chrome and coral offers you a drink and an ident-spoofer in the same breath. "Both on the house," she lies.`,
    pool: { factions: ['blackvein'], weight: 3 },
    choices: [
      {
        text: `Browse the market.`,
        then: {
          text: `You spend a happy, slightly nervous afternoon among the stalls. Nothing has a price tag; everything has a price. The Karrukai at customs wakes once, sniffs you thoroughly, and goes back to sleep, which you're told is a glowing reference in these parts.`,
          store: { faction: 'blackvein' },
        },
      },
      {
        text: `Buy the ident-spoofer.`,
        req: { scrap: 60, not: { augment: 'false_transponder' } },
        then: {
          text: `The fence installs it herself, coral fingers quick inside your transponder housing. "Now you're a Verge-bonded grain hauler with a spotless record," she says. "Try not to haul anything that isn't grain where anyone can see." The drink, it turns out, was not on the house either.`,
          effects: { scrap: -60, augment: 'false_transponder' },
        },
      },
      {
        text: `(Spliced) Let {sp:spliced} talk shop with the fence.`,
        req: { species: 'spliced' },
        then: {
          text: `{sp:spliced} and the fence compare grafts with the frank delight of two people who have finally found someone who gets it. The fence throws in a crate of parts "for family" and tips you off about a cache the Verge hasn't found yet. Then she opens the back room, where the good stock lives.`,
          effects: { loot: 'low', reveal: 'stores' },
          store: { faction: 'blackvein' },
        },
      },
      {
        text: `Sell what you know about the Verge pickets.`,
        then: {
          text: `The Hollow Rock pays well for fresh Verge picket positions, and you have several. The fence writes them down without comment and pays in clean scrap. Somewhere out there, a toll cutter is about to have a very confusing and expensive week.`,
          effects: { rep: { blackvein: 1, verge: -1 }, loot: 'low' },
        },
      },
    ],
  },
  {
    id: 'blackvein.hollow_navigator',
    title: 'Chassis Debt',
    text: `A Hollow sits on a cargo pallet in the beacon's free dock, entirely still, as if switched off. Their synthetic body is matte grey and very well made, and stencilled across the chest in Black Vein yellow is the word PROPERTY.\n\n"I'm a navigator," they tell you, when you stop. "Long void-routes, no life support needed. The *Nine Lives Owed* paid for this chassis when I left the Lattice. They say I owe them its price. At their rates, I'll have paid it off in about four hundred years." A pause. "I have time. I'd just rather not spend it there."\n\nThe *Nine Lives Owed* is docked three berths down. Its captain is watching.`,
    pool: { factions: ['blackvein'], weight: 2 },
    choices: [
      {
        text: `Buy out their chassis debt.`,
        req: { scrap: 50 },
        then: {
          text: `The captain names a price, then a higher one when he sees you're serious. You pay it. The Hollow stands, scrapes PROPERTY off their chest with a thumbnail, and follows you aboard. "Vesh," they say. "Or I was. I'll pick something else eventually." They plot your next jump before you ask.`,
          effects: { scrap: -50, crew: { species: 'hollow', name: 'Vesh' } },
        },
      },
      {
        text: `(Hollow) Let {sp:hollow} speak with them.`,
        req: { species: 'hollow' },
        then: {
          text: `{sp:hollow} sits on the pallet and the two of them talk in compressed burst-speech, too fast to follow. Then {sp:hollow} walks to the *Nine Lives Owed* and has a short word with its captain about the legal personhood of Hollow and the Mhirsa Compact's opinion of debt bondage. The captain releases the debt for a token sum, and a promise you'll stop talking.`,
          effects: { scrap: -15, crew: { species: 'hollow', name: 'Vesh' } },
        },
      },
      {
        text: `Take them anyway.`,
        then: {
          text: `You walk the Hollow up your ramp. The *Nine Lives Owed*'s captain doesn't argue. He just goes back to his ship, and a minute later its guns are warm and pointed at your engines. "Theft is theft," he says over the channel, "even when it's a person."`,
          effects: { crew: { species: 'hollow', name: 'Vesh' }, rep: { blackvein: -1 } },
          fight: { name: 'Nine Lives Owed', template: 'fighter', strength: 0, surrender: true },
          win: {
            text: `The *Nine Lives Owed* won't be collecting on anyone's chassis again. Vesh watches the wreck from your viewport with no expression at all. "Four hundred years," they say eventually. "Paid in full." Then they go and recalibrate your navigation very thoroughly, as if to have something to do with their hands.`,
            effects: { loot: 'mid' },
          },
          surrender: {
            text: `The captain offers terms: the debt void, his stores for his life. Vesh asks if they may be the one to accept. You let them. "Debt void," Vesh says, very precisely, and it's the first time you've heard them sound as if they have a body.`,
            effects: { loot: 'mid' },
          },
        },
      },
      {
        text: `Leave them.`,
        then: {
          text: `You walk on. Behind you, the Hollow returns to perfect stillness, as if switched off again. They have four hundred years. They are, you suspect, very good at waiting, which is no comfort to anyone, least of all them.`,
        },
      },
    ],
  },
  {
    id: 'blackvein.false_beacon',
    title: 'Wolf, Crying',
    text: `Every captain in the Veins knows this distress call. It's the *Velvet Knife*'s lure: a looped plea from a "medical transport", broadcast by a Vein crew who strip anyone kind enough to answer. You've heard it used as a punchline in three different bars.\n\nBut the loop has changed. Under the familiar recording, someone is talking live, hoarse and fast. "This is the *Velvet Knife*. This isn't the trick. We jumped through a Gate as it sealed and something came through with us. Half my crew have gone *quiet*. Please. I know what you think. Please."\n\nThe ship drifts at the beacon. Its lights are on in a pattern that matches no deck plan you know.`,
    pool: { factions: ['blackvein', 'independent'], kind: 'distress', weight: 2, minSector: 2 },
    choices: [
      {
        text: `Answer the call.`,
        random: [
          {
            weight: 2,
            text: `It's real. The *Velvet Knife*'s captain meets you at the airlock with a cutting torch and red eyes. Behind her, in the galley, four of her crew sit perfectly still around a table, smiling at nothing, breathing too slowly. You take her and the two others who can still speak. The rest won't move. She doesn't look back.`,
            effects: { crew: { species: 'sapien', name: 'Mags Orrin' }, rep: { blackvein: 1 }, log: 'Took three survivors off the Velvet Knife. Left the quiet ones.' },
          },
          {
            weight: 1,
            text: `It's the trick after all — or it was, once. The lure crew are alive, armed, and very glad of a ship that hasn't been through a Gate today. They come through your airlock with everything they've got, as though being aboard somebody else's ship might keep them safe from their own.`,
            fight: { template: 'boarder', strength: 0, surrender: true },
            surrender: {
              text: `The lure crew throw down their weapons in your corridor, sobbing with something that isn't fear of you. They beg you to scuttle their ship rather than tow it. You do. Their captain gives you her stores, and asks you never to say her ship's name in a bar again.`,
              effects: { loot: 'mid' },
            },
          },
        ],
      },
      {
        text: `(Whisperborn) Ask {sp:whisperborn} what's aboard.`,
        req: { species: 'whisperborn' },
        then: {
          text: `{sp:whisperborn} listens with their eyes shut. When they open them they are very calm. "She's telling the truth. The quiet ones aren't dangerous. Not yet. They're listening for something." A pause. "Go in. Don't touch them. Don't let anyone *talk* to them." You bring out three survivors. Nobody talks to the quiet ones. Nobody wants to.`,
          effects: { crew: { species: 'sapien', name: 'Mags Orrin' }, rep: { blackvein: 1 }, log: 'Took three survivors off the Velvet Knife. Left the quiet ones.' },
        },
      },
      {
        text: `Drop supplies at their airlock and keep your distance.`,
        then: {
          text: `You drop a supply pod at the *Velvet Knife*'s airlock and hold well off. The captain thanks you, hoarsely. Then she asks you to put a shot through her reactor once she's taken the pod in, so the quiet ones don't go anywhere. You do. You don't talk about it afterwards.`,
          effects: { rep: { blackvein: 1 }, log: 'Did what the captain of the Velvet Knife asked.' },
        },
      },
      {
        text: `Ignore it. Everyone knows that call.`,
        then: {
          text: `Everyone knows that call. You fly past it like everyone else, and the hoarse live voice under the loop follows you all the way to the jump point, saying *please*, and then *please*, and then nothing at all.`,
        },
      },
    ],
  },
  {
    id: 'blackvein.void_route',
    title: 'The Un-Tolled Road',
    text: `A Black Vein pilot is selling passage at the beacon out of a cramped tug with a hand-painted sign: *VOID ROUTES — NO TOLL — NO QUESTIONS — SOME RISK*.\n\n"Old conduit," she explains, a wiry Sapien with frost-burn on both cheeks. "Half a Gate, really. The Vyrnari started it and never finished. The Verge doesn't tax it because the Verge doesn't know it's there, and the Verge doesn't know it's there because everyone who uses it is a liar." She grins. "I'll pilot you through. Saves fuel, saves tolls, saves being seen. Mostly. Sometimes there's a Warden. Not often."`,
    pool: { factions: ['blackvein'], weight: 2 },
    choices: [
      {
        text: `Pay for the route.`,
        req: { scrap: 20 },
        random: [
          {
            weight: 3,
            text: `The conduit is a narrow, flickering tunnel of not-quite-space, and your hull groans the whole way. You come out the far side with fuller tanks than the lanes would have left you, and a sector chart the pilot sells you for a song. "Never been here," she says. "Officially."`,
            effects: { scrap: -20, fuel: 2, reveal: 'map' },
          },
          {
            weight: 1,
            text: `Halfway through, the conduit flickers and something vast turns over in the dark beside you: a Warden, drifting in its sleep. It doesn't wake. Something in its wake clips your hull on the way past. The pilot doesn't apologise. "Some risk," she says. "Sign said."`,
            effects: { scrap: -20, fuel: 2, hull: -5 },
          },
        ],
      },
      {
        text: `(Hollow) Let {sp:hollow} ride along and map the conduit.`,
        req: { species: 'hollow' },
        then: {
          text: `{sp:hollow} rides in the pilot's tug, perfectly still, recording every flicker of the conduit. By the far side they've mapped it to the metre. The pilot is horrified, then thoughtful, then offers {sp:hollow} a job. They decline, and trade her the improved map in exchange for your fare and a full tank.`,
          effects: { fuel: 2, reveal: 'map' },
        },
      },
      {
        text: `Decline.`,
        then: {
          text: `"Your loss," says the pilot cheerfully, and sells the same passage to a family freighter with Verge debts painted on its hull in red. You watch them vanish into the conduit together: a small ship following a smaller one into a place the maps don't go.`,
        },
      },
    ],
  },
];

export default events;
