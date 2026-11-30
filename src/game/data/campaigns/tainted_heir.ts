import type { CampaignDef, ChoiceDef, Cond, Outcome } from '../../types';

// The Tainted Heir — ship Half-Crown. Iolen Vellis-Lirath goes home for their
// mother's funeral. Shared canon with The Last Dispatch and The Crucible:
// Korrin Vell (Black Vein), the Consilium's Operation Sixth Lift backdrop,
// and the meta flag `last_dispatch.met_iolen`.
//
// Engine notes: `crewNamed: 'Iolen'` checks that Iolen is alive and aboard;
// Juno and Penumbra leave via `loseCrewNamed` and are checked with
// `crewNamed` ('Juno Varga', 'Penumbra').

const IOLEN = { name: 'Iolen Vellis-Lirath', species: 'lirathi', faction: 'independent' } as const;
const IONE = { name: 'Spymistress Ione Lirath', species: 'lirathi', faction: 'lirath' } as const;
const CORVANE = { name: 'Lord-Regent Corvane Vellis', species: 'vellisian', faction: 'vellis' } as const;
const TILLY = { name: 'Ottilie Strand-Vellis', species: 'vellisian', faction: 'vellis' } as const;

/** Earned reconciliation: proof, politics, or a voyage of trust. */
const RECONCILE_EARNED: Cond = {
  any: [
    { flag: 'tainted_heir.letters' },
    { flag: 'tainted_heir.last_letter' },
    { flag: 'tainted_heir.mothers_veil' },
    { flag: 'tainted_heir.stopped_the_duel' },
    { flag: 'tainted_heir.poisoner_found' },
    { flag: 'tainted_heir.read_letters' },
    { counter: { 'tainted_heir.trust': 6 } },
  ],
};

// Ser Aldric's yield after the duel at the Kaine Shoals.
const cousinYield: Outcome = {
  text: `Kaine's Answer comes apart in the shallows of the Shoals: red lacquer, gold filigree and forty years of painted kills, spinning away in pieces. Aldric's escape pod tumbles clear and hangs there in front of both courts, its transponder blinking the old duelling signal. *Yield. Yield. Yield.*`,
  effects: { loot: 'mid' },
  choices: [
    {
      text: 'Spare him. Let both courts watch you do it.',
      then: {
        text: `Iolen opens the channel so that every court on Vassirin can hear. "Ser Aldric," they say, "I give you your life. I would rather my father's killer had to live with it." The pod drifts home on its own thrusters. By evening, the reform faction on the Vellis shore is printing the line on pamphlets.`,
        effects: { flag: 'tainted_heir.spared_aldric', rep: { vellis: 1 }, counter: { 'tainted_heir.trust': 1 } },
      },
    },
    {
      text: 'Finish it. Thirty-one years is long enough.',
      then: {
        text: `Iolen doesn't stop you. They don't help, either. The pod flares and goes out on open channel in front of both courts. Afterwards Iolen sits in the gun room with their father's name in their mouth, saying it over and over, as if trying to remember how it is pronounced.`,
        effects: { flag: 'tainted_heir.killed_aldric', rep: { vellis: -2 } },
      },
    },
  ],
};

const cousinSurrender: Outcome = {
  text: `Aldric strikes his colours before both courts, the first time in forty years, the heralds say breathlessly. He hails Iolen directly. "I was ordered. I was young. I am not sorry, but I am tired." Iolen cuts the channel without answering and lets him limp home.`,
  effects: { flag: 'tainted_heir.spared_aldric', loot: 'mid' },
};

// The funeral's orbital fights, shared between the living and the dead heir.
const lirathWin: Outcome = {
  text: `Unshared falls burning into Vassirin's upper air, and the red fleet pulls back to the Vellis shore to regroup around Scarlet Claim. Lirath ships form up around Half-Crown like an honour guard, or a cage. On the channel, Ione says only: "Well done." Nobody aboard answers her.`,
  effects: { loot: 'high' },
};
const vellisWin: Outcome = {
  text: `Indigo Silence comes apart in a spray of white and indigo light, and the Lirath fleet melts back into its own cipher. Vellis ships close around Half-Crown, cheering on every channel. Corvane's voice, rough with feeling: "Welcome home." It is the warmest anybody has sounded all voyage. It does not help.`,
  effects: { loot: 'high' },
};
const reconcileWin: Outcome = {
  text: `Red Petition burns, and Corvane's loyalists fall back on Scarlet Claim. Down in the Hall, red and white are standing in the same aisle — uncertain, appalled, together. Ione's ships take station beside the Vellis reformers' ships. It is not peace. It is two families in one room, which on Vassirin is a kind of miracle.`,
  effects: { loot: 'high' },
};
const renounceWin: Outcome = {
  text: `You break clear of Vassirin's orbit with debris behind you and nothing ahead but dark. Both shores are broadcasting the same word, *refused*, in two different tones of outrage. Somewhere in the noise, someone on the Vellis shore is laughing. You suspect it is a cousin. You suspect it is several.`,
  effects: { loot: 'mid' },
};

const morningScouring = (side: 'lirath' | 'vellis'): ChoiceDef[] => {
  const flag = side === 'lirath' ? 'tainted_heir.side_lirath' : 'tainted_heir.side_vellis';
  const house = side === 'lirath' ? 'Ione' : 'Corvane';
  const ink = side === 'lirath' ? 'red' : 'white';
  const up = side === 'lirath' ? { lirath: 2 } : { vellis: 2 };
  const down = side === 'lirath' ? { lirath: -2 } : { vellis: -2 };
  const what =
    side === 'lirath'
      ? `Lirath scourers are very good. It takes four hours to lift the crimson-and-gold from Iolen's skin, and Iolen comes back aboard with one side wrapped in white bandages, looking at no one.`
      : `Corvane's surgeons are very good. They burn the white-and-indigo away and cut the Vor graft out of Iolen's marrow, and Iolen comes back aboard grey with pain and wrapped in red bandages.`;
  return [
    {
      text: `Let ${house}'s people take the ${ink} ink, as promised. Juno is watching you.`,
      blue: false,
      req: { flag, crewNamed: 'Juno Varga' },
      then: {
        text: `${what} Juno Varga takes one look, packs a bag, and stops at the airlock. "I signed on to get them home," they say. "Not to watch them get cut in half." They take the next shuttle to the rim.`,
        effects: { loseCrewNamed: 'Juno Varga', rep: up, counter: { 'tainted_heir.trust': -1 } },
      },
    },
    {
      text: `Let ${house}'s people take the ${ink} ink, as promised.`,
      req: { flag, not: { crewNamed: 'Juno Varga' } },
      then: {
        text: `${what} Iolen says it doesn't hurt. Iolen is lying, and doesn't care who knows. Half-Crown is very quiet that evening, the way a house is quiet after someone has moved out.`,
        effects: { rep: up, counter: { 'tainted_heir.trust': -1 } },
      },
    },
    {
      text: `Refuse. Iolen keeps both colours, whatever ${house} was promised.`,
      req: { flag },
      then: {
        text: `${house} takes the refusal badly and in private, which on Vassirin is a courtesy. "Both colours and one crown," comes the message. "You'll learn. Survive the day first." Iolen reads it aloud, rolls down both sleeves, and goes to check the guns.`,
        effects: { rep: down, counter: { 'tainted_heir.trust': 1 } },
      },
    },
  ];
};

