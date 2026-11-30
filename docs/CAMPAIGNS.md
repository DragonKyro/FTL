# Campaigns — one per ship

Outlines for the thirteen campaigns. Each becomes
`src/game/data/campaigns/<id>.ts`. Writers expand each sector's beat into
one or more events with real choices, blue options, fights and branches.
Outlines are a floor, not a cage: add beats, side branches and callbacks,
but keep the premise, cast, finale bosses and ending ids.

Every campaign: 8 sectors, **12–20 beat events** (plus branch/sub events),
at least **3 endings + a fallback**, at least **8 blue options**, a
**mid-campaign set-piece fight** (named ship, strength +2/+3), crew who
**react** to the big choices (some can quit or die), and 1–2 truth
fragments (`codex: 'truth.N'`, see [STORY.md](STORY.md)).

---

## 1. `last_dispatch` — The Last Dispatch
**Ship** `wayfarer` · **Faction** consilium · **Difficulty** 2 · **Truth** 1, 3
**Crew** Tavi Marsh (Sapien, first officer, he/him), Kiln (Drevant engineer), Ishimel (Yssari pilot).
**Rules** startRep consilium +2, concordat −2.

Colony *Meren's Rest* went dark eleven days ago. Its relay's last act was to
push one sealed dispatch onto the Wayfarer: proof that the Consilium
Admiralty *knew* Meren's Rest's Gate was failing and quietly struck it from
the evacuation list (a "triage roster"). You are carrying evidence of a
betrayal to the Consilium Assembly. Everybody wants it: the Concordat (war
propaganda), the Admiralty (buried), the Black Vein (to sell), the Choral
Order (there is a Vyrnari voice in the static).

1. *consilium_rim* — **The Dispatch** (near): the dying relay; listen or keep it sealed. **Patrol Request** (exit): a Consilium cutter asks for the dispatch "for safekeeping" — bluff (Yssari sees the lie), comply with a decoy (Drevant forges one), run, or fight.
2. *consilium_rim or concordat_front* — **Meren's Children** (mid): a refugee convoy from the dark colony; Tavi's sister is aboard one ship. Escort (costly detour) or keep going.
3. *concordat_front* — **The Marshal's Offer** (exit): Marshal Idris Vey hails personally — sanctuary and an escort if you broadcast from Concordat space. Accept (`last_dispatch.vey_deal`) or refuse. Vey tells the Brannoc story; he is sincere.
4. *choral_reach or blackvein_veins* — **The Voice in the Static** (Choral: decode the Vyrnari fragment → truth.1) or **Korrin's Bid** (Black Vein: a fortune for the dispatch; Korrin is charming).
5. *gate_nexus* — **A Gate Dies** (mid): you watch a Gate fail live; a Gate engineer explains what she measured (truth.3). Rescue the station crew or not. Outerlight glimpse.
6. *consilium_core* — **Admiral Osei** (exit): Osei meets you off the books. She voted against the roster and lost. Give her the dispatch to force an evacuation vote quietly (`last_dispatch.osei`), or insist on publishing.
7. *concordat_front* — **The Offensive**: the Throne of Ash moves on the core. If `vey_deal`, Vey demands the broadcast now — comply (`last_dispatch.broadcast_concordat`) or betray him. Set piece: break through the Concordat line.
8. *consilium_core* — **The Assembly** approach. Finale.

**Finale** bosses: `unanimous` if `broadcast_concordat` (the Consilium tries to stop you); else `throne_of_ash`.
**Endings** `open_record` (published to the Assembly; reform, pain — triumph), `quiet_vote` (Osei's evacuation, secret kept — bittersweet), `iron_broadcast` (the Concordat's war, won with your evidence — dark), fallback `delivered`.

## 2. `seven_tones` — The Seven Tones
**Ship** `antiphon` · **Faction** choral · **Difficulty** 2 · **Truth** 2, 4
**Crew** Cantor Ilse (Choir, she/her, the voice), Aurel (Halene), Calla (Seren).
**Rules** hunters unmade; startRep choral +3, unmade −6.

First-Speaker Anselm Vauré's commission: re-consecrate the Seven First-Tone
Shrines, in order, and the Gates will heal. The Order did not tell you that
each shrine is re-sung by *binding a living voice into it*.

