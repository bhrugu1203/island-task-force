# Island Task Force • Cold Case Unit
**Working record. Spoilers below.** At the start of a new context read this file first, then inspect only the relevant sources. This supersedes the development roadmap in NOTES.md. The public game never loads this file.

## Checkpoint and release
- Original commit 4ac186f. Clean checkpoint c3c8eb3, tagged v1-task-force on main before editing. Work on casefiles. The previous release is c3b9c51 on gh-pages. Remote origin is the player's GitHub repository bhrugu1203/island-task-force.
- GitHub Pages at https://bhrugu1203.github.io/island-task-force/ must stay playable during work. Merge tested source into main in M7. Publish relative static assets to gh-pages, check anonymously and verify the actual game on the published URL. Do not overwrite new remote changes.
- Source is the outputs repository. Keep scratch work in ../work. Code-drawn art and synthesized sound only. No paid services, downloaded media, backend or player telemetry. New save namespace, keep all old game saves untouched. No account required.
- Preserve STYLE.md, the painted title and Mara Voss, Koa Nakoa, Emi Lau and Ellis Grant. The new box mysteries, text, designs and illustrations are original fiction. Use Hawaiʻi geography with fictional businesses, incidents and locally supplied charts. No real patients, active cases or external research needed by players.

## Work order
1. M1. Reusable wooden desk and two-sided documents. Pin, zoom, pan, loupe, mark highlights, compare, connect with red thread and write notes. Touch, keyboard and mouse, autosave. Use a small training packet while developing.
2. M2. One question at a time. Require a complete answer plus two or three distinct supporting records. Never confirm a guess without proof. Team feedback, three escalating hints, visible rating cost, stamped tear-open envelopes, time and wrong-guess accounting, replay isolation.
3. M3. Write the full Black Sand inventory, text, reasoning and decoys below before implementing the case. Build specialized artifacts with physical wear, ink and photo detail. Keep word count low and uncertainty explicit.
4. M4. Fresh-save mobile walkthrough. Log confusing decisions, too-obvious clues, difficulty traps, actual observations and fixes. Test alternate routes, errors, reloads, final report and replay. Distinguish measured results from the human targets of 45–90 minutes and 70–80% solving without answer-tier hints.
5. M5. Author and verify Trade Winds, Red Tide and Kīlauea. Follow the evidence behind a continuing land trust fraud. Each story stands on its own.
6. M6. Retain the title, finish four-box shelf, 60-second playable lesson, paper and tear sounds, short motion-comic arrests, report and next-box stinger. Ten-document Daily Mini-Case with local Hawaiian date seed and spoiler-free result.
7. M7. Retire obsolete game systems and imports, revise docs, verify clean build, mobile and desktop, deploy, merge and verify. Include actual before/after screenshots.
Every milestone gets an updated record here, a browser check and a commit.

## Design decisions
- The desk itself is the map. Keep the current hunt visible above the spread. An index lets players find one particular slip again. Pictures and short physical headlines should carry most of the navigation. On phones, allow a vertical sweep of the desk instead of shrinking it to a desktop thumbnail.
- The job is interpretation. Avoid checklist solves, timed lockouts and mandatory flavor text. A failed theory should leave a player's work in place. All earlier exhibits are always available. Present new evidence in groups from three envelopes. The last reveals disposition and an epilogue.
- A fact may have multiple independent witnesses. Define acceptable proofs as logical groups of exhibits. Require a contribution from every attached document. Preserve distinct routes and allow justified mixed sets. Keep answer keys in case data. Cover the validator with positive and negative tests.
- Store position, viewed sides, pins, threads, marks, working notes, attachments, elapsed active time, opened envelopes and ratings locally. Visual cues must also have names or inspectable text. Diagrams are in-world records. Optional helper text stays short.

## Case ledger
| Box | Location | Assignment | Inventory and proofs |
| --- | --- | --- | --- |
| 01 Black Sand | Oʻahu | A • Challenge the drowning. B • Who rerouted Adrian and why? C • Who killed him? | Full author sheet due before M3 |
| 02 Trade Winds | Maui | A vanished guest, a disputed pickup and a hidden trust payment | Due before M5 |
| 03 Red Tide | Molokaʻi | A suspicious shipment with conflicting records | Due before M5 |
| 04 Kīlauea | Hawaiʻi Island | Recover the foundation trail and name the controller | Due before M5 |
| Daily | Rotating | A single fair contradiction with two independent routes | Due in M6 |

## Milestone log
- Checkpoint complete. No game files changed yet. Initial shell DNS lookup for GitHub unavailable. Recheck with network access before publishing. The local repo contains the expected main and gh-pages commits.
- Known limits • No live credits meter or population of external testers is available. Keep all builds local and distinguish browser viewport simulation from physical hardware.
- **Next • M1.** Build the desk and inspect both narrow and wide viewports with a small sample packet.

### M1 • Desk engine complete
- Entry is box/start.ts. The live game still serves the original build. Training data in box/packet.json exercises eight original items at Pier 6. The intended explanation uses #03 pickup at 18:12 and #04 closing at 18:00. #06 independently shows both closure and sign-out. Full validation follows in M2.
- box/model.ts holds desk state, box/desk.ts navigation and wire layout, box/reader.ts independent gesture transforms, box/paper.ts and plates.ts scalable exhibits, textures.ts seeded wood, paper and cork. Boards reflow instead of storing absolute coordinates. Tap two cards in Red string mode to add or remove a link. Mobile comparison stacks two independently movable surfaces. Drawing coordinates are document-relative on each face.
- Browser checked desktop, 390 × 844 and 320 × 640. Flipped and zoomed a photo, used lens, applied and undid a mark, pinned three records, connected two threads, compared a receipt, wrote notes and confirmed pins, notes and string on reload. Fixed receipt edge texture, preserving zoom on pin and fit button labeling. Physical two-finger behavior still needs real hardware. Tag is pushed. Git access confirmed.
- **Next • M2.** Add a validated hunt, hint ledger, persistent evidence slots, sealed reveal and rating. Training proofs should be genuinely independent, without a single record giving the whole answer.