const campaign: CampaignDef = {
  id: 'tainted_heir',
  ship: 'half_crown',
  title: 'The Tainted Heir',
  tagline: 'Get them home alive. Then decide what home should mean.',
  faction: 'independent',
  difficulty: 3,
  themes: 'Family, inheritance and the politics of blood: the Twin Houses of Vassirin and the child both of them claim and reject.',
  intro: [
    `The notice arrived on a black-bordered Vassirin cipher with both houses' seals pressed into the same wax: red and gold on the left, white and indigo on the right. Nobody alive had seen the two seals share a page.

*Lady Amaris Vellis, daughter of the Older Line, has died at the Glass House in the thirtieth year of her seclusion. She will be mourned in the Hall of Two Doors in nine days. Compact blood is mourned by both houses, standing in one room.*

It is the only day in a generation that Vellis and Lirath will breathe the same air. It is also, very obviously, a trap.`,
    `"She was my mother," says Iolen Vellis-Lirath, who has read the notice eleven times and is now holding it upside down. "Thirty years in a house made of windows, and the first thing anyone's written about her in a decade is a guest list."

Iolen is in their forties: tall, handsome in a lived-in way, tattooed crimson-and-gold down one side and white-and-indigo down the other, so that whichever way they turn, somebody's family is looking at you. They are the most brilliant tactician you have ever flown with. Three months ago they froze at the helm in a firefight and nearly killed everyone aboard. The next morning, they hired you.`,
    `Half-Crown was a wedding gift: a Vellis duelling hull, refitted with Lirath's cloaking cipher, which is the joke in both courts. Her crew are what twenty years of running leaves behind. Penumbra, an Ombrel who walks through bulkheads and says perhaps forty words a day, eleven of them to Iolen. Juno Varga, a rim-born mechanic who holds the ship together with cable ties, stolen sealant and spite.

Within six hours of the death notice, both houses posted bounties. Vellis wants the heir alive. Lirath's notice says *condition immaterial*. Every red ship and every white ship between here and Vassirin will fire on sight.`,
    `"Here's the job," Iolen says. "Get me to my mother's funeral. Alive, ideally — I'm told it reads better. And then..." They fold the notice into a very small square. "Then help me work out what I'm going there to do. I have tried running, and I have tried renouncing, three times, in writing. Both houses keep telling me the problem isn't what I want. It's that I exist."

They press the square of paper into your hand like a coin for a ferryman.

"Captain. Take me home."`,
  ],
  rules: { startRep: { vellis: -5, lirath: -5 } },
  sectors: [
    {
      name: 'The Abandoned Rim',
      types: ['consilium_rim'],
      beats: [
        { event: 'tainted_heir.price', place: 'near' },
        { event: 'tainted_heir.checkpoint', place: 'mid' },
        { event: 'tainted_heir.old_friends', place: 'exit' },
      ],
    },
    {
      name: 'The Veins',
      types: ['blackvein_veins'],
      beats: [
        { event: 'tainted_heir.korrins_table', place: 'mid' },
        { event: 'tainted_heir.bounty_hunters', place: 'exit' },
      ],
    },
    {
      name: 'The Consilium Core',
      types: ['consilium_core'],
      beats: [
        { event: 'tainted_heir.quorum_line', place: 'near' },
        { event: 'tainted_heir.letters', place: 'exit' },
      ],
    },
    {
      name: 'Vassirin: the Glass House',
      types: ['vassirin_courts'],
      beats: [
        { event: 'tainted_heir.glass_house', place: 'mid' },
        { event: 'tainted_heir.white_cipher', place: 'exit' },
      ],
    },
    {
      name: 'Vassirin: the Older Line',
      types: ['vassirin_courts'],
      beats: [
        { event: 'tainted_heir.eleven_years', place: 'near', req: { flag: 'tainted_heir.penumbra_exposed', crewNamed: 'Penumbra' } },
        { event: 'tainted_heir.the_cousin', place: 'mid', req: { crewNamed: 'Iolen' } },
        { event: 'tainted_heir.crowns_lance', place: 'exit' },
      ],
    },
    {
      types: ['drift_flotilla', 'consilium_rim'],
      beats: [
        { event: 'tainted_heir.quiet_harbour', place: 'near', req: { crewNamed: 'Juno Varga' } },
        { event: 'tainted_heir.both_colours', place: 'mid' },
        { event: 'tainted_heir.breaks', place: 'exit', req: { crewNamed: 'Iolen' } },
      ],
    },
    {
      name: 'Vassirin: the Hall of Two Doors',
      types: ['vassirin_courts'],
      beats: [
        { event: 'tainted_heir.funeral_eve', place: 'near' },
        { event: 'tainted_heir.tilly', place: 'mid', req: { crewNamed: 'Iolen', any: [{ flag: 'tainted_heir.spared_ottilie' }, { flag: 'tainted_heir.ottilie_turned' }] } },
        { event: 'tainted_heir.funeral', place: 'exit', req: { crewNamed: 'Iolen' } },
        { event: 'tainted_heir.empty_bier', place: 'exit', req: { not: { crewNamed: 'Iolen' } } },
      ],
    },
    {
      name: 'Vassirin: the Twinned Seat',
      types: ['vassirin_courts'],
      beats: [{ event: 'tainted_heir.morning_after', place: 'mid', req: { crewNamed: 'Iolen' } }],
    },
  ],
  finale: {
    preEvent: 'tainted_heir.throne_room',
    bosses: [
      {
        req: { flag: 'tainted_heir.side_vellis' },
        boss: 'white_cipher',
        intro: `White Cipher decloaks over the palace, close enough to blot out the stars. Ione Lirath does not hail. She decided years ago what she would do if the heir ever walked through the red door.`,
      },
      {
        req: { flag: 'tainted_heir.reconcile' },
        boss: 'scarlet_claim',
        intro: `Scarlet Claim rises out of the Vellis sea with every gun-port open. Corvane Vellis has buried his sister and refused his niece's peace, and he means to end the Compact the old way: with one house left standing.`,
      },
      {
        req: { flag: 'tainted_heir.renounce' },
        boss: 'scarlet_claim',
        intro: `Scarlet Claim blocks the only lane off Vassirin. Corvane Vellis will not let the heir walk away. A renounced heir is a claim anyone can pick up later, and Vellis does not leave loose ends.`,
      },
      {
        boss: 'scarlet_claim',
        intro: `Scarlet Claim comes up out of the planet's shadow, crewed entirely by sworn blood. Corvane Vellis has come to settle forty years of debt in a single afternoon.`,
      },
    ],
  },
  events: [
    // ───────────── Sector 1 — the Abandoned Rim ─────────────
    {
      id: 'tainted_heir.price',
      title: 'The Price',
      text: `Ossery Ring is a rim waystation that has outlived the colonies it served: three docks, a chapel, a bar called *The Last Census*, and a bounty board that somebody keeps very clean.

Two new notices hang side by side. Vellis: forty thousand marks for the Tainted Heir, *delivered breathing*. Lirath: forty thousand marks, *condition immaterial*. Both carry a portrait — Iolen at twenty, before the ink — and a picture of Half-Crown that is unflatteringly accurate.

"Forty each," says Iolen, reading over your shoulder. "Same number to the mark. They spy on each other's drafts. It's almost sweet."

The dockmaster has seen the portrait. So have two men at the bar, who have stopped pretending to drink.`,
      choices: [
        {
          text: 'Pay the dockmaster to lose your berth record.',
          req: { scrap: 20 },
          then: {
            text: `The dockmaster takes twenty marks and a long look at Iolen. "Never saw you," she says. "Never saw anyone. Business is terrible." By the time the two men at the bar make their call, Half-Crown's berth is listed as a grain hauler that left last week, and nobody is in a hurry to check.`,
            effects: { scrap: -20, flag: 'tainted_heir.quiet_departure' },
          },
        },
        {
          text: 'Leave now, before anyone finishes the arithmetic.',
          random: [
            {
              weight: 2,
              text: `You are undocked before the men at the bar have finished standing up. Juno swears at the umbilicals all the way out; Iolen waves at the bounty board through the viewport, which you decide not to find charming. Nobody follows. This time.`,
            },
            {
              weight: 1,
              text: `You are fast, but somebody is faster. A hunter's scout drops off the dock and onto your tail, broadcasting your heading to anyone who'll pay for it. It has to be stopped before it finishes the sentence.`,
              fight: { faction: 'independent', template: 'scout', strength: -1, name: "Finder's Fee", flee: true },
              win: {
                text: `The scout's last transmission is half a heading and a swear word. Juno pulls its data core from the wreck and finds three more hunters' call-signs, all bound for the Veins. "Popular," Juno says. "Lucky us."`,
                effects: { loot: 'low' },
              },
            },
          ],
        },
        {
          text: "(Lirathi) Ask Iolen to read the cipher in the Lirath notice's border.",
          req: { species: 'lirathi', crewNamed: 'Iolen' },
          then: {
            text: `Iolen holds the Lirath notice up to the light and goes quiet. The border is not decoration. It is a White Cipher contact code, the kind Lirath children learn before they can read, and it says, very small: *Come and talk to me. — I.* "My aunt," Iolen says. "Either she's sentimental or she's baiting a hook. Possibly both. She was always efficient."`,
            effects: { flag: 'tainted_heir.cipher_code', counter: { 'tainted_heir.trust': 1 } },
          },
        },
        {
          text: '(Ombrel) Send {sp:ombrel} through the back wall of the bounty office.',
          req: { species: 'ombrel' },
          then: {
            text: `{sp:ombrel} steps into the bulkhead and is gone. Four minutes later they step out of the opposite wall holding the bounty office's registry: every hunter crew who has claimed the contract, with ships, routes and fees. "They are all going to the Veins," {sp:ombrel} says, which is nine words more than usual. "They expect you there."`,
            effects: { flag: 'tainted_heir.hunter_list', reveal: 'map' },
          },
        },
      ],
    },
    {
      id: 'tainted_heir.checkpoint',
      title: 'A Checkpoint of Lances',
      text: `Three jumps out, the lane is plugged. A Crown's Lance corvette — Vellis red, Vellis gold, Vellis manners — has stopped a convoy of rim refugees and is boarding them one ship at a time, looking for a face with two colours of ink.

The refugees have been held for nine hours. On the open channel, a child is asking for water, and an officer is explaining, very patiently, that everyone will be released once they are confirmed not to be royalty.

"That," says Iolen, quietly, "is about me." They have the look of someone running tactics against their own guilt, and losing.

Juno doesn't look up from the console. "We are one ship. They are a mercenary company. Keep flying."`,
      choices: [
        {
          text: 'Break the checkpoint.',
          then: {
            text: `You come in hot and broadcasting on every band, which is exactly what Iolen once taught you never to do. The Lance corvette abandons its boarding to deal with you, which was the point. Juno says something unprintable and goes to the guns anyway.`,
            effects: { rep: { vellis: -1 } },
            fight: { faction: 'vellis', template: 'fighter', strength: 0, name: 'Gilded Spur', surrender: true },
            win: {
              text: `The corvette limps away trailing gold paint and coolant, and the convoy scatters into the dark like released birds. One of them sends you a single line — *thank you, whoever you are* — and Iolen reads it five times before they delete it.`,
              effects: { loot: 'mid', flag: 'tainted_heir.freed_convoy', counter: { 'tainted_heir.trust': 1 } },
            },
            surrender: {
              text: `The Lance captain strikes his colours with poor grace and a long speech about contracts. You make him release the convoy and pay its water bill out of his own stores. He calls Iolen an abomination on the way out. Iolen bows, beautifully.`,
              effects: { loot: 'low', flag: 'tainted_heir.freed_convoy', counter: { 'tainted_heir.trust': 1 } },
            },
          },
        },
        {
          text: '(Lirathi) Let Iolen hail the Lance as a Vellis cousin.',
          req: { species: 'lirathi', crewNamed: 'Iolen' },
          random: [
            {
              weight: 2,
              text: `Iolen turns their crimson side to the camera and becomes, in one breath, the most insufferable Vellis aristocrat you have ever heard. They demand the corvette's captain by name, scold him for wasting the Lord-Regent's coin on peasants, and order the convoy released. He apologises. He *salutes*. You do not breathe until he is gone.`,
              effects: { flag: 'tainted_heir.freed_convoy', counter: { 'tainted_heir.trust': 1 } },
            },
            {
              weight: 1,
              text: `Iolen is magnificent for nine seconds. On the tenth, the Lance captain asks which cousin they are, and Iolen — who has not been home in twenty years — names someone who died in a duel in his teens. The corvette's guns come round.`,
              fight: { faction: 'vellis', template: 'fighter', strength: 1, name: 'Gilded Spur', surrender: true },
              win: {
                text: `The corvette breaks and runs, and the convoy scatters. Iolen sits in the co-pilot's chair afterwards with their hands shaking, laughing a little. "Cousin Beren," they say. "He'd have hated being remembered for that. He'd have hated being remembered at all."`,
                effects: { loot: 'mid', flag: 'tainted_heir.freed_convoy' },
              },
            },
          ],
        },
        {
          text: "(Veil) Cloak and slip past while they're busy.",
          req: { system: 'cloaking' },
          then: {
            text: `The Veil folds Half-Crown into nothing, and you drift past the checkpoint close enough to read the corvette's hull numbers. The refugees are still being searched when you jump. Iolen doesn't say anything for two sectors' worth of silence, which, it turns out, is its own kind of saying something.`,
            effects: { counter: { 'tainted_heir.trust': -1 } },
          },
        },
        {
          text: 'Go around. It costs fuel, and nobody else has to know you were here.',
          then: {
            text: `You take the long way around the lane: two extra burns through a debris field nobody has charted since its Gate failed. Juno is pleased. Iolen watches the convoy's lights on the scope until they fall out of range, then goes to their cabin and does not come out for dinner.`,
            effects: { fuel: -1, counter: { 'tainted_heir.trust': -1 } },
          },
        },
      ],
    },
    {
      id: 'tainted_heir.old_friends',
      title: 'Old Friends',
      speaker: TILLY,
      text: `The rendezvous is a fuel cache on a dead moon, offered over an old Half-Crown crew frequency by Ottilie Strand-Vellis — Tilly — who was Iolen's weapons officer for eleven years and left four years ago without saying why.

Iolen is lit up like a festival. "She taught Juno to splice a conduit. She once shot a missile out of the sky with a sidearm. Mostly by accident."

Tilly's tug, *Small Mercy*, sits on the cache. Under its shadow, your sensors find a second hull, powered down and badly hidden: a Crown's Lance gunship.

Tilly's face on the screen is wet. "They have my mother, Io. Debtors' cells, on Vassirin. They said if I brought you in, they'd clear the debt. I'm so sorry. Please just come quietly."`,
      choices: [
        {
          text: 'Fight the Lance gunship. Leave Tilly out of it.',
          then: {
            text: `You go for the gunship before it finishes waking. Tilly's tug backs off the cache and hangs there, not helping and not running: a woman watching her mother's pardon get shot at, unable to decide which outcome she is praying for.`,
            fight: { faction: 'vellis', template: 'gunship', strength: 1, name: 'Debt of Honour' },
            win: {
              text: `The gunship breaks apart over the dead moon. Tilly doesn't hail. She simply moves *Small Mercy* off the cache so you can refuel, and then she jumps. Iolen watches the place where she was for a long time. "She'll go home," they say. "She'll have to."`,
              effects: { fuel: 3, flag: 'tainted_heir.spared_ottilie' },
            },
          },
        },
        {
          text: '(Lirathi) Let Iolen talk to her.',
          req: { species: 'lirathi', crewNamed: 'Iolen' },
          then: {
            text: `"Tilly," Iolen says. "What exactly did they promise you? Read it to me." She does. Iolen walks her through every clause: the escape hatches, the "discretionary" pardon, the line that says the debt is cleared *upon the Heir's satisfactory condition*. Tilly stops crying around clause nine. Then she puts *Small Mercy*'s tow-cable straight into the gunship's engine bell.`,
            fight: { faction: 'vellis', template: 'gunship', strength: -1, name: 'Debt of Honour' },
            win: {
              text: `The crippled gunship comes apart. Tilly hails once before she jumps. "I'm going home anyway. Mother's still in those cells. Maybe I can be useful from inside the walls." Iolen says "Tilly—" and she's gone. Iolen is smiling. It looks like it hurts.`,
              effects: { fuel: 3, flag: 'tainted_heir.ottilie_turned', counter: { 'tainted_heir.trust': 1 } },
            },
          },
        },
        {
          text: "(Breach Spike) Spike the gunship's helm before it wakes, take the fuel, and go.",
          req: { system: 'hacking' },
          then: {
            text: `The spike goes in while the gunship's reactor is still warming. Its helm locks; its guns can't track. You slide off the moon with full tanks of Tilly's fuel and leave her alone on the cache with a crippled Lance crew who will want to know why their bait didn't bite. "She made her choice," Juno says. Iolen doesn't answer.`,
            effects: { fuel: 3, counter: { 'tainted_heir.trust': -1 } },
          },
        },
        {
          text: 'Fire on *Small Mercy* first. The bait goes before the hook.',
          then: {
            text: `It is a sound tactical decision. Tilly's tug has no shields worth the name, and it is sitting between you and the fuel. Iolen shouts something — her name, or yours — and then the gunship is awake and the shooting starts in earnest.`,
            fight: { faction: 'vellis', template: 'gunship', strength: 0, name: 'Debt of Honour' },
            win: {
              text: `When it's over there are two wrecks on the dead moon. Juno pulls Tilly's flight tags out of what is left of *Small Mercy* and puts them in Iolen's hand without a word. Iolen holds them as if they are hot. Later you hear them in the gun room, talking to nobody.`,
              effects: { fuel: 3, loot: 'mid', flag: 'tainted_heir.killed_ottilie', counter: { 'tainted_heir.trust': -2 } },
            },
          },
        },
        {
          text: "(Scrubbed berth) The Lance thinks you're six hours out. Arrive in one.",
          req: { flag: 'tainted_heir.quiet_departure' },
          then: {
            text: `Thanks to the dockmaster at Ossery Ring, the Lance expects you this evening. You arrive at noon. The gunship is cold, its crew asleep in their bunks, and Tilly is alone on her tug's bridge, staring at nothing. "Stand down, Tilly," Iolen says gently. "Go home."`,
            fight: { faction: 'vellis', template: 'gunship', strength: -2, name: 'Debt of Honour' },
            win: {
              text: `The Lance gunship never gets its shields up. Tilly watches it die, leaves you the fuel and jumps without a word. Iolen saves the frequency she used. "In case," they say, and don't explain in case of what.`,
              effects: { fuel: 3, loot: 'mid', flag: 'tainted_heir.spared_ottilie' },
            },
          },
        },
      ],
    },

    // ───────────── Sector 2 — the Veins ─────────────
    {
      id: 'tainted_heir.korrins_table',
      title: 'Neutral Ground',
      speaker: { name: 'Korrin Vell', species: 'vellisian', faction: 'blackvein' },
      text: `Kingfisher is docked at the heart of the Lantern Market, a free-port strung through a half-dead Gate like beads on a wire. Korrin Vell's invitation reaches you before your clamps do: *dinner, no guns, no house money at my table.*

She is sixty, elegant, Vellis-tattooed under a great deal of very expensive coat, and pleased with herself. "Both your families tried to hire me," she tells Iolen over the soup. "I said no in public. The bounties they put on me afterwards have done more for my reputation than thirty years of honest smuggling."

She slides a slate across the table. "Freelancers are coming for you. Not my Chairs; I don't sell royalty. But I can sell you a lane they don't know about. Or we can discuss what else you have."`,
      choices: [
        {
          text: 'Buy the lane.',
          req: { scrap: 30 },
          then: {
            text: `Korrin's people load the lane into your nav before you've finished saying yes. "An old smuggler conduit that runs right under the hunters' noses," she says. "Mind the third bend. It bites." She doesn't count the scrap. Somehow that is more insulting than if she had.`,
            effects: { scrap: -30, flag: 'tainted_heir.korrin_lane' },
          },
        },
        {
          text: '(Lirathi) Let Iolen ask her why she left Vellis.',
          req: { species: 'lirathi', crewNamed: 'Iolen' },
          then: {
            text: `"You left too," Iolen says. Korrin's spoon stops. For a moment she is not the Chair of Chairs but a woman who once had a brother and a house, and lost both of them to the same argument. "I left," she says, "because nobody was ever going to win. Remember that." She gives you the lane for nothing, and a bottle.`,
            effects: { flag: ['tainted_heir.korrin_lane', 'tainted_heir.korrin_friend'], loot: 'low', counter: { 'tainted_heir.trust': 1 } },
          },
        },
        {
          text: "(You've met) Iolen asks her how the courier got on.",
          blue: false,
          req: { meta: 'last_dispatch.met_iolen', crewNamed: 'Iolen' },
          then: {
            text: `"The one with the dispatch nobody wanted delivered?" Korrin laughs until she has to put her glass down. "You cost me a fortune that night, Iolen. I have never been so entertained." She waves a hand. The lane is yours, free, in memory of a very bad business decision she would make again.`,
            effects: { flag: 'tainted_heir.korrin_lane' },
          },
        },
        {
          text: "Sell her a copy of Half-Crown's Lirath cloaking cipher.",
          then: {
            text: `Penumbra goes very still. Iolen's smile is thin. Korrin pays well — a Lirath cipher is worth a cruiser in the Veins — and promises that nobody she sells it to will point it at you. "My aunt designed that cipher for my father," Iolen says afterwards, to nobody in particular. "She'll know where it came from."`,
            effects: { scrap: 70, flag: 'tainted_heir.sold_cipher', counter: { 'tainted_heir.trust': -1 } },
          },
        },
        {
          text: 'Decline. Finish the soup. Leave.',
          then: {
            text: `"Pity," says Korrin, and means it in at least two ways. She sees you to the airlock personally. "If you live through the funeral," she tells Iolen, "come back and tell me how it went. Nobody in my family ever did." You leave the Lantern Market with nothing but a full stomach.`,
          },
        },
      ],
    },
    {
      id: 'tainted_heir.bounty_hunters',
      title: 'Bounty Hunters',
      hazard: 'nebula',
      text: `The Vein narrows to a single beacon in a nebula the colour of a bruise, and three hunter crews are waiting in it, because of course they are.

The leader hails first: a Sarn in a gun-scarred carapace, speaking for itself and for the symbiont curled inside it. "Captain. We are Mott. We hold the Vellis contract — breathing, they want — and we would prefer you go on breathing. Come aboard, and nobody's hull has to be a lesson."

Behind Mott, two smaller ships are arguing on an open channel about who gets the Lirath money, which pays the same for a corpse.

Iolen studies the scope with the old look, the one from before they froze. "Three hunters, two contracts, one of me. Somebody's going to be disappointed. Let's make it everyone."`,
      choices: [
        {
          text: 'Fight Mott.',
          then: {
            text: `"Disappointing," says Mott, in two voices at once, and the gunship's ports open. Behind it, the two smaller hunters pull back to a polite distance to see who will be left to pick over afterwards.`,
            fight: { faction: 'independent', template: 'gunship', strength: 1, name: 'Patient Appetite', surrender: true },
            win: {
              text: `Patient Appetite breaks up in the bruise-coloured dark. The two Lirath hunters decide that whatever the corpse money is, it isn't worth this, and leave. You salvage what you can and fly on. Iolen is humming something old and Vassiri under their breath.`,
              effects: { loot: 'mid' },
            },
            surrender: {
              text: `Mott's ship goes dark, and both halves of their voice come back. "We were paid to bring you in. We were not paid enough to stay out here alone with the corpse-buyers. Take us on. We fight well and eat little." Juno looks at Iolen. Iolen shrugs. "I collect strays."`,
              effects: { crew: { species: 'sarn', name: 'Mott' }, loot: 'low' },
            },
          },
        },
        {
          text: "(Hunter registry) Tell the Lirath hunters what Mott's contract says about them.",
          req: { flag: 'tainted_heir.hunter_list' },
          then: {
            text: `The stolen registry has every crew on the contract and the terms each one signed. You send the Lirath hunters a copy of Mott's Vellis contract with one clause underlined: *competing claimants may be removed at the holder's discretion*. They take it personally. The fight that follows is very short and does not involve you at all.`,
            effects: { loot: 'mid' },
          },
        },
        {
          text: "(Korrin's lane) Take the smuggler conduit under their noses.",
          req: { flag: 'tainted_heir.korrin_lane' },
          then: {
            text: `The third bend bites, as promised. It peels a strip off the hull and makes Juno say a word you didn't know they knew. Then you are out the far side of the nebula, with three hunter crews still watching the front door. Korrin's lane even has a fuel cache halfway along. Of course it does.`,
            effects: { hull: -3, fuel: 2 },
          },
        },
        {
          text: '(Phase weapon) Let them bunch up, then put a phase bolt through their shields.',
          req: { weaponFamily: 'phase' },
          then: {
            text: `Iolen's plan is simple: hold still, look helpless, and let the hunters drift into a tidy cluster while they argue about who's in charge. Then the first phase bolt goes through Mott's shields as if they were a rumour, and the argument is settled.`,
            fight: { faction: 'independent', template: 'gunship', strength: -1, name: 'Patient Appetite', surrender: true },
            win: {
              text: `Patient Appetite never gets its shields organised. When it breaks, the smaller hunters scatter like birds off a wire. Iolen leans back in the chair and says, "I miss doing that," and for one moment you can see exactly who they used to be.`,
              effects: { loot: 'mid', counter: { 'tainted_heir.trust': 1 } },
            },
            surrender: {
              text: `Mott's ship goes dark, and both halves of their voice come back. "We were paid to bring you in. We were not paid enough to be made fools of. Take us on. We fight well and eat little." Iolen, delighted, says yes before you can.`,
              effects: { crew: { species: 'sarn', name: 'Mott' }, loot: 'low' },
            },
          },
        },
      ],
    },

    // ───────────── Sector 3 — the Consilium Core ─────────────
    {
      id: 'tainted_heir.quorum_line',
      title: 'The Quorum Line',
      text: `The Consilium core is braced for a war it spent twenty years pretending was not coming. Every lane is choked with Plenary Fleet: pickets, tenders and, on the long-range board, the cathedral bulk of Admiral Osei's *Unanimous* holding the Quorum Line. Concordat broadcasts call their offensive *Operation Sixth Lift*. Nobody here will say the name aloud.

A customs cutter flags you down. The officer is young, tired, and running a face-match on everything that moves.

Iolen sighs. "Technically, I'm a protected person. The Compact at Vassirin is a Consilium treaty. If I declare myself, they have to let me pass." A pause. "They also have to write it down. And the Ninth Bureau reads everything that's written down."`,
      choices: [
        {
          text: 'Declare Iolen under the Compact.',
          then: {
            text: `The face-match pings at the moment Iolen speaks the formula — *I claim the protection of the Compact at Vassirin* — and the young officer goes pale and starts filling in forms. You are waved through with a stamped writ and a Plenary escort you didn't ask for. Somewhere, in a building that doesn't exist, a file is opened.`,
            effects: { rep: { consilium: 2 }, flag: 'tainted_heir.declared' },
          },
        },
        {
          text: 'Bribe the officer.',
          req: { scrap: 25 },
          then: {
            text: `He doesn't want your scrap. He wants his sister off the rim before the Concordat arrives, and you are the closest thing to a ferry he has seen all week. In the end you give him the scrap anyway, and he gives you a clean stamp and the name of a lane where the pickets are thin. War makes everyone honest about prices.`,
            effects: { scrap: -25 },
          },
        },
        {
          text: '(Sensors) Read the picket sweeps and thread through the gaps.',
          req: { system: 'sensors', systemLevel: 2 },
          then: {
            text: `Half-Crown's sensors were built to find holes in Lirath patrols, and the Consilium's pickets are frankly polite by comparison. Iolen calls the sweeps while you fly. You cross the Quorum Line without a single ping, and without any stamp that makes the rest of your visit to the core strictly legal.`,
            effects: { reveal: 'stores' },
          },
        },
        {
          text: 'Run the line.',
          then: {
            text: `You go to full burn through a wartime checkpoint, which is the sort of decision that ends up in training manuals as a warning. The customs cutter is faster than it looks, and its captain very much wants a word with you.`,
            fight: { faction: 'consilium', template: 'scout', strength: 0, name: 'Second Reading', surrender: true, flee: true },
            win: {
              text: `The cutter breaks off with its engines smoking and files a report you would rather not read. Consilium goodwill is a thing you had, briefly. Iolen says, "Well. They'll certainly remember me now," and goes to make tea for everyone, which is how they apologise.`,
              effects: { rep: { consilium: -2 }, loot: 'low' },
            },
          },
        },
      ],
    },
    {
      id: 'tainted_heir.letters',
      title: 'The Letters',
      speaker: { name: 'Archivist Semra Ouel', species: 'yssari', faction: 'consilium' },
      text: `The Hall of Instruments keeps the Consilium's treaties, eight centuries of signatures in a vault under the Assembly. It is being evacuated ahead of the Concordat; archivists in grey run crates down the corridors.

Archivist Semra Ouel is very old and very Yssari, her light the colour of weak tea. She does not run. She meets Iolen at the vault door with a flat box tied in red and white ribbon.

"Forty-one letters," she says. "Your mother to your father and back, through our diplomatic pouch — the only post on Vassirin neither house could open. And this." A notary's seal. "Their marriage, registered under the Compact by a Consilium officer. Legally, Heir, you are not a crime. You are the treaty working."

Iolen doesn't reach for the box. Down the corridor, someone in a good suit is asking where Archivist Ouel has got to.`,
      choices: [
        {
          text: 'Take the letters and the seal, and offer Semra a berth.',
          then: {
            text: `Semra considers the offer for exactly as long as it takes a trolley of eight-hundred-year-old treaties to rattle past. "I have been in this vault for sixty years," she says. "I should like to see one funeral where the paperwork is correct." She comes aboard with one bag and the box under her arm.`,
            effects: { crew: { species: 'yssari', name: 'Semra Ouel' }, flag: ['tainted_heir.letters', 'tainted_heir.registry'], rep: { consilium: -1 }, counter: { 'tainted_heir.trust': 1 } },
          },
        },
        {
          text: 'Take only the letters. Leave the seal in the record, where it is legal.',
          then: {
            text: `"Wise," Semra says. "A seal in a vault is evidence. A seal in a pocket is a theft." She enters the registration into the archive's evacuation record, where any court on Vassirin can demand it, and presses the box into Iolen's hands. Iolen holds it as if it might bite.`,
            effects: { flag: 'tainted_heir.letters', rep: { consilium: 1 } },
          },
        },
        {
          text: "(You declared Iolen) Hear the Ninth Bureau's offer first.",
          req: { flag: 'tainted_heir.declared' },
          then: {
            text: `The man in the good suit has a forgettable face; your declaration at the Quorum Line brought him. The Bureau will carry the seal to Vassirin under Consilium escort and back Iolen's claim to both houses. In return, a reconciled Vassirin closes its ports to Concordat money. Everyone wins, he says, except the people who lose.`,
            choices: [
              {
                text: 'Accept. Let the Consilium put its weight behind reconciliation.',
                then: {
                  text: `The man smiles for the first time. "The Consilium thanks you," he says, which is the most frightening sentence you have heard all voyage. A Plenary courier will meet you at Vassirin with the seal and a very large escort. Semra watches the exchange with her light turned down almost to nothing.`,
                  effects: { flag: ['tainted_heir.letters', 'tainted_heir.registry', 'tainted_heir.bureau_deal'], rep: { consilium: 3 } },
                },
              },
              {
                text: "Refuse. Vassirin shouldn't trade one master for another.",
                then: {
                  text: `"A pity," says the Bureau man, "but not a surprise." He lets you go with the letters, because arresting a protected person on the eve of a war would need a form nobody has time to fill in. Semra squeezes Iolen's hand at the door. "The seal stays here," she says. "Ask for it in court."`,
                  effects: { flag: 'tainted_heir.letters', rep: { consilium: -1 } },
                },
              },
            ],
          },
        },
        {
          text: '(Ombrel) Iolen can\'t open the box. Have {sp:ombrel} copy every page anyway.',
          req: { species: 'ombrel' },
          then: {
            text: `Iolen stands at the reading-room door with the box in their hands and says, "I don't want to know they were happy. I can't—" and puts it down. While Semra makes tea, {sp:ombrel} steps through the wall, photographs every page, and steps back out. "For later," they murmur. "When you can."`,
            effects: { flag: 'tainted_heir.secret_copy' },
          },
        },
        {
          text: "Leave them. If Iolen won't read them, that's Iolen's call.",
          then: {
            text: `Iolen nods, grateful and miserable. "Burn them," they tell Semra, and she says she will, and you are almost certain she is lying — but there's no Yssari aboard to tell you so. You leave the Hall of Instruments with nothing but the smell of old paper on your sleeves.`,
            effects: { counter: { 'tainted_heir.trust': 1 } },
          },
        },
      ],
    },

    // ───────────── Sector 4 — Vassirin: the Glass House ─────────────
    {
      id: 'tainted_heir.glass_house',
      title: 'The Glass House',
      text: `Vassirin from orbit is two colours of light: the red beacons of Vellis and the white of Lirath, toggling district by district as patrols trade territory like chess pieces. Iolen hasn't seen it in twenty years. They stand at the viewport with their hands in their sleeves.

"There." A glitter on a southern lake: the Glass House, where their mother spent thirty years being politely imprisoned in a building made entirely of windows. "Her rooms will be sealed until the funeral. Vellis guards. A steward called Eddra, if she's still alive. Mother wrote that Eddra was the only person in that house who ever lied *for* her."

They don't ask. They don't have to.`,
      choices: [
        {
          text: 'Go in loud. Land on the lawn.',
          then: {
            text: `You put Half-Crown down on the Glass House lawn in a storm of cut grass, the kind of thing ballads are written about by people who weren't there. The house guard scrambles a cutter from the boathouse, and it comes at you low across the lake.`,
            fight: { faction: 'vellis', template: 'fighter', strength: 0, name: 'Lakeward Watch', surrender: true },
            win: {
              text: `The cutter ends up in the lake. Eddra, who is ninety and unimpressed, meets you on the steps with a parcel: a funeral veil, half red and half white, sewn by Iolen's mother over thirty winters. "She said you'd come the loud way," Eddra says. "She said you always did."`,
              effects: { flag: 'tainted_heir.mothers_veil', counter: { 'tainted_heir.trust': 1 } },
            },
          },
        },
        {
          text: '(Ombrel) Send {sp:ombrel} in through the walls.',
          req: { species: 'ombrel' },
          then: {
            text: `{sp:ombrel} is gone an hour. They come back with a parcel and a sealed letter in Lady Amaris's hand, addressed simply *Iolen — after*. Inside the parcel is a funeral veil, half red, half white. "Eddra gave me both," {sp:ombrel} says. "She was waiting by the wall. She said I was late."`,
            effects: { flag: ['tainted_heir.mothers_veil', 'tainted_heir.last_letter'], counter: { 'tainted_heir.trust': 1 } },
          },
        },
        {
          text: "(Veil) Cloak down to the lake and walk in by the servants' dock.",
          req: { system: 'cloaking' },
          then: {
            text: `The Veil hides you all the way down to the boathouse. Eddra is waiting on the dock in the dark with a lantern, as if somebody had told her the hour. She gives Iolen a letter in their mother's hand — *Iolen, after* — and holds their face in both hands. "You have her chin," she says. "Go away before they see it."`,
            effects: { flag: 'tainted_heir.last_letter', counter: { 'tainted_heir.trust': 1 } },
          },
        },
        {
          text: 'Too dangerous. Mourn her from orbit.',
          then: {
            text: `Iolen nods as though they expected that. They spend the night at the viewport, watching the Glass House glitter on its lake. In the morning there is a small candle burning in a cup in the galley, and Juno, who believes in nothing, has not blown it out.`,
          },
        },
      ],
    },
    {
      id: 'tainted_heir.white_cipher',
      title: "The White Cipher's Offer",
      speaker: IONE,
      text: `White Cipher decloaks close enough to touch and asks — politely, in Iolen's father's cipher — for the heir to come aboard. With the Captain, if they insist. No weapons.

Ione Lirath receives you in a chamber nobody else has ever seen: white walls, a single chair, and a portrait of Sereth Lirath at twenty, laughing. She is small and grey and frighteningly calm.

"Here is my offer. Renounce Vellis. Let my people scour the red ink off you. Lirath names you heir, and the duels end — because one house holds the throne and the other has nothing left to fight for. It is not kind. It is *finished*."

She turns to you. "And Captain: your Ombrel has been mine for eleven years. Ask them what they told me."`,
      choices: [
        {
          text: 'Let Iolen accept in principle. Take her ring; promise nothing yet.',
          then: {
            text: `Iolen takes the white ring and turns it over and over. "In principle," they say. "I'll decide at the funeral." Ione inclines her head. "That is what your father said about your mother." Lirath ships stop firing at you within the hour. Nobody aboard says anything about it at dinner, loudly.`,
            effects: { flag: ['tainted_heir.lirath_offer', 'tainted_heir.penumbra_exposed'], rep: { lirath: 4 }, codex: 'lirath' },
          },
        },
        {
          text: 'Refuse. Iolen is not a stain to be scoured.',
          then: {
            text: `"Then I will see you at the funeral," Ione says, and the white walls open to let you out. At the airlock she adds, almost kindly: "Everyone refuses the first time, Iolen. Your father refused three times before he married her." Half-Crown is cut loose with every Lirath ship still hostile.`,
            effects: { flag: 'tainted_heir.penumbra_exposed', rep: { lirath: -1 }, counter: { 'tainted_heir.trust': 1 } },
          },
        },
        {
          text: "(Breach Spike) Spike White Cipher's internal channel while she talks.",
          req: { system: 'hacking' },
          then: {
            text: `The spike rides in on the docking handshake. While Ione speaks, you listen to her orders to her own captain: *If the heir refuses, they are to be taken ill in the Hall. Gently. The physicians are ours.* Her offer is sincere. So is the poison. You let Iolen take the ring and say nothing.`,
            effects: { flag: ['tainted_heir.lirath_offer', 'tainted_heir.penumbra_exposed', 'tainted_heir.ione_plan'], rep: { lirath: 3 } },
          },
        },
        {
          text: "(The bounty's cipher) Answer her in the code from the Lirath notice.",
          req: { flag: 'tainted_heir.cipher_code' },
          then: {
            text: `Iolen answers in the same childhood cipher — *I came to talk, aunt* — and something in Ione's face slips. "He taught it to you," she says. "Of course he did." For ten minutes she is not the Spymistress but Sereth's little sister, telling his child about the boy in the portrait. She still makes the offer. Iolen takes the ring for her sake.`,
            effects: { flag: ['tainted_heir.lirath_offer', 'tainted_heir.penumbra_exposed', 'tainted_heir.ione_softened'], rep: { lirath: 3 }, counter: { 'tainted_heir.trust': 1 } },
          },
        },
        {
          text: '(The cipher you sold) Apologise for selling her brother\'s cipher to Korrin.',
          req: { flag: 'tainted_heir.sold_cipher' },
          then: {
            text: `Ione actually smiles. "That cipher was obsolete the day you left the Lantern Market. I wrote a better one over breakfast." She lets that sit. "But I do like to know who sells what of his. Now I know you would." She makes her offer anyway, to Iolen, as if you had left the room.`,
            effects: { flag: 'tainted_heir.penumbra_exposed', rep: { lirath: -1 } },
          },
        },
      ],
    },

    // ───────────── Sector 5 — Vassirin: the Older Line ─────────────
    {
      id: 'tainted_heir.eleven_years',
      title: 'Eleven Years',
      speaker: { name: 'Penumbra', species: 'ombrel', faction: 'independent' },
      text: `Penumbra is waiting in your cabin when you come off watch, sitting on the floor in the corner, because chairs are for people who are fully here.

"It's true," they say, before you can speak. "Ione placed me eleven years ago. I reported on Iolen for two years: routes, contracts, moods. Then I stopped." A flicker; part of them drifts into the bulkhead. "She knew I'd stopped. She let me stay anyway, because a spy who loves the target is still a spy who knows where the target is."

They look up. "Iolen hasn't spoken to me since the White Cipher. I won't make you choose. I'll make it easy. Tell me to go, and I'll walk out through the hull at the next station."`,
      choices: [
        {
          text: 'Stay. Eleven years of loyalty outweigh two years of reports.',
          then: {
            text: `Penumbra nods once and fades into the corner. At breakfast, Iolen sits down across from them, puts a cup of tea in front of them, and says, "Aunt Ione taught me that cipher too, you know. I read every report you didn't send." Penumbra drinks the tea. Neither of them says anything else. It seems to be enough.`,
            effects: { flag: 'tainted_heir.penumbra_forgiven', counter: { 'tainted_heir.trust': 1 } },
          },
        },
        {
          text: 'Go. The funeral is no place for divided loyalties.',
          then: {
            text: `Penumbra goes the way they said they would: at the next station, straight through the hull, without a bag. Iolen stands at the airlock afterwards, the one Penumbra didn't use. "Eleven years," Iolen says. "You'd think they'd have used the door."`,
            effects: { loseCrewNamed: 'Penumbra', counter: { 'tainted_heir.trust': -1 } },
          },
        },
        {
          text: "Let Iolen decide. It's their life Penumbra reported on.",
          random: [
            {
              weight: 2,
              text: `Iolen hears them out in the galley, both of them standing, nobody touching the kettle. At the end Iolen says, "You stopped. Why?" and Penumbra says, "Because you were kind to me when you thought I wasn't watching," and Iolen has to leave the room. Penumbra stays.`,
              effects: { flag: 'tainted_heir.penumbra_forgiven', counter: { 'tainted_heir.trust': 2 } },
            },
            {
              weight: 1,
              text: `Iolen listens to the whole confession and then says, gently, "I can't look at you right now. I'm sorry. I am so tired of being watched." Penumbra leaves at the next station without a word. Iolen spends that night sitting by the airlock.`,
              effects: { loseCrewNamed: 'Penumbra', counter: { 'tainted_heir.trust': 1 } },
            },
          ],
        },
        {
          text: 'Use it. Have Penumbra send Ione one last report — the one you write.',
          then: {
            text: `Penumbra composes it with you: routes that are wrong, intentions that are wronger, and a closing line suggesting the heir will come through the white door at noon. Ione will suspect it's a lie. She will also know you know how to lie to her, which on Vassirin passes for respect.`,
            effects: { flag: ['tainted_heir.penumbra_forgiven', 'tainted_heir.false_report'] },
          },
        },
      ],
    },
    {
      id: 'tainted_heir.the_cousin',
      title: 'The Cousin',
      speaker: { name: 'Ser Aldric Vellis-Kaine', species: 'vellisian', faction: 'vellis' },
      text: `The challenge is delivered by a herald in a gold-trimmed skiff, which is how you know it's serious.

*Ser Aldric Vellis-Kaine, Champion of the Older Line, calls the Tainted Heir to a duel of hulls under the Vassirin rules, at the Kaine Shoals, at the turn of the watch.*

Iolen reads it twice and sits down on the deck. "Aldric killed my father. Thirty-one years ago. A duel of honour that was actually a knife in a garden. I was nine. I watched from a window." They laugh, horribly. "He's sixty now. Still Corvane's champion."

Refusing a challenge on Vassirin is not illegal. It simply makes you a coward in front of both courts — three days before you have to stand in front of both courts.`,
      choices: [
        {
          text: 'Accept. Meet him at the Shoals.',
          then: {
            text: `Aldric's duelling corvette is older than Half-Crown and better loved: red lacquer, gold filigree, and four decades of kills painted on the prow. Both courts are watching on open channel. He salutes. Iolen salutes back, with the wrong hand, on purpose.`,
            fight: { faction: 'vellis', template: 'fighter', strength: 2, name: "Kaine's Answer", surrender: true },
            win: cousinYield,
            surrender: cousinSurrender,
          },
        },
        {
          text: "(Crown's Javelin) Answer him with the Javelin your mother gave your father.",
          req: { weapon: 'crowns_javelin' },
          then: {
            text: `Iolen runs the Crown's Javelin's ceremonial colours out along the hull: Amaris Vellis's wedding gift to Sereth Lirath, which every duellist on Vassirin will recognise. Aldric's corvette hesitates on the line. Half the court audience begins to murmur. He fights anyway, but he fights like a man being watched by a ghost.`,
            fight: { faction: 'vellis', template: 'fighter', strength: 1, name: "Kaine's Answer", surrender: true },
            win: cousinYield,
            surrender: cousinSurrender,
          },
        },
        {
          text: '(Breach Spike) Accept — then spike his helm before the salutes are over.',
          req: { system: 'hacking' },
          then: {
            text: `It isn't honourable. It is, Iolen points out, exactly what he did in the garden. The spike locks Kaine's Answer's helm while the courts are still applauding the salutes, and the duel becomes something closer to an execution with paperwork. The Vellis shore will not forget the manners.`,
            effects: { rep: { vellis: -1 } },
            fight: { faction: 'vellis', template: 'fighter', strength: 0, name: "Kaine's Answer", surrender: true },
            win: cousinYield,
            surrender: cousinSurrender,
          },
        },
        {
          text: 'Refuse the challenge.',
          then: {
            text: `Iolen writes the refusal themself: *The heir declines to duel the man who murdered their father in a garden, as the heir was nine at the time and remains unimpressed.* It is read aloud in both courts. Half of Vassirin calls it cowardice. The other half has it printed on scarves.`,
            effects: { rep: { vellis: -1 } },
          },
        },
      ],
    },
    {
      id: 'tainted_heir.crowns_lance',
      title: "The Crown's Lance",
      speaker: CORVANE,
      text: `Scarlet Claim does not decloak; Vellis does not hide. It simply arrives, filling the sky over the Vellis shore, and Lord-Regent Corvane Vellis comes across to Half-Crown himself, alone, in mourning red.

He is big, grey-bearded and very tired. He looks at Iolen's crimson side for a long time before he speaks. "You have her eyes. Damn you."

His offer is the mirror of Ione's. Renounce Lirath. Burn off the white ink; let his surgeons cut out the Vor graft both courts call proof of degeneracy. Vellis names you heir. "Two hundred years of a shared throne," he says, "and the shared throne has killed more Vassiri than any war. My sister died in a glass box because of it. One house. One crown. Then it stops."`,
      choices: [
        {
          text: 'Let Iolen accept in principle.',
          then: {
            text: `Iolen takes the red ring. Corvane closes their hand over it with both of his, the way you would hold a bird. "At the funeral, then. Through the red door." Vellis ships stop firing on you before he is back aboard Scarlet Claim. Juno spends the evening very loudly fixing things that are not broken.`,
            effects: { flag: 'tainted_heir.vellis_offer', rep: { vellis: 4 }, codex: 'vellis' },
          },
        },
        {
          text: 'Refuse.',
          then: {
            text: `Corvane doesn't argue. "Then you'll come to the funeral as a prisoner or a corpse," he says, "and I'll mourn either one, and I'll still hold the throne." At the airlock he stops, and says without turning round: "She wrote about you every week. Every single week."`,
            effects: { rep: { vellis: -1 }, counter: { 'tainted_heir.trust': 1 } },
          },
        },
        {
          text: "(Crown's Javelin) Show him the Javelin — his sister's wedding gift.",
          req: { weapon: 'crowns_javelin' },
          then: {
            text: `Corvane knows it at once: the Javelin Amaris bought with her own dowry for a Lirath boy she wasn't allowed to marry. He touches the firing key, and for a moment the Lord-Regent is only somebody's brother. "She was braver than me," he says. "I am not going to be brave now, Iolen. I am going to be right." He leaves his ring on the console.`,
            effects: { flag: ['tainted_heir.vellis_offer', 'tainted_heir.corvane_moved'], rep: { vellis: 2 } },
          },
        },
        {
          text: "(Ione's offer) Tell him Ione made exactly the same offer.",
          req: { flag: 'tainted_heir.lirath_offer' },
          then: {
            text: `Corvane laughs, deep and genuine. "Of course she did. She always did plagiarise." Then, quieter: "Did she mention her physicians? Lirath medicine has a way with people who say no." He leaves you the name of a poison and the faces of the two physicians who will carry it into the Hall.`,
            effects: { flag: 'tainted_heir.ione_plan', rep: { vellis: 1 } },
          },
        },
        {
          text: "(Aldric's death) Let him say what he came to say about Aldric.",
          req: { flag: 'tainted_heir.killed_aldric' },
          then: {
            text: `"Aldric served this house for forty years," Corvane says. "He also killed your father in a garden, on my orders, when I was younger and more frightened than I am now. I won't pretend otherwise at a funeral. You've taken your price." He makes his offer anyway, as if the dead man were a debt settled in full.`,
            effects: { flag: 'tainted_heir.corvane_moved', rep: { vellis: -1 } },
          },
        },
      ],
    },

    // ───────────── Sector 6 — away from Vassirin ─────────────
    {
      id: 'tainted_heir.quiet_harbour',
      title: 'A Place to Stop',
      text: `You leave Vassirin to wait out the last days somewhere nobody is looking: a small, mended haven at the edge of the lanes that has never heard of the Twin Houses and does not want to. It has a market, a patched dock, and a noticeboard offering honest work.

Juno is gone six hours. They come back with grease to the elbows and a strange look. "Their reclamation plant's been broken for a year. I fixed it. They offered me a berth. A real one. My name on a door."

They don't look at Iolen. "I've kept other people's ships alive for twenty years. I'm only saying. Nobody here would ever shoot at me for who I'm standing next to."`,
      choices: [
        {
          text: 'Ask Juno to stay with the ship. You need them.',
          then: {
            text: `Juno chews on it all evening. In the morning they are back in the engine room with a new set of tools the haven gave them as a thank-you. "I'll see them home," they say, meaning Iolen. "Then I'm putting my name on a door somewhere. Remind me." You promise to.`,
            effects: { loot: 'low', droneParts: 2 },
          },
        },
        {
          text: "Tell Juno to take it. They've earned a door.",
          then: {
            text: `Juno hugs Iolen hard enough to smudge ink, shakes your hand, and walks down the dock without looking back, because they would never reach the end of it if they did. The haven gives you a fuel load in thanks. Watching them go, Iolen says, very softly, "I could do that." Half-Crown rattles in new places.`,
            effects: { loseCrewNamed: 'Juno Varga', fuel: 4, scrap: 20, flag: ['tainted_heir.juno_left', 'tainted_heir.wants_out'] },
          },
        },
        {
          text: '(Lirathi) Let Iolen be the one to answer.',
          req: { species: 'lirathi', crewNamed: 'Iolen' },
          then: {
            text: `Iolen hears it out, then says the most Iolen thing possible: "Take the berth. Come to the funeral first. If I die, you'll want to be there to say you told me so." Juno laughs until they cry, and stays. Somehow the decision has become a promise, and Iolen has made one, which they haven't in years.`,
            effects: { counter: { 'tainted_heir.trust': 2 } },
          },
        },
        {
          text: '(Freed convoy) Some of the refugees from the Lance checkpoint ended up here.',
          req: { flag: 'tainted_heir.freed_convoy' },
          then: {
            text: `A woman from the checkpoint convoy recognises Iolen at the market — the face with two colours of ink — and kisses both of their hands. "Stay," she says. "Nobody here wants a crown." Juno stays aboard, for now. Iolen comes back looking like someone who has been shown a door they aren't allowed through.`,
            effects: { flag: 'tainted_heir.wants_out', counter: { 'tainted_heir.trust': 1 } },
          },
        },
      ],
    },
    {
      id: 'tainted_heir.both_colours',
      title: 'Both Colours',
      text: `A red ship and a white ship drop out of the same jump at the same beacon at the same moment, both following the same tip about the same heir. For one perfect second, nobody fires.

Then the Vellis gunship *Blood of Vassirin* and the Lirath corvette *Quiet Claim* remember who they are and open up on each other at point-blank range, with Half-Crown sitting directly between them like a guest at the wrong wedding.

Both captains are shouting at you on open channel. Both want the heir. Neither will let the other have them. Iolen, watching two crews of their cousins try to kill each other over them, has gone very still.`,
      choices: [
        {
          text: "Slip away while they're busy.",
          then: {
            text: `You back out of the crossfire at full burn while two crews of Vassiri cousins pour fire into one another. Behind you, someone's reactor goes. You don't wait to see whose. Iolen watches the flash on the rear scope and says, "Red or white?" You say you didn't see. They know you're lying.`,
            effects: { counter: { 'tainted_heir.trust': -1 } },
          },
        },
        {
          text: 'Side with Vellis. Hit the Lirath corvette.',
          then: {
            text: `You swing Half-Crown's guns onto Quiet Claim. On the channel, the Vellis captain starts cheering, which is somehow worse than if he had screamed. The Lirath corvette turns to meet you, cold and precise as a cipher.`,
            fight: { faction: 'lirath', template: 'fighter', strength: 1, name: 'Quiet Claim' },
            win: {
              text: `Quiet Claim breaks up. Blood of Vassirin's captain salutes you over open channel and limps home to report that the heir fought beside Vellis; it will be all over the red shore by morning. Iolen spends the evening very carefully not looking at their white side in the mirror.`,
              effects: { rep: { vellis: 2, lirath: -1 }, loot: 'mid' },
            },
          },
        },
        {
          text: 'Side with Lirath. Hit the Vellis gunship.',
          then: {
            text: `You swing Half-Crown's guns onto Blood of Vassirin. The Lirath captain doesn't cheer; she simply adjusts her firing solution to complement yours, which is the Lirath version of a kiss. The Vellis gunship roars round to meet you.`,
            fight: { faction: 'vellis', template: 'gunship', strength: 1, name: 'Blood of Vassirin' },
            win: {
              text: `Blood of Vassirin goes down in a long red burn. Quiet Claim's captain sends a single line of cipher and slips away to report that the heir fought beside Lirath. Iolen spends the evening very carefully not looking at their red side in the mirror.`,
              effects: { rep: { lirath: 2, vellis: -1 }, loot: 'mid' },
            },
          },
        },
        {
          text: '(Lirathi) Let Iolen hail them both.',
          req: { species: 'lirathi', crewNamed: 'Iolen' },
          random: [
            {
              weight: 2,
              text: `Iolen opens a channel to both ships in a voice you've never heard — the voice of someone born to a throne. "If you want me, stop shooting each other. Look at me. I'm both. Which half are you aiming at?" Silence. Then both ships cease fire, hold position, and request instructions from home. You leave them sitting side by side, not shooting.`,
              effects: { flag: 'tainted_heir.stopped_the_duel', counter: { 'tainted_heir.trust': 2 } },
            },
            {
              weight: 1,
              text: `"If you want me, stop shooting each other," Iolen tells both ships. "I'm both. Which half are you aiming at?" Blood of Vassirin ceases fire, shamed. Quiet Claim doesn't. Its captain has orders, and orders are older than speeches. The Vellis gunship holds back and watches you deal with it.`,
              fight: { faction: 'lirath', template: 'fighter', strength: 0, name: 'Quiet Claim', surrender: true },
              win: {
                text: `Quiet Claim yields. Blood of Vassirin's captain hails afterwards, sounding shaken: "They will hear about this on both shores, Heir." Iolen says, "Good," and for once doesn't follow it with a joke. Neither ship fires again while you're in range.`,
                effects: { flag: 'tainted_heir.stopped_the_duel', counter: { 'tainted_heir.trust': 1 } },
              },
            },
          ],
        },
        {
          text: "(Breach Spike) Spike both ships' weapons and make them talk.",
          req: { system: 'hacking' },
          then: {
            text: `One spike, then the other. Half-Crown's Breach Spike pulses, and both ships' weapons go dark at once. In the sudden quiet, Iolen opens a channel to both. "Now that we're all unarmed," they say, "shall we discuss my mother's funeral like a family?" Neither captain speaks. Neither one leaves. It's a start.`,
            effects: { flag: 'tainted_heir.stopped_the_duel', counter: { 'tainted_heir.trust': 1 } },
          },
        },
      ],
    },
    {
      id: 'tainted_heir.breaks',
      title: 'Iolen Breaks',
      speaker: IOLEN,
      text: `The night before the jump back to Vassirin, you find Iolen in the engine room, sitting against the reactor shielding where the radiation runs warmest, because the Vor graft in their marrow likes it there. There is a bottle. It is mostly gone.

"I want to stop," they say. "Not die. Just stop. Find a moon. Fix pumps. Nobody crowns a pump-fixer." They laugh. "Twenty years I've been the reason for things. Both houses keep saying it isn't about what I want. Fine. Then I don't want anything. Turn the ship around, Captain."

Their hands are shaking the way they shook the day they froze at the helm. Tomorrow, both families will be standing in one room, waiting for them.`,
      choices: [
        {
          text: 'Sit down beside them. Let them talk about their mother.',
          then: {
            text: `You sit on the warm deck and say nothing for a long time. Then Iolen talks: about a house made of windows, about a mother who taught them to read using guest lists, about a letter every week for thirty years. Near dawn they fall asleep against your shoulder. When they wake, they say, "I'll go. For her. Not for them."`,
            effects: { flag: 'tainted_heir.comforted', counter: { 'tainted_heir.trust': 2 } },
          },
        },
        {
          text: 'Push. People are dying in their name either way. Finish it.',
          then: {
            text: `"You don't get to stop," you tell them. "Not this week." Iolen looks at you for a long time, and something in them goes cold and clear, the way a blade does. In the morning they are at the helm before you, flying the way the stories say they used to. They don't speak to you unless it's tactics.`,
            effects: { flag: 'tainted_heir.pushed', mods: { evasion: 5 }, counter: { 'tainted_heir.trust': -1 } },
          },
        },
        {
          text: "Tell them it's their choice. You'll fly wherever they say.",
          random: [
            {
              weight: 2,
              text: `Iolen stares at you as if nobody has ever said that to them, which, you realise, nobody has. They think about it until the bottle is empty. Then they say, "Vassirin. But I'm going because I chose to," and stand up, and nearly fall over, and laugh.`,
              effects: { flag: 'tainted_heir.iolen_chose', counter: { 'tainted_heir.trust': 2 } },
            },
            {
              weight: 1,
              text: `"Then turn around," Iolen says — and then, a long minute later: "No. Don't. I'd never forgive myself." They will go to the funeral. But you both heard which way they wanted to fly first, and something in them is already halfway out of the door.`,
              effects: { flag: ['tainted_heir.iolen_chose', 'tainted_heir.wants_out'], counter: { 'tainted_heir.trust': 1 } },
            },
          ],
        },
        {
          text: '(The letters) Give them the letters.',
          req: { any: [{ flag: 'tainted_heir.letters' }, { flag: 'tainted_heir.secret_copy' }] },
          then: {
            text: `Iolen reads all forty-one letters against the reactor, one after another, until the bottle is forgotten. Their mother's handwriting. Their father's terrible jokes. A whole marriage conducted through the Consilium's post. At the end Iolen says, "They were happy. They were *so* happy," and cries properly for the first time since you've known them.`,
            effects: { flag: 'tainted_heir.read_letters', counter: { 'tainted_heir.trust': 2 } },
          },
        },
        {
          text: '(Her last letter) Open the letter marked *after*.',
          req: { flag: 'tainted_heir.last_letter' },
          then: {
            text: `*Iolen — after.* Amaris wrote it a month before she died. She had stopped taking her medicine, she says. She was tired, and old, and it was the only invitation both houses could not refuse. *My death puts them in one room. What you do in it is yours. Don't do it for me.* Iolen reads it three times and puts the bottle down.`,
            effects: { flag: 'tainted_heir.mother_chose', counter: { 'tainted_heir.trust': 2 } },
          },
        },
        {
          text: '(Seren) Ask {sp:seren} to sit with them.',
          req: { species: 'seren' },
          then: {
            text: `{sp:seren} drifts into the engine room in its column of warm light and settles beside Iolen without a word. A Seren cannot fix what is wrong. It can make it hurt less for an hour, and an hour, it turns out, is long enough for Iolen to fall asleep instead of finishing the bottle.`,
            effects: { flag: 'tainted_heir.comforted', counter: { 'tainted_heir.trust': 1 } },
          },
        },
        {
          text: '(Medbay) Sedate them, and set course for Vassirin.',
          req: { system: 'medbay' },
          then: {
            text: `Twelve hours of chemical sleep in the medbay, and when Iolen wakes, the ship is in Vassirin orbit. They look at the viewport, then at you. "Well," they say. "That's one way to win an argument." They don't say anything else to you for a day, and they never mention it again, which is worse.`,
            effects: { flag: 'tainted_heir.pushed', counter: { 'tainted_heir.trust': -2 } },
          },
        },
      ],
    },

    // ───────────── Sector 7 — Vassirin: the Hall of Two Doors ─────────────
    {
      id: 'tainted_heir.funeral_eve',
      title: 'The Night Before',
      text: `Vassirin again. Tomorrow at noon, the Hall of Two Doors: one door lacquered red, one white, and Lady Amaris Vellis's bier between them under a dome of glass. Every Vassiri who matters will be there. So will their guns, in orbit, politely.

Half-Crown's crew gather in the galley without anyone calling them. Iolen is pressing a mourning coat; the creases are unbelievably sharp.

"Questions," Iolen says. "Who comes in with me, what's waiting for us, and how we leave in a hurry. Funerals on Vassirin traditionally end with a duel, a poisoning or a wedding. I'm hoping for none of the three."

You have one night. You can spend it properly on one thing.`,
      choices: [
        {
          text: "(Ombrel) Send {sp:ombrel} to walk the Hall's walls tonight.",
          req: { species: 'ombrel' },
          then: {
            text: `{sp:ombrel} comes back an hour before dawn with dust in their hair. "Vellis has a snatch team in the organ loft. Lirath has two physicians on the guest list who are not physicians. There are three ways out that aren't doors. I unlocked all of them." They sit down and, for once, ask for tea.`,
            effects: { flag: 'tainted_heir.hall_scouted' },
          },
        },
        {
          text: '(Yssari) Ask {sp:yssari} to study the guest list for liars.',
          req: { species: 'yssari' },
          then: {
            text: `{sp:yssari} reads the guest list by the light of their own skin, murmuring. It is mostly a list of liars, they say, which is to be expected at a funeral. But four names are lying about *why* they're coming — two in red, two in white. "I'll know their faces in the Hall," they say. "Lies have a colour."`,
            effects: { flag: 'tainted_heir.poisoner_found' },
          },
        },
        {
          text: '(Sapien) Have {sp:sapien} rig the drive for a hot extraction.',
          req: { species: 'sapien' },
          then: {
            text: `{sp:sapien} spends the night elbow-deep in the engines, rerouting the FTL capacitor so that Half-Crown can jump from a cold start in under a minute. "It'll ruin the drive," they say cheerfully, wiping their hands. "Eventually. Worth it to see Corvane's face if we need it."`,
            effects: { flag: 'tainted_heir.extraction_rigged' },
          },
        },
        {
          text: "(Ione's physicians) Make sure Lirath's poisoners never reach the Hall.",
          req: { any: [{ flag: 'tainted_heir.ione_plan' }, { flag: 'tainted_heir.false_report' }] },
          then: {
            text: `You know the physicians' faces, and you know which door Ione expects. Two quiet hours with a borrowed shuttle and a very boring delay in Vassirin customs, and Lirath's poisoners will spend the funeral answering questions about their medical licences. Ione will know who did it. That is rather the point.`,
            effects: { flag: 'tainted_heir.poisoner_found', rep: { lirath: -1 } },
          },
        },
        {
          text: "(Korrin's friendship) Open the package that just docked from the Kingfisher.",
          req: { flag: 'tainted_heir.korrin_friend' },
          then: {
            text: `A Black Vein courier docks at midnight with a box and no explanation. Inside is an ident-spoofer of Korrin's own design and a card in her handwriting: *For the getaway. I never had one. — K.* Iolen turns the card over and over, then tucks it inside the mourning coat, over their heart.`,
            effects: { augment: 'false_transponder', flag: 'tainted_heir.extraction_rigged' },
          },
        },
        {
          text: "(Tilly's tags) Iolen finds Tilly's mother on the mourners' list.",
          req: { flag: 'tainted_heir.killed_ottilie' },
          then: {
            text: `Marta Strand-Vellis, released from the debtors' cells by the Lord-Regent's grace, will attend in red. Iolen sits with Tilly's flight tags in their lap for an hour, then writes a letter — *I'm sorry. She was the best of us. It was my fault* — and sends it with the tags. Whatever happens tomorrow, Marta will be in the room.`,
            effects: { counter: { 'tainted_heir.trust': 1 } },
          },
        },
        {
          text: 'Just talk. Let the crew have one night.',
          then: {
            text: `You open the last good bottle. Juno tells the story of the missile Tilly shot down with a sidearm, which gets bigger every time it's told. Iolen laughs until they have to sit on the floor. Nobody plans anything. In the morning everyone is a little slower and a great deal steadier.`,
            effects: { counter: { 'tainted_heir.trust': 1 } },
          },
        },
      ],
    },
    {
      id: 'tainted_heir.tilly',
      title: 'Tilly',
      speaker: TILLY,
      text: `A Vellis honour-guard cutter flies alongside you for three jumps without firing, which is so unusual that Juno checks the weapons board twice. Then it hails.

It's Tilly, in Vellis red, with honour-guard silver at her collar. "Mother's out," she says. "Corvane released all the debtors as a mourning gift. Very generous. Very public." She glances over her shoulder. "I'm on the guard detail for the Hall tomorrow. The red door. Corvane's people have a snatch team in the organ loft and a cutter on the roof, and I have the keys to both."

She looks straight at Iolen. "I sold you once. I won't do it twice. Tell me what you need."`,
      choices: [
        {
          text: "Ask her to lock the snatch team in the organ loft.",
          then: {
            text: `"Done," Tilly says. "They'll spend the funeral locked in with the organ. It's an awful organ." She hesitates. "Io — whatever you choose in there, choose it. Don't let them choose for you." The cutter peels away toward the Vellis shore before Iolen can answer.`,
            effects: { flag: 'tainted_heir.hall_scouted', counter: { 'tainted_heir.trust': 1 } },
          },
        },
        {
          text: 'Ask her for the guard rota, the door codes and the Lance frequencies.',
          then: {
            text: `Tilly sends it all: the rota, the door codes, the frequency the Lance uses to call its ships down from orbit. It is treason under four separate Vellis statutes. "Mother says hello," she adds. "Mother says you were always too skinny." Penumbra files the codes with something like admiration.`,
            effects: { flag: 'tainted_heir.extraction_rigged', reveal: 'map' },
          },
        },
        {
          text: 'Tell her to stay out of it. She has her mother back.',
          then: {
            text: `Tilly opens her mouth to argue, then closes it. "All right," she says. "All right. But I'll be at the red door tomorrow. If it goes bad, I'll be the one standing in the way." She cuts the channel before Iolen can say anything stupid and kind.`,
            effects: { counter: { 'tainted_heir.trust': 1 }, hull: 3 },
          },
        },
      ],
    },
    {
      id: 'tainted_heir.funeral',
      title: 'The Funeral',
      speaker: IOLEN,
      text: `The Hall of Two Doors is cold, beautiful and full. Vellis on the left in red and gold; Lirath on the right in white and indigo; and between them, under the glass dome, Lady Amaris Vellis on a bier strewn with both colours of flowers, which somebody must have negotiated for weeks.

Corvane stands at the red door. Ione stands at the white. Overhead, in orbit, two fleets watch two doors.

There is no third door. Every Vassiri knows what it means when an heir walks through one. Iolen stands on the threshold in their sharp black coat, both colours of ink showing at the collar, and turns to you.

"Captain," they say, very quietly. "Which way?"`,
      choices: [
        {
          text: 'The white door. Lirath.',
          then: {
            text: `Iolen walks through the white door. The Lirath side of the Hall breathes out; the Vellis side goes silent, then loud. Ione takes Iolen's hand as if catching something falling. Corvane is already gone, and in orbit the Vellis ships are breaking formation and turning their guns on the Hall's sky.`,
            effects: { flag: 'tainted_heir.side_lirath', rep: { lirath: 3, vellis: -3 } },
            fight: { faction: 'vellis', template: 'cruiser', strength: 3, name: 'Unshared' },
            win: lirathWin,
          },
        },
        {
          text: 'The red door. Vellis.',
          then: {
            text: `Iolen walks through the red door, and the Vellis side of the Hall roars. Corvane embraces them in front of everyone, rough and tearful. Across the bier, Ione Lirath simply turns and walks out without a word. In orbit, white ships are already decloaking around Half-Crown.`,
            effects: { flag: 'tainted_heir.side_vellis', rep: { vellis: 3, lirath: -3 } },
            fight: { faction: 'lirath', template: 'cruiser', strength: 3, name: 'Indigo Silence' },
            win: vellisWin,
          },
        },
        {
          text: 'Neither door. Have Iolen stand at the bier and speak for their mother.',
          req: RECONCILE_EARNED,
          show: true,
          then: {
            text: `Iolen walks to the bier instead, between the doors, and speaks: the letters, the Consilium registration, a mother who chose the one day both houses would have to stand in one room. "I'm not the thing that broke the Compact," Iolen says. "I'm the thing it was *for*." After a long time, Ione crosses the floor. Corvane does not. His escort in orbit opens fire.`,
            effects: { flag: 'tainted_heir.reconcile', rep: { lirath: 2, vellis: 1 } },
            fight: { faction: 'vellis', template: 'cruiser', strength: 3, name: 'Red Petition' },
            win: reconcileWin,
          },
        },
        {
          text: '(Yssari) Have {sp:yssari} name every liar in the room, aloud.',
          req: { species: 'yssari' },
          then: {
            text: `{sp:yssari} walks to the bier, lights up like a lantern, and begins. The Vellis champion's knife. The Lirath physicians' vials. A cousin's forged will. Lie after lie, red and white alike, until both houses stand exposed and ashamed together over Amaris's body. Into that silence Iolen says, "Now we can talk." Corvane's escort opens fire anyway.`,
            effects: { flag: 'tainted_heir.reconcile', rep: { lirath: 1, vellis: 1 } },
            fight: { faction: 'vellis', template: 'cruiser', strength: 2, name: 'Red Petition' },
            win: reconcileWin,
          },
        },
        {
          text: 'Make them listen anyway, with nothing but the truth.',
          random: [
            {
              weight: 1,
              text: `Iolen walks to the bier and talks about their mother — not the heir, not the Compact, just Amaris, who sewed and complained and wrote every week. It shouldn't work. Somehow, in a Hall full of people who loved her, it does. Ione crosses the floor. Corvane does not. His escort in orbit opens fire.`,
              effects: { flag: 'tainted_heir.reconcile', rep: { lirath: 1 } },
              fight: { faction: 'vellis', template: 'cruiser', strength: 3, name: 'Red Petition' },
              win: reconcileWin,
            },
            {
              weight: 2,
              text: `Iolen walks to the bier and begins to speak, and both houses drown them out: Corvane's herald, Ione's physicians, a cousin screaming *abomination* from the gallery. Being sincere was never going to be enough. In orbit, both fleets open fire on anything near the Hall, including you.`,
              effects: { flag: 'tainted_heir.funeral_failed', rep: { lirath: -1, vellis: -1 } },
              fight: { faction: 'vellis', template: 'cruiser', strength: 3, name: 'The Older Line' },
              win: {
                text: `You punch out of the crossfire with Half-Crown's hull screaming. Behind you, both fleets are firing at each other over the Hall of Two Doors. Iolen sits in the co-pilot's chair with their mother's flowers still crushed in one fist. "I tried," they say. "Write that down somewhere. I tried."`,
                effects: { loot: 'mid' },
              },
            },
          ],
        },
        {
          text: '(Ombrel) Have {sp:ombrel} walk Iolen out through the wall — and let both houses think they died.',
          req: { species: 'ombrel' },
          then: {
            text: `{sp:ombrel} takes Iolen's hand and walks them backwards into the wall. A smoke charge, a scream, a body-shaped bundle under a coat stuffed with ration packs, and by the time the guards reach it, half the Hall believes the heir was murdered by the other half. Corvane, who has never believed anything in his life, sends a gunship after Half-Crown anyway.`,
            effects: { flag: 'tainted_heir.renounce' },
            fight: { faction: 'vellis', template: 'gunship', strength: 1, name: 'The Older Line', surrender: true },
            win: {
              text: `The gunship falls behind, crippled. Half the planet is mourning the heir; the other half is blaming the opposite shore. Iolen watches the news feeds with horror and some professional admiration. "Two funerals in one day," they say. "Mother would have hated the catering."`,
              effects: { loot: 'mid' },
            },
          },
        },
        {
          text: '(Hidden way out) Walk Iolen out the way your crew prepared, and cold-jump.',
          req: { any: [{ flag: 'tainted_heir.hall_scouted' }, { flag: 'tainted_heir.extraction_rigged' }] },
          then: {
            text: `Iolen bows to the bier, bows to both doors, and walks out through neither, down the passage your crew prepared last night. Half-Crown is already warm. The drive screams as it jumps from a cold start. Only one Vellis ship is quick enough to follow, and it arrives alone.`,
            effects: { flag: 'tainted_heir.renounce' },
            fight: { faction: 'vellis', template: 'gunship', strength: 1, name: 'The Older Line', flee: true },
            win: renounceWin,
          },
        },
        {
          text: 'No door at all. Turn around and walk out.',
          then: {
            text: `"No," says Iolen, to nobody in particular, and turns around, and walks back up the aisle the way they came in, and keeps walking. It takes both houses six full seconds to understand that they have just been refused in public. Then everyone in orbit opens fire on Half-Crown at once.`,
            effects: { flag: 'tainted_heir.renounce' },
            fight: { faction: 'vellis', template: 'cruiser', strength: 3, name: 'The Older Line', surrender: true },
            win: renounceWin,
          },
        },
      ],
    },
    {
      id: 'tainted_heir.empty_bier',
      title: 'Two Biers',
      text: `There are two biers in the Hall of Two Doors now. Lady Amaris Vellis lies under the glass dome; beside her, because you insisted, lies the heir she died to bring home, in a sharp black coat, both colours of ink showing at the collar.

Neither house knows what to do. Their whole war was a claim on a living person. Corvane stands at the red door with his fists clenched. Ione stands at the white with her eyes closed. In orbit, two fleets watch two doors and wait for an order nobody wants to give.

Somebody has to decide where Iolen rests. On Vassirin, that decides everything else.`,
      choices: [
        {
          text: 'Give Iolen to Lirath, to lie beside their father.',
          then: {
            text: `Ione's people lift the bier with terrible gentleness and carry it out through the white door. The Lirath side of the Hall weeps. The Vellis side calls it theft, then calls it war, and in orbit the red fleet turns its guns on whoever is nearest. That is you.`,
            effects: { flag: 'tainted_heir.side_lirath', rep: { lirath: 3, vellis: -3 } },
            fight: { faction: 'vellis', template: 'cruiser', strength: 2, name: 'Unshared' },
            win: lirathWin,
          },
        },
        {
          text: 'Give Iolen to Vellis, to lie beside their mother.',
          then: {
            text: `Corvane carries the bier himself, out through the red door, and nobody dares help him. The Vellis side of the Hall roars its grief. Ione Lirath opens her eyes, looks at you for one long second, and leaves. In orbit, white ships begin to decloak.`,
            effects: { flag: 'tainted_heir.side_vellis', rep: { vellis: 3, lirath: -3 } },
            fight: { faction: 'lirath', template: 'cruiser', strength: 2, name: 'Indigo Silence' },
            win: vellisWin,
          },
        },
        {
          text: 'Lay Iolen beside both of them, and make both houses carry the bier together.',
          req: RECONCILE_EARNED,
          show: true,
          then: {
            text: `You tell them what Iolen would have said: the letters, the registration, the mother who chose this day. Then you ask for six bearers, three red and three white. Ione sends hers first. Corvane refuses, and walks out, and in orbit his escort opens fire on the Hall's sky.`,
            effects: { flag: 'tainted_heir.reconcile', rep: { lirath: 2, vellis: 1 } },
            fight: { faction: 'vellis', template: 'cruiser', strength: 3, name: 'Red Petition' },
            win: reconcileWin,
          },
        },
        {
          text: "Take Iolen back. They're nobody's. Bury them among the stars.",
          then: {
            text: `You have the bier carried back aboard Half-Crown through neither door. Both houses watch you do it with the same expression, which is the first thing they have shared in forty years. Then, as you break orbit, everyone remembers they are supposed to be furious.`,
            effects: { flag: 'tainted_heir.renounce' },
            fight: { faction: 'vellis', template: 'gunship', strength: 2, name: 'The Older Line', surrender: true },
            win: renounceWin,
          },
        },
      ],
    },

    // ───────────── Sector 8 — Vassirin: the Twinned Seat ─────────────
    {
      id: 'tainted_heir.morning_after',
      title: 'The Morning After',
      speaker: IOLEN,
      text: `Vassirin's dawn comes up red on one shore and white on the other, as it always has, and for the first time in forty years both shores are waiting to hear what one person will do next.

The Twinned Seat — two thrones cut from one block of stone — stands empty in the palace on the meridian. Whoever holds it by nightfall holds Vassirin. Every channel on Half-Crown is full: heralds, physicians, cousins, generals, an Assembly envoy, a poet.

Iolen sits in the galley with a cup of tea they haven't touched. "Whatever happened yesterday," they say, "today's the bill. Let's see what we owe."`,
      choices: [
        ...morningScouring('lirath'),
        ...morningScouring('vellis'),
        {
          text: 'Help both courts draft the terms of a regency.',
          req: { flag: 'tainted_heir.reconcile' },
          then: {
            text: `It takes all morning and most of the tea on Vassirin. Red clerks and white clerks argue over every comma while Iolen sits between them making terrible jokes until both sides laugh at the same one. By noon there is a draft with two seals on it. Corvane's seal is not one of them.`,
            effects: { rep: { vellis: 1, lirath: 1 }, counter: { 'tainted_heir.trust': 1 } },
          },
        },
        {
          text: '(The registry seal) Lay the Consilium seal on the draft.',
          req: { flag: ['tainted_heir.reconcile', 'tainted_heir.registry'] },
          then: {
            text: `The Consilium notary's seal goes down on the draft with a small, dry click, and every clerk in the room stops arguing. It is the oldest legal fact on Vassirin that nobody knew: the heir's parents were lawfully married under the Compact itself. Half the Older Line's lawyers resign before lunch. The other half start drafting.`,
            effects: { rep: { vellis: 1, lirath: 2 }, hull: 3 },
          },
        },
        {
          text: '(Aldric lives) Ask Ser Aldric to speak to the Vellis reformers.',
          req: { flag: ['tainted_heir.reconcile', 'tainted_heir.spared_aldric'] },
          then: {
            text: `The man who killed Sereth Lirath stands up in the Vellis court, sixty years old and shaking, and says: "The heir spared me before both courts. I have no other honour left. I will spend it here." Half the Older Line's captains follow him out of Corvane's hall. Scarlet Claim will fly short-handed tonight.`,
            effects: { rep: { vellis: 2 }, hull: 5 },
          },
        },
        {
          text: '(The Bureau deal) Let the Consilium envoy witness the regency.',
          req: { flag: ['tainted_heir.reconcile', 'tainted_heir.bureau_deal'] },
          then: {
            text: `The Plenary courier arrives with the registry seal and a very large escort, exactly as promised. The Consilium witnesses the regency draft with great ceremony, and Vassirin's ports quietly close to Concordat money. Somewhere in the core, a man with a forgettable face writes *satisfactory* in a file. You try not to think about the price.`,
            effects: { rep: { consilium: 2 }, loot: 'mid' },
          },
        },
        {
          text: 'Lie low on a moon and patch the ship before anyone finds you.',
          req: { flag: 'tainted_heir.renounce' },
          then: {
            text: `You put Half-Crown down in a crater on one of Vassirin's small moons and spend the day patching her under camouflage netting. Iolen works alongside you, badly, cheerfully, wearing long sleeves. "Practice," they explain. "For the pumps." The sky above is full of red and white ships, all looking for a heir.`,
            effects: { hull: 8 },
          },
        },
        {
          text: 'No time for terms. Get the ship ready.',
          then: {
            text: `You turn off every channel but the tactical one and spend the day on the guns. Iolen helps, quietly, with their sleeves rolled up and both colours showing. Whatever Vassirin owes, it is going to be collected in orbit, by whoever is still flying at dusk.`,
            effects: { hull: 4, missiles: 2 },
          },
        },
      ],
    },
    {
      id: 'tainted_heir.throne_room',
      title: 'The Twinned Seat',
      text: `Whatever happened in the Hall, every road on Vassirin ends at the palace on the meridian, where the Twinned Seat stands empty: two thrones cut from one block of black stone, facing the same way, close enough for their occupants to hold hands. It was built for a marriage. It has hosted a war.

Every feed on the planet is showing it. Every feed is waiting.

Then every alarm on Half-Crown goes off at once. A flagship is coming up out of the planet's shadow with its gun-ports open, and its captain has not come to talk. Whoever survives the next hour decides who sits in those chairs — or whether anyone does.`,
      choices: [
        {
          text: "(Veil) You renounced. Slip away under the Veil while every eye is on the palace.",
          req: { flag: 'tainted_heir.renounce', system: 'cloaking', crewNamed: 'Iolen' },
          then: {
            text: `The Veil closes over Half-Crown like a hand over a candle. You drift out of Vassirin's orbit past a flagship searching every quadrant but the right one. Iolen watches the Twinned Seat on the feed until the signal fades. "Somebody else's chairs now," they say, and switch it off.`,
            end: 'renunciation',
          },
        },
        {
          text: '(Iolen wants out) Let Iolen walk away from both chairs, now.',
          blue: false,
          req: { flag: 'tainted_heir.wants_out', notFlag: 'tainted_heir.renounce', crewNamed: 'Iolen' },
          then: {
            text: `Iolen looks at the feed for a long time. Then they open a channel to both shores and say, simply: "No." They don't explain. They don't wait for an answer. You jump before the flagship can bring its guns to bear, and behind you, two houses discover the heir has finally refused in a way they can't argue with.`,
            effects: { flag: 'tainted_heir.renounce', unflag: ['tainted_heir.side_lirath', 'tainted_heir.side_vellis', 'tainted_heir.reconcile'] },
            end: 'renunciation',
          },
        },
        {
          text: "(Corvane's grief) Appeal to Amaris's brother, one last time.",
          blue: false,
          req: { flag: ['tainted_heir.reconcile', 'tainted_heir.corvane_moved'], crewNamed: 'Iolen' },
          random: [
            {
              weight: 1,
              text: `Iolen hails Scarlet Claim and says only: "Uncle. She would have hated this." The silence goes on so long you think the channel has dropped. Then Scarlet Claim's gun-ports close, one by one. "She always did get the last word," Corvane says, and turns his ship for the Vellis shore. He doesn't come down to the palace.`,
              end: 'whole_crown',
            },
            {
              weight: 2,
              text: `Iolen hails Scarlet Claim and talks about Amaris until their voice gives out. Corvane listens to every word. "I loved her," he says at last. "I'm still right." The gun-ports stay open. It was worth saying. It was never going to be enough.`,
            },
          ],
        },
        {
          text: "(Ione's memory) Hail Ione as Sereth's child.",
          blue: false,
          req: { flag: ['tainted_heir.side_vellis', 'tainted_heir.ione_softened'], crewNamed: 'Iolen' },
          random: [
            {
              weight: 1,
              text: `Iolen answers White Cipher in the childhood code: *Aunt. He wouldn't want this.* The cloaked ship hangs over the palace for a full minute, then turns and goes, without a shot, into whatever exile Lirath has been planning for itself all along. The Twinned Seat belongs to Vellis now.`,
              end: 'vellis_ascendant',
            },
            {
              weight: 2,
              text: `Iolen answers White Cipher in the childhood code: *Aunt. He wouldn't want this.* The reply is instant, in the same code: *He isn't here. I am.* Then the cloak drops, and every gun on the White Cipher is pointing at you.`,
            },
          ],
        },
        {
          text: '(Pushed) Give Iolen the helm.',
          blue: false,
          req: { flag: 'tainted_heir.pushed', crewNamed: 'Iolen' },
          then: {
            text: `Iolen takes the helm without a word, cold and clear, the blade you sharpened before the funeral. They plot an attack vector that makes {crew} swear out loud, and they don't look at you once. Whatever it cost, the Tainted Heir is flying like the stories again.`,
            effects: { hull: 4 },
          },
        },
        {
          text: '(Iolen came by choice) Ask Iolen, one last time, what they want.',
          blue: false,
          req: { any: [{ flag: 'tainted_heir.comforted' }, { flag: 'tainted_heir.iolen_chose' }], notFlag: 'tainted_heir.pushed', crewNamed: 'Iolen' },
          then: {
            text: `Iolen thinks about it properly, which is how you know they heard the question. "I want to see it through," they say. "Not for them. Not even for her. Because I came here on my own feet and I'd like to leave the same way." They take the co-pilot's chair and start calling the flagship's firing arcs before you ask.`,
            effects: { hull: 3, counter: { 'tainted_heir.trust': 1 } },
          },
        },
        {
          text: "(Ione's ring) Call the Lirath fleet to your side.",
          blue: false,
          req: { flag: ['tainted_heir.side_lirath', 'tainted_heir.lirath_offer'], crewNamed: 'Iolen' },
          then: {
            text: `Iolen turns the white ring on their finger and speaks one word of cipher into the channel. Ione's ships come out of their cloaks around Half-Crown, close enough to share repair crews. "A deal is a deal," the Spymistress says. "Even an unkind one." It is the first time anyone on Vassirin has kept a promise to the heir.`,
            effects: { hull: 6, missiles: 2 },
          },
        },
        {
          text: "(Corvane's ring) Call the Vellis fleet to your side.",
          blue: false,
          req: { flag: ['tainted_heir.side_vellis', 'tainted_heir.vellis_offer'], crewNamed: 'Iolen' },
          then: {
            text: `Iolen holds up the red ring to the camera, and the Vellis shore answers before they've finished speaking. Corvane's own repair tenders swarm Half-Crown's hull, welding as they come. "You came through the red door," the Lord-Regent says. "Vellis keeps its own." Iolen thanks him in a voice you've never heard them use.`,
            effects: { hull: 6, missiles: 2 },
          },
        },
        {
          text: '(You renounced) Broadcast the renunciation and stand your ground.',
          req: { flag: 'tainted_heir.renounce' },
          then: {
            text: `You put it on every channel: the heir refuses both houses, both doors and both chairs, and will not be fetched. Both shores receive it. One flagship decides that a refused claim is still a claim worth killing. Half-Crown turns to meet it, because the only way off Vassirin is through.`,
          },
        },
        {
          text: 'Battle stations.',
          then: {
            text: `There's nothing left to say that guns won't say louder. You sound general quarters, and the crew go to their stations without being told twice. Below, the Twinned Seat waits in its empty palace. Above, family is coming, and family on Vassirin has never once come to talk.`,
          },
        },
      ],
    },
  ],
  endings: [
    {
      id: 'the_empty_seat',
      title: 'The Empty Seat',
      req: { not: { crewNamed: 'Iolen' } },
      tone: 'dark',
      text: [
        `They buried Iolen Vellis-Lirath on Vassirin in the end, after the guns in orbit went quiet — not because anyone had won, but because there was nothing left in the sky worth shooting. Both houses sent flowers. Both houses sent guards to make sure the other house's flowers were not poisoned. It was, everyone agreed, a very Vassiri funeral.`,
        `Without the heir, the war lost its shape. For forty years it had been a claim on a living person, a tug-of-war over a single rope. Now there was no rope, and two families stood in the cold holding nothing, discovering that they had never really known how to stop. The duels went on. They simply stopped pretending to be about anything.`,
        `You left Vassirin with Half-Crown and whatever was left of her crew. The ship flies strangely now. Iolen's settings are still in the helm; their jokes are still scratched into the bulkheads; there is a chair in the galley that nobody sits in. Once a year, on the day of the funeral, somebody leaves a cup of tea beside it, and nobody admits to having done it.`,
      ],
    },
    {
      id: 'renunciation',
      title: 'Nobody’s Heir',
      req: { flag: 'tainted_heir.renounce' },
      tone: 'bittersweet',
      meta: ['tainted_heir.renunciation'],
      text: [
        `The fourth renunciation stuck, because this time there was nobody standing in front of the houses to refuse it. Iolen Vellis-Lirath walked out of Vassirin's story the way they had walked out of the Hall of Two Doors — through no door at all — and left both courts shouting at an empty threshold.`,
        `Vassirin did not find peace. It found something stranger: two families who had spent forty years fighting over one person, suddenly obliged to look at each other instead. The reform factions on both shores began, warily, to meet in rented rooms. Corvane's loyalists called it treason. Ione's ciphers called it inevitable. Nobody called it finished.`,
        `Iolen fixes pumps now, on a haven at the edge of everything, under a name that has no colour in it. They were bad at it for a year and are now very good. They wear long sleeves. Every so often a red ship or a white ship passes through, and its crew look for the heir in every face, and never once look at the person elbow-deep in the reclamation plant.`,
        `A letter reaches you every few months, through channels Penumbra would approve of. The letters are funny and sad and badly spelled on purpose. The last one ends: *I am nobody's reason for anything. It is the best thing anyone ever did for me. Thank you for taking me home, Captain — and then for taking me away again.*`,
      ],
    },
    {
      id: 'whole_crown',
      title: 'The Whole Crown',
      req: { flag: 'tainted_heir.reconcile' },
      tone: 'triumph',
      meta: ['tainted_heir.whole_crown'],
      text: [
        `Corvane Vellis never sat in either chair. When the guns over the palace fell silent, Vassirin's two courts found themselves in the throne room at dusk, the Twinned Seat between them and the heir standing on the step below it, both colours of ink showing, refusing to sit down. "Not yet," Iolen said. "Not like this. Write it properly first."`,
        `They wrote it properly. The Regency of Two Doors took nine weeks to draft and four hundred pages to sign, with the Consilium's registration of a forty-year-old marriage entered as its first exhibit. Iolen Vellis-Lirath would hold the Twinned Seat for life and leave it to no heir. The Compact would end with them, replaced by a council in which red and white had to sit in the same room every week.`,
        `Duels were banned within the month, which nobody obeyed, and then within the year, which most did. The Glass House became a school. Amaris and Sereth's letters were published, all forty-one, in both court languages; on the white shore people wept at his jokes and on the red shore they wept at her stubbornness, and they slowly discovered it was the same weeping.`,
        `Iolen is a terrible regent in every way that matters to courtiers and a good one in every way that matters to everyone else. They are still funny. They are still a wreck. They sit on the step between the thrones more often than in them. Every week, without fail, a letter reaches Half-Crown, and every one begins the same way: *Captain. You will never believe what my family did today.*`,
      ],
    },
    {
      id: 'vellis_ascendant',
      title: 'Vellis Ascendant',
      req: { flag: 'tainted_heir.side_vellis' },
      tone: 'dark',
      meta: ['tainted_heir.vellis_ascendant'],
      text: [
        `House Lirath did not die over the palace. It went under: broken into a hundred quiet cells of codebreakers and widows, waiting, as Lirath always waits, for its turn. Vassirin had one crown at last, and it was red.`,
        `Corvane Vellis kept his word. The heir was named Vellis-alone before both courts, and whatever white ink remained was covered, by law, in public. The Lirath shore was occupied "for its own protection". The duels did stop — because there was only one house left to fight them, and Vellis does not duel itself.`,
        `Iolen is a good heir. That is the horror of it. They are brilliant at the work, kind to the servants and merciless in council, and they never, ever roll up their left sleeve. Corvane is grooming them for the throne with a fierce, bewildered love. Iolen lets him.`,
        `You leave Vassirin with a Vellis pardon, a Vellis medal and a standing invitation to court. On the last night, Iolen walks you to the dock and says, too lightly, "I'm finally the reason for something good, Captain. Peace." The Lirath shore is dark behind them. Neither of you looks at it.`,
      ],
    },
    {
      id: 'lirath_ascendant',
      title: 'Lirath Ascendant',
      req: { flag: 'tainted_heir.side_lirath' },
      tone: 'bittersweet',
      meta: ['tainted_heir.lirath_ascendant'],
      text: [
        `Scarlet Claim fell into the Vellis sea, and the Older Line fell with it. By morning the red beacons on the Vellis shore were going out one by one, replaced by white, as the White Cipher's people moved through the districts with lists that had been written years before.`,
        `Ione Lirath does not sit on the Twinned Seat; she does not need to. The heir does — one chair, the other draped in white cloth — and rules a Vassirin that is quiet, orderly and listened to. Nobody is shot in the street. Everybody is written down. The duels ended because the duellists could no longer find one another without Lirath knowing first.`,
        `Iolen turns out to be very good at it, which surprises everyone but Ione. They spend Lirath's ciphers on hospitals and pardons and the slow release of Vellis prisoners, a few at a time, under their aunt's nose — or with her permission; on Vassirin it is never possible to tell. Their red side is a scar now, or a sleeve, depending on who is asking.`,
        `Before you leave, Ione receives you in the white chamber, under the portrait of a laughing boy. "He would have hated this," she says. "He would have hated that it worked." Then she pays you very well, and makes sure you understand that she knows where you will be spending it.`,
      ],
    },
    {
      id: 'heir_survives',
      title: 'The Heir Survives',
      tone: 'bittersweet',
      text: [
        `Vassirin did not decide. The shooting over the palace stopped the way storms stop — not resolved, only spent — and both houses withdrew to their shores to count their dead and blame each other for them, which is what they had always done and what they knew how to do.`,
        `The heir was alive. That was the only fact both courts agreed on, and they agreed on it furiously. The bounties were reposted within the week, same number to the mark. The Twinned Seat stayed empty. Somebody began sweeping the dust off it every morning, just in case.`,
        `Iolen came back aboard Half-Crown looking a hundred years old and laughing like a child. "Well," they said. "I went to my mother's funeral. Nobody can say I didn't." Then they slept for two days.`,
        `You are still Iolen's captain. Some weeks they're better. Some weeks they sit at the helm without touching it. You fly where the bounties aren't, and you don't talk about Vassirin — except once, late, when Iolen says: "One day they'll get tired of it before I do." You hope so. You hope you're both there to see it.`,
      ],
    },
  ],
};


export default campaign;