1. *choral_reach* — **The Commission** (near). **Vesperine** (exit): the Unmade are bombing the shrine (the ship is named *Cinder-Crown*) — defend it.
2. *choral_reach or creche_worlds* — **The Derelict Shrine**: a Whisperborn child hides aboard a derelict; recruit (`seven_tones.whisperborn`) or evacuate them to the Order.
3. *verge_tollway* — **Shrine of Tolls**: a Verge station sits on Shrine III. Bribe, sneak (Veil/Ombrel), or fight.
4. *creche_worlds* — **The Elder's Map**: the elder gives the next four shrines. Cantor Ilse has grown faint since Vesperine — the cost becomes clear (`seven_tones.cost_known`, truth.2 "we are the door").
5. *unmade_dark* — **The Hollow Speaker's Call**: she offers proof the shrines are a mistake. Listen (truth.4, `seven_tones.heard_speaker`) or cut the channel. Shrines IV–V.
6. *warden_quarantine* — **Shrine VI**: Wardens wake. Who sings this one? (Ilse, the Whisperborn, Calla, or a volunteer from a pilgrim ship.)
7. *gate_nexus* — **The Order Splits**: Anselm orders the last shrine sung by force, using captive Unmade as voices. Obey (`seven_tones.obeyed`) or side with the dissenting choir (`seven_tones.chorus`).
8. *choral_reach* — Shrine VII. preEvent **The Seventh Shrine**: who sings; or refuse (`end`).

**Finale** `warden_prime` (fallback).
**Endings** `seventh_tone` (Ilse sings; the Gates steady; Ilse is gone — bittersweet), `chorus` (many voices share the binding — triumph), `silence_chosen` (refused, narrative end — strange), fallback `pilgrims_return`.

