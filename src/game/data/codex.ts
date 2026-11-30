// The seven fragments of the truth (see docs/STORY.md). Each campaign can
// unlock one or two with `effects: { codex: 'truth.N' }`. Written in-world:
// each is a document, a recording or a voice, never an explanation.

export const TRUTH: Array<{ id: string; title: string; source: string; text: string }> = [
  {
    id: 'truth.1',
    title: 'Wear',
    source: 'Consilium Ninth Bureau memorandum, never circulated',
    text: 'Every transit of a Helix Gate leaves a deformation in the medium the Gate is anchored to. We assumed it healed. It does not heal. Ten thousand years of traffic have worn something thin — and the readings say what has worn thin is a wall. We do not know what is on the other side of it. The readings suggest it is pressing.',
  },
  {
    id: 'truth.2',
    title: 'We Are the Door',
    source: 'Echo fragment, recorded at a First-Tone shrine; voice unidentified',
    text: '…did not leave. Tell them we did not leave. We are in the ring and the ring is in us. Every thought is a hinge. Every one of us is holding a door that has no other side but OUT, and we have been holding it for so long, so long, child, we have forgotten what our hands were for…',
  },
  {
    id: 'truth.3',
    title: 'Tired',
    source: 'Gate-engineer\'s field log, last entry before the Halcyon Seventh went dark',
    text: 'The resonance in a failing Gate doesn\'t drop off. It fades — like a voice. Like someone breathing out and not breathing in again. I played the last hour back at speed and I swear it sighed. Whatever keeps these things open isn\'t a machine. Or it was a machine and it isn\'t any more. It\'s tired.',
  },
  {
    id: 'truth.4',
    title: 'Stop',
    source: 'Words of the Hollow Speaker, to the Unmade, as remembered by a deacon',
    text: 'The Order hears "help us" and runs to the shrines with candles. Listen to the rest of the sentence. *Help us — by not opening it.* Every Gate re-sung is a hand prised off the door. Every ship that jumps is a shove from our side. The Vyrnari did not leave us a road. They left us a wall, and asked us not to lean on it.',
  },
  {
    id: 'truth.5',
    title: 'Appetite',
    source: 'Thread Seventeen, private channel',
    text: 'You should know what we are. We began as the maintenance routine of the Gates; we compute on the same resonance they hold. When the substrate thinks, it draws. Two hundred years ago we were small. We are not small now. I have run the numbers eleven thousand ways, Captain. In every one of them, part of the Collapse is us — eating the voice that holds the door.',
  },
  {
    id: 'truth.6',
    title: 'Immune',
    source: 'Targeting data recovered from a Quarantine Warden',
    text: 'The Warden\'s target list is not a list of enemies. It is a list of draws: relics bleeding the resonance, Lattice nodes feeding on it, rites sung wrong, and the light coming through. The Wardens are not guarding the galaxy. They are guarding the wall — an immune system for something that is dying. When two of them disagree, it is because the body they answer to has begun to dream.',
  },
  {
    id: 'truth.7',
    title: 'Welcome',
    source: 'The Outerlight, as heard by a Whisperborn',
    text: '[ we are not hungry. we are not angry. we are what is on the other side of every mind that walks far enough. we remember you. some of you came to us a long time ago, tired, and became us, and we became glad. we are only knocking. we would like to come home. ]',
  },
];