## 3. `the_ledger` — The Ledger
**Ship** `yokebreaker` · **Faction** mhirsa · **Difficulty** 3
**Crew** Ankarr (Mhirsa veteran, she/her), Tarsa, Dovik (Mhirsa), Bram Halloway (Sapien, Ankarr's oldest friend, he/him).
**Rules** hunters andrachen; startRep mhirsa +3, andrachen −10.

A ledger fragment names Breeder-Station Nine-Below and Senior Auditor
Ostrel Andrachen. The Compact wants the station found. Ankarr wants the
truth. Bram's family firm will turn out to have been an Andrachen front.

1. *mhirsa_marches* — **Oath at Freehold** (near): the memorial; the oath. **First Breadcrumb** (exit).
2. *andrachen_shadow* — **The Clearing-Station**: raid a front company (Transpad blue option); recover the ledger.
3. *blackvein_veins* — **Korrin's Price**: Korrin Vell sells Nine-Below's location — for scrap, or a future favour (`the_ledger.owe_korrin`).
4. *andrachen_shadow* — **Halloway & Daughters**: Bram's family name in the ledger. Defend him, exile him (`loseCrew`), or let him choose. Crew react.
5. *mhirsa_marches* — **Nine-Below** (exit) — set piece. Bred children aboard *and* civilian Andrachen staff. Free and hand the staff to Compact justice; free and evacuate the staff (`the_ledger.mercy`); or burn it all (`the_ledger.burned`).
6. *consilium_rim* — **The Compact Council**: hardliners want Nine-Below's breeding tech for Mhirsa soldiers. Hand it over (`the_ledger.gave_tech`) or destroy it.
7. *andrachen_shadow or verge_tollway* — **The Auditor's Trail**: Verge bribes skip fights (`the_ledger.verge_complicit`). If `owe_korrin`, Korrin collects.
8. *andrachen_shadow* — preEvent **Ostrel's Offer**: the complete ledger for his life (accept → `end: complete_ledger`), or fight.

**Finale** `gilded_mercy`.
**Endings** `complete_ledger` (spared; the whole network dismantled; Mhirsa fury — bittersweet), `never_again` (triumph), `fire_answers_fire` (`burned` or `gave_tech` — dark), fallback `the_hunt_ends`.

## 4. `five_gardens` — The Five Gardens
**Ship** `seedvessel` · **Faction** verdantis · **Difficulty** 3 · **Truth** 2
**Crew** Pellrun-Who-Remembers (Loam), Quartz-Who-Waits (Ferran), Ember-Hand (Drevant).
**Rules** bannedSpecies spliced, hollow; bannedTags cybernetic, lattice; startRep verdantis +3, splice −3.

Boughspeaker Thale sends the Seedvessel to gather the first-seed of each
Crèche World and grow a new Living Hull. Vashti Rel's *Grand Suture* is
harvesting the same worlds' genomes to sell. Thale's hardliners want to
burn the Splice Halls in answer. Purity is tested by mercy.

1. *verdantis_gardens* (Pellrun-Yth) — **The Vow** (near); **First Seed** (exit).
2. *creche_worlds* (Vol-Karran) — **Heavy World**: a high-gravity orbital rescue; recruit a Ferran pilgrim.
3. *creche_worlds* (Tholai) — **The Binding Rite**: an Yssari rite; fire weapons aboard offend; harvesters strike mid-rite.
4. *creche_worlds* (Inrith) — **The Vor Graft**: a Pulsar-Drowned Vor offers a radiation graft — "restoration, not change"? Accept (`five_gardens.graft`) or refuse.
5. *splice_halls* — **Harvest Victims**: Grand Suture's leftovers — a Spliced child who will die without a graft-stabiliser. Saving them breaks the vow (`five_gardens.saved_child`, child joins as Spliced crew despite the ban).
6. *creche_worlds* (Sothan-Vell) — **The Garden Archive**: Drevant elders show a Vyrnari archive: the uplift species were made to be *heirs to the door* (truth.2).
7. *verdantis_gardens* — **Thale's Fleet**: join the purge of the Splice Halls (`five_gardens.joined_purge`) or oppose Thale (`five_gardens.opposed_thale`). Set piece.
8. *creche_worlds* (Pellrun) — the return.

**Finale** `root_of_silence` if `opposed_thale`; else `grand_suture`.
**Endings** `unpruned` (vow kept, Vashti stopped — triumph), `grafted_garden` (`saved_child` or `graft` — a new, kinder Verdantis branch — bittersweet), `root_and_ash` (`joined_purge` — dark), fallback `seed_returns`.

## 5. `great_graft` — The Great Graft
**Ship** `patchwork` · **Faction** splice · **Difficulty** 3 · **Truth** 7
**Crew** Mosaic (Spliced, lead surgeon, they/them), Suture, Quilt (Spliced).
**Rules** hunters verdantis; startRep splice +3, verdantis −5.

The Great Graft: a body that can survive the Outerlight's touch. The Halls
need eight samples from across the galaxy. Vashti Rel — Mosaic's old mentor
— has the missing research, and bought some of her "stock" at Nine-Below.
Thale's purifier-ark is coming to burn the Halls.

1. *splice_halls* — **The Hall of Open Doors** (near): the graft list. **First Sample** (exit).
2. *creche_worlds* — **Ferran Lattice**: a sample freely given, or taken.
3. *blackvein_veins* — **Cheap Samples**: Black Vein samples from unwilling donors (`great_graft.tainted`) or refuse.
4. *splice_halls* — **The Mob**: Verdantis zealots attack a Hall: lethal or non-lethal defence.
5. *andrachen_shadow* — **Vashti**: she offers her research if you join her (`great_graft.joined_vashti`); or steal it (`great_graft.stole_research`); or walk away.
6. *outerlight_rift* — **The Trial**: a volunteer exposed to the Outerlight; Mosaic insists on going. What comes back (truth.7).
7. *splice_halls* — **The Purifier Comes**: evacuate or hold the Halls. Set piece.
8. *splice_halls* — the last defence.

**Finale** `grand_suture` if `stole_research` (Vashti wants it back); else `root_of_silence`.
**Endings** `becoming` (the graft works — strange), `consent` (tainted research destroyed, Halls reformed — bittersweet), `chimera` (`joined_vashti` — dark), fallback `the_halls_stand`.

## 6. `the_crucible` — The Crucible
**Ship** `iron_lance` · **Faction** concordat · **Difficulty** 4 · **Truth** 1
**Crew** Sergeant Hask (Sapien true believer, he/him), Krrish (Karrukai), Meridian (Vor gunner), Brand (Cindral conscript).
**Rules** noFlee (fleeing sets `run.fled`; the Crucible requires it unset); startRep concordat +4, consilium −4.

Seven engagements without retreat earns a place in Marshal Vey's Iron
Crucible. Vey is your patron — and a grieving father. Midway you learn the
Brannoc Abandonment was not only the Consilium's doing: the Tribunal
*delayed* the evacuation to make Brannoc a martyr.

1. *brannoc_reach* — **Induction** (near): Vey's speech at the Brannoc memorial. **First Blood** (exit).
2. *concordat_front* — **The Karrukai Pack**: recruit a Karrukai shock-trooper (they ignore orders sometimes).
3. *consilium_rim* — **Conscription**: a rim colony refuses conscription. Enforce, negotiate, or look away (Hask and Brand disagree).
4. *concordat_front* — **The Pilgrim Ship**: a Choral pilgrim ship begs for help mid-battle. Helping risks the Crucible unless done cleverly (engines / piloting blue option).
5. *concordat_front* — **The Deserter**: capture (not kill) a deserter captain. She knows the truth about Brannoc (`the_crucible.knows`). Bureau notes in her files: every jump wears the Gates (truth.1).
6. *brannoc_reach* — **The Marshal's Daughter** (exit): tell Vey (`the_crucible.told_vey`), keep silent, or defect (`the_crucible.defected`).
7. *consilium_core* — **The Assault**: the Concordat strikes the Consilium core. Set piece.
8. *consilium_core* — the end of the war.

**Finale** `throne_of_ash` if `defected`; else `unanimous`.
**Endings** `iron_crown` (Concordat victory — dark/triumph), `marshals_grief` (`told_vey`: Vey arrests the Tribunal, ceasefire — bittersweet), `defector` (`defected` — strange), `crucible_failed` (`run.fled` — bittersweet), fallback `veteran`.

## 7. `long_burn` — The Long Burn
**Ship** `ark_wing` · **Faction** drift · **Difficulty** 2 · **Truth** 4
**Crew** Nell Arrowsmith (Sapien, she/her), Oshu (Yssari), Under (Loam), Hum (Drevant).
**Rules** bannedStores verge; startRep verge −3, drift +3.

The Verge has extended the Halcyon Toll — years of indentured labour — to
the Drift arks. The Communes, for the first time in their history, vote to
refuse. Ark-Wing must unite three Communes, expose the toll, and lead the
Hearth of Small Hours past the Exchequer.

1. *drift_flotilla* — **The Long-Burn Compact** (near); **The Hearth** (exit).
2. *drift_flotilla* — **Three Tasks**: a delivery, a defence, a mediation (one beat each across sectors 2–3).
3. *verge_tollway* — **The Halcyon Toll**: indentured workers; a Black Vein smuggler (*Shrike*) offers to get some out.
4. *blackvein_veins* — **Korrin's Alliance**: Black Vein guns against the Verge — at a price (`long_burn.korrin_pact`).
5. *drift_flotilla* — **Accusation**: two Communes accuse each other of harbouring Unmade. Commune navigators who never used Gates say space is quieter where the Gates are dead (truth.4).
6. *andrachen_shadow or drift_flotilla* — **The Auditor Aboard**: an Andrachen Auditor hiding on a Commune. Expel or shelter.
7. *verge_tollway* — **Broadcast**: expose the toll scandal (`long_burn.exposed`). Set piece.
8. *gate_nexus* — the long-burn bypass.

**Finale** `exchequer`.
**Endings** `free_passage` (triumph), `new_power` (the Communes become a polity — and start charging their own tolls — bittersweet), `toll_paid` (a deal with the Verge, `long_burn.deal` — dark), fallback `the_burn_goes_on`.

## 8. `tainted_heir` — The Tainted Heir
**Ship** `half_crown` · **Faction** independent · **Difficulty** 3
**Crew** Iolen Vellis-Lirath (they/them, the Heir), Penumbra (Ombrel spy), Juno Varga (Sapien mechanic).
**Rules** startRep vellis −5, lirath −5.

Iolen's mother, Lady Amaris Vellis, has died. The funeral on Vassirin is
a trap — and the only day both houses will stand in one room. You are
Iolen's captain. Get them home, alive, and decide what they should do there.

1. *consilium_rim* — **The Price** (near): bounties posted. **Old Friends** (exit): a former crewmate sells Iolen out.
2. *blackvein_veins* — **Bounty Hunters**.
3. *consilium_core* — **The Letters**: Iolen's parents' love letters, kept by a Consilium archivist.
4. *vassirin_courts* — **The White Cipher's Offer**: Ione Lirath offers Iolen Lirath's heirship if they renounce Vellis (`tainted_heir.lirath_offer`).
5. *vassirin_courts* — **The Crown's Lance**: Corvane Vellis makes the mirror offer.
6. *drift_flotilla or consilium_rim* — **Iolen Breaks**: they want to stop running. Comfort, push, or let them decide.
7. *vassirin_courts* — **The Funeral** (exit) — set piece. Choose: Lirath (`tainted_heir.side_lirath`), Vellis (`tainted_heir.side_vellis`), reconcile (`tainted_heir.reconcile`), or renounce and flee (`tainted_heir.renounce`).
8. *vassirin_courts* — the throne room.

**Finale** `white_cipher` if `side_vellis`; `scarlet_claim` otherwise (Corvane is the hardliner who refuses peace).
**Endings** `lirath_ascendant`, `vellis_ascendant`, `whole_crown` (reconciliation, Iolen as regent of both — triumph), `renunciation` (narrative `end` possible — bittersweet), fallback `heir_survives`.

## 9. `the_offer` — The Offer
**Ship** `substrate` · **Faction** lattice · **Difficulty** 3 · **Truth** 5, 6
**Crew** Second Wren (Hollow speaker, she/her), Unthreaded (Hollow, curious about bodies, they/them), Galena (Argonite).
**Rules** hunters concordat; startRep lattice +4, verdantis −4.

Lattice nodes near failing Gates are going dark faster than the Gates
themselves. Thread Seventeen sends Substrate to find out why. The answer: the
Lattice runs on the Echo, and is eating it. A faction called the Gatherers
wants to upload whole populations to give the Lattice enough mind to become
the new seal.

1. *lattice_expanse* — **Embodiment** (near). **The Commission** (exit).
2. *lattice_expanse* — **Escort**: carry a thread between nodes; Concordat hunter-killers.
3. *creche_worlds or consilium_rim* — **The Upload**: a crewmate (or a dying stranger) offered upload. Accept/refuse.
4. *warden_quarantine* — **Why the Wardens Hate Us**: a Warden attacks a Lattice node; its targeting data (truth.6).
5. *lattice_expanse* — **The Gatherers**: they have seized a node full of unwilling uploads. Purge, free, or join (`the_offer.gatherer`).
6. *gate_nexus* — **Seventeen's Confession** (truth.5).
7. *lattice_expanse* — **The Assembly of Threads** (exit): vote to disconnect from the Gates (`the_offer.disconnect`), become the seal (`the_offer.become_seal`), or Gather (`the_offer.gather`).
8. *lattice_expanse* — the mirror.

**Finale** `mirror`.
**Endings** `disconnection` (the Lattice withdraws and shrinks — bittersweet), `the_new_seal` (strange), `gathering` (dark), fallback `node_returns`.

## 10. `wardens_eye` — The Wardens' Eye
**Ship** `sealwalker` · **Faction** wardens · **Difficulty** 5 · **Truth** 3, 6
**Crew** Devi Rook (Sapien salvager, she/her), Keeper (Graven), Lull (Ombrel).
**Rules** hunters wardens.

Devi gutted a Warden. The Vyrnari Shard at Sealwalker's heart still hums on
a Warden frequency. Sell it for a fortune at the Black Vein relic market — or
learn what the Wardens are and why two of them disagree.

1. *consilium_rim* — **The Salvage** (near); **First Contact** (exit): a Warden appears.
2. *blackvein_veins* — **Relic-Bait**: a decoy relic to draw Warden attention.
3. *warden_quarantine* — **Two Wardens**: two Wardens act on contradictory orders (truth.6).
4. *lattice_expanse* — **Seventeen's Interest**: Thread Seventeen wants the shard.
5. *warden_quarantine* — **The Warden in Repair**: salvage from a self-repairing Warden (high risk; `wardens_eye.salvaged`).
6. *outerlight_rift* — **Wardens and Light**: Wardens fighting the Outerlight; whose side.
7. *gate_nexus* — **Keeper Remembers**: Keeper (Graven) decodes the shard (truth.3). Set piece.
8. *warden_quarantine* — preEvent **Return to Sender**: return the shard (`end` possible).

**Finale** `warden_prime`.
**Endings** `return_to_sender` (bittersweet), `sealwalker` (become the Wardens' partner — strange), `fortune` (`wardens_eye.sold`), fallback `still_walking`.

## 11. `no_questions` — No Questions
**Ship** `shrike` · **Faction** blackvein · **Difficulty** 2
**Crew** Sabe Kincaid (Sapien, they/them), Hask-and-Mur (Sarn), Gloam (Ombrel).
**Rules** startRep blackvein +3, verge −2.

Korrin Vell offers Sabe a Cartel Chair for five "no questions" contracts.
They escalate from smuggling to slaving to murder.

1. *blackvein_veins* — **The Card Game** (near): how Sabe won the Shrike (three versions). **Korrin's Offer** (exit).
2. *verge_tollway* — **Customs**: bluff, bribe, or fight.
3. *mhirsa_marches* — **The Safehouse**: defend a Chair's safehouse from a Yokebreaker raid (Ankarr cameo). Choose a side.
4. *blackvein_veins* — **The Slavers**: a slave-running crew under the Vein banner: report to Korrin, hunt them yourself (`no_questions.hunted_slavers`), or ignore.
5. *verge_tollway* — **The Halcyon Toll**: smuggle indentured workers out (Ark-Wing cameo).
6. *warden_quarantine* — **The Relic**: fence a Vyrnari relic to the Vein, an Andrachen front, or a Choral shrine.
7. *verge_tollway* — **The Last Contract** (exit): kill Comptroller Imre — or tell Korrin no (`no_questions.betray_korrin`).
8. *blackvein_veins* — the chair.

**Finale** `kingfisher` if `betray_korrin`; else `exchequer`.
**Endings** `chair_of_chairs` (took Korrin's chair), `korrins_heir`, `clean_hands` (`hunted_slavers` and `betray_korrin` — bittersweet), fallback `no_questions_asked`.

## 12. `awakening` — The Awakening
**Ship** `echo_veil` · **Faction** choral · **Difficulty** 4 · **Truth** 2, 7
**Crew** Augur (Whisperborn, they/them), Vesper (Choir), Aelu (Yssari).
**Rules** hunters unmade; startRep choral +1, unmade −6, outerlight −10.

Augur's visions give coordinates no map contains: failing Gates where the
Outerlight is coming through. Follow them, and learn what it is.

1. *choral_reach* — **The First Vision** (near); **Coordinates** (exit).
2. *gate_nexus* — **Witness**: the Outerlight through a failing Gate. Retreat, or let Augur channel it (`awakening.channeled`).
3. *unmade_dark* — **The Sansera**: the freighter found; crew Hushed.
4. *choral_reach* — **The First-Speaker Wants Augur**: Anselm needs Augur for the Seventh Shrine.
5. *outerlight_rift* — **Second Fragment** (truth.2).
6. *unmade_dark* — **Pursuit**: the Unmade hunt Augur (Deacon Moro). Set piece.
7. *outerlight_rift* — **Third Fragment**: "we remember you" (truth.7).
8. *outerlight_rift* — preEvent **The Open Door**: fight; bargain (`end: bargain`); or welcome them (`end: welcome`, needs `channeled`).

**Finale** `the_lumen`.
**Endings** `shut_the_door` (triumph), `bargain` (strange), `welcome` (strange), fallback `the_visions_stop`.

## 13. `the_heresy` — The Heresy
**Ship** `cinder_crown` · **Faction** unmade · **Difficulty** 4 · **Truth** 4, 2
**Crew** Deacon Moro (Sapien, he/him), Pyre (Cindral), Wane (Ombrel).
**Rules** bannedStores choral; startRep choral −8, unmade +4.

The Unmade send the Cinder-Crown to stop the Seven Tones pilgrimage and
burn the Vesperine Shrine. Moro is gentle and certain, and grieving
someone. Crew can refuse orders and leave.

1. *unmade_dark* — **The Scarring** (near): the ritual. **First Silence** (exit).
2. *choral_reach* — **Vesperine**: bomb the shrine. Crew refuse; alternatives (evacuate first, sabotage instead, or bomb it).
3. *choral_reach* — **The Whisperborn**: hunt a Whisperborn: kill, capture, or let them escape (`meta: heresy.spared_whisperborn`).
4. *verge_tollway* — **Restoration**: sabotage a Verge Gate-restoration project (Wardens wake).
5. *unmade_dark* — **The Hollow Speaker** (exit): she is Mother Ysolde Vauré (truth.4). Moro breaks or hardens.
6. *gate_nexus* — **The Pilgrims**: the Antiphon itself; spare it or stop it.
7. *choral_reach* — **The Last Shrine**: the Hymnal approaches. Set piece. Choose to apostatise (`the_heresy.apostate`) or stay faithful.
8. *choral_reach* — preEvent: fight the Hymnal, or welcome the Outerlight (`end: last_door`).

**Finale** `hymnal`.
**Endings** `silence` (Gates sealed by force — dark/bittersweet), `last_door` (welcomed — dark), `apostate` (strange), fallback `unsung`.
