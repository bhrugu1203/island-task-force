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
6. M6. Retain the title, finish four-box shelf, first objective as the only onboarding, paper and tear sounds, short motion-comic arrests, report and next-box stinger. Ten-document Daily Mini-Case with local Hawaiian date seed and spoiler-free result.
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
| 01 Black Sand | Oʻahu | A • Challenge the drowning. B • Who rerouted Adrian and why? C • Who killed him? | 36 items • full author sheet below |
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

### Superseding playtest rules • before M2
- No tutorial screens or practice in the released game. M6 instead opens the shelf and a case in one tap each. The first envelope teaches the whole loop by doing it.
- Only look, pick, attach. No solve can require a reverse, zoom, wall, notebook or other tool. Black Sand A will have exactly four exhibits, one obvious timing contradiction, two independent references for each side of it and a target below two minutes.
- At most three visible action buttons on mobile. Treat the documents as physical objects, choices as a marked paper form and proof as a checklist. Give one clear action priority. Keep a short hunt in view. One compact Tools control holds the extras, including hints.
- Fresh silent test in M4. Any hesitation beyond five seconds is a bug. Check the very first Open case box click and avoid spending time on redundant opening sequences. The 45–90 minute target refers to the whole case.
- M1’s tool dock and the first M2 prototype are superseded. Initial M2 checks passed for no-credit wrong guesses, evidence mismatch, three hint tiers, seal restoration and a new file arriving. The old form put the attach buttons beside the answers and hid the current objective on other tabs. Simplify this before the M2 commit.

### M2 • Sealed findings and simplified loop complete
- A single short objective stays above the workspace. Two bottom actions and one small Tools select. Paper links open individual files. Mark a radio choice, then check the supporting files. No tutorial will ship. Empty answers and incomplete attachments carry no penalty.
- box/proof.ts requires the right choices and a different record for each proof group. Unrelated padding fails. Three tiers cost 5, 11 and 16 points cumulatively. Incorrect complete filings cost 4. Active minutes after 75 cost one per started five, capped at 12. The Daily starts counting excess at 10 minutes in one-minute increments. S ≥ 97, A ≥ 85, B ≥ 70, otherwise C.
- Tested the throwaway development packet again from a new phone save. One tap opened the desk, two action buttons plus Tools fit. Flip and pin worked. Checked two proofs, stamped and opened A, received #09 above retained earlier files, proved B and reached the final S report. Earlier negative checks rejected a plausible name with unrelated files and a wrong name with correct records. The seal survived a reload. Added repeatable checks in scripts/check-proof.mjs. Extended tsc to cover the new directory.
- Friction to reassess in Black Sand • a first file alone cannot establish the contradiction, and the phone has room to encourage a second look. Long packets can make re-finding a file while attaching difficult. Prototype content is temporary. BoxEnvelope.jpg captures that build.
- **Next • M3.** Record the full Black Sand author sheet here, then compile it, draw the exhibits and replace the sample packet.

## Author sheets • canonical copy and solutions
The following is also the source for the case JSON. A BOX line holds the identifier, title, place, incident date, reference and concluding portrait. HUNT starts a packet with a team index, question and filing instruction. PICK marks the correct answer with an asterisk. PROOF lists groups separated by vertical bars. Choose one independent item from each group. Alternate PROOF lines are alternatives. HINT runs from nudge to direct solution. MISS distinguishes inadequate exhibits from a false conclusion. OPEN is the verified finding. FINAL and NEXT go on the report.
Numbered rows give the format, desk label, issuing source, front, optional reverse annotation and production notes. A greater-than sign separates cells and a slash with spaces separates rows. All times are HST unless a document says otherwise. Illustrations must communicate details in the front text or table as well. Reverses add texture only.

### 01 • Black Sand • 36 exhibits
Adrian Bell went to check an implausible shoreline deed before the reserve vote. The first notice called it a drowning. Reopening the box reunites separated records. Keep the story with the documents. No introductory modal or assumed knowledge.
- A. Clear the false drowning theory. #01 or #03 puts death by 06:58 on the stairs. Either an on-site contact gauge #02 or the separate shore camera #04 establishes first water at 07:12. These are measured events on a specific morning. Predicted tides alone would be insufficient. The evidence rules out the reported drowning on the steps. No cause or perpetrator is inferred yet.
- B. Identify the paid dispatcher. Follow the same S4 operator mark through the amendment #05 or the driver's radio copy #16, supervisor roster #08 or staff photo #11 or relief testimony #19 and a settled bonus #09 or the payer's account #15 or voucher #20. The files split performance, identity and compensation. The van left at 05:14 and crossed the island in 72 minutes. The other passengers were dropped at the main stop first.
- C. Combine the injury attribution in #21 or #29 with the deliberate push by P16 in #24 or #28 and the identification of the person still wearing P16 in #25 or #31. The camera's +4 minutes changes 06:33 to 06:29. The code runs upright under a stitched wave. Gate key D7 and pass P16 are different objects. Dean wore the jacket. A borrowed vehicle key cannot place his brother in it. This is evidence for referral and an arrest, no adjudication. The money trail continues.
- Decoys. Iris's time card #06 appears to clear her until #08 and #19. The original booking #07 and Nora's real involvement in the misleading deed #10, #27 and #33 do not support her changing the ride. Lena's #13 room move has a repair receipt #14. Ben's strap in #22 is explained by #17–18. Dean's sight line #23 fails #12 and #30. His brother's key #26 is explained by the return record and shop camera #34. A misleading cap in #32 is shared. The agent's time in #35 applies to a different ticket. A figure in #36 starts the next case. No decoy is purely random or an invalid guess required for access.
- Difficulty. A is deliberately obvious on the first two documents. B and C each add sixteen items, layered false leads and three short proof requirements. Nobody needs to draw, zoom, pin, flip or copy a number into a separate tool.

```case
BOX|black|Black Sand|Oʻahu|18 APR 2019|NS-19-0418|5
HUNT|1|Why couldn’t Adrian have drowned on the steps?|Pick what the times prove.
PICK|The contradiction|The tide had already gone out|*He died before the water reached him|He left the steps alive
PROOF|1,3|2,4
HINT|Which came first, the water or the call?|Read the times on the medic’s log and the tide chart.|He died before water arrived. Attach 01 and 02.
MISS|I need both times. Check the records again.|Put those two events in order.
OPEN|Adrian was dead by 06:58. Water first touched the steps at 07:12.
01|log|Medic’s log|North Shore • Unit 6|Adrian Bell stayed on the lower steps throughout. The first report called it a drowning.|The ambulance carbon stayed in the run folder. Unit time agreed with dispatch.|rows=06:36>Reached steps / 06:37>Care continues / 06:58>Death confirmed / 07:04>Moved off steps~sign=R. Solis, medic~circle=2
02|chart|Tide chart|Reef steps • wet sensor|First seawater on the bottom step at 07:12. Sensor dry since midnight.|Recorded contact includes spray and wave wash. Station R was checked at 04:00 and 08:00.|image=reefTide
03|medical|Death notice|Medical examiner • intake|Adrian Bell, 38. Death pronounced at 06:58 on the reef steps. Two rescuers remained with him until removal at 07:04. Cause pending review.|Intake call from Dr. V. Shin recorded at 07:01. Compare the separate medic’s copy.|sign=Dr. June Reyes~stamp=PENDING
04|photo|Shore camera|Coast survey • camera 2|Continuous shore footage from 04:00. The steps stay dry until the first wave reaches them at 07:12.|The rail hides the upper landing. This camera was trained on the bottom tread. Clock synchronized to the weather station.|image=steps~caption=07:11:58   CAM 02
HUNT|2|Who changed Adrian’s shuttle stop, and why?|Prove the edit, the operator’s name and the reason.
PICK|Dispatcher|Nora Pike|Lena Cruz|*Iris Shaw|Ben Park
PICK|Reason|A room mix-up|*A private payment|A flooded road
PROOF|5,16|8,11,19|9,15,20
HINT|A room change and a stop change have different paper trails.|Follow the operator mark through 05, 08 and 09.|Iris Shaw took a private payment. Attach 05, 08 and 09.
MISS|Link the edit to a name and a reason.|Does that person’s story fit all three files?
OPEN|Iris Shaw took $450 to divert ticket 31. Someone wanted Adrian at Reef Gate.
05|ticket|Shuttle edit|Daybreak Shuttle|Passenger copy reprinted after the operator moved the stop. Driver acknowledged.|Yellow carbon recovered inside Adrian’s phone case. Fare unchanged. The green passenger copy went to the driver.|rows=Passenger>Adrian Bell / Ticket>31 • 05:08 / Was>Haleʻiwa town / Now>Reef Gate / Operator>S4~image=van
06|interview|Iris Shaw|Dispatch clerk|“I punched out at four thirty. Thirty was my last ticket. Ask the relief. I waited outside for my ride.”|Iris kept rubbing her wrist where the time badge normally hangs. She asked when payroll would see the notes.|portrait=4~stamp=18 APR • 14:20
07|receipt|Original ride|Beach House Desk|Passenger asked for the first town run. No private pickup.|Booked the night before. The folded corner fits the wallet found with Adrian.|rows=17 APR>19:43 / Name>A. Bell / Ticket>31 / Stop>Haleʻiwa / Paid>$29.00~sign=L. Cruz
08|log|Staff roster|Daybreak Shuttle|Morning station assignments. Delayed relief signed in at 05:18. Nobody swapped desks.|Counterclockwise from the entrance. Dispatch sits opposite luggage. Signed off by the duty supervisor.|rows=S2>Lena Cruz / S4>Iris Shaw / S5>Luis Ito / S8>Kip Hale / Shift>04:00–05:18~sign=F. Diniz
09|log|Transfer stub|Island Mutual • return|Settlement confirmed. Operator credits are separate from the shuttle payroll.|Account holder supplied this certified extract. Original amount and destination matched the bank return.|rows=From>Meridian M-4 / To>Operator S4 / Memo>31 stop bonus / Amount>$450.00 / Settled>18 APR • 05:21
10|interview|Nora Pike|Notary|“Adrian called about the lot. He said, ‘You sold my aunt the ocean.’ I stamped that deed. I never booked his ride.”|Nora admits accepting a copied survey. The ink on her stamp is soluble. The shuttle edits are thermal prints.|portrait=8~stamp=19 APR • 09:10
11|photo|Counter still|Hotel lobby • camera 4|The counter mirror catches a staff badge. IRIS SHAW, S4. She is inside the dispatch booth.|Clock matched against the lobby wall display within three seconds. Ticket details are below the frame.|image=counter~caption=05:08:14   WEST DESK
12|map|Reef Gate|Field sketch • Koa Nakoa|The stand overlooks the gate. A concrete wall hides the steps. Town is 2 km west.|The van’s turn took two minutes. The public footpath stayed open through sunrise. Distances on the inset are approximate.|image=reefMap
13|interview|Lena Cruz|Hotel clerk|“Yes, I moved him. Room 511 sounded like a lawn mower. I carried his bags to 204 myself.”|She first said nothing changed. A guest had complained that she used a reserved suite without asking.|portrait=6~stamp=18 APR • 12:45
14|receipt|Service call|Makai Cooling|Compressor seized. Guest moved pending repairs.|The mechanic left a clean filter beside the ice machine. A linen receipt later turned up on the same spike.|rows=Room>511 / Arrived>04:32 / Noise>Confirmed / Closed>04:49 / Guest>Moved • 204~sign=L. Cruz
15|letter|Cashbook note|Meridian • bookkeeper|I paid the S4 operator for moving Bell’s stop on ticket 31. Four hundred fifty dollars. They called it a bonus. I never got a passenger list.|Voluntary account from the payer, taken apart from the evidence on the hotel and bank systems.|sign=Joell Tan
16|log|Driver’s copy|Van 3 • radio book|I read the change back. Operator S4 confirmed it. I took Bell past town to the gate.|The driver kept his own log in pencil because the dashboard printer ran out of paper.|rows=05:09>31 • Bell / S4>Town → Gate / 05:14>Left Waikīkī / 06:20>Town drop / 06:26>Reef Gate~sign=R. Loke
17|interview|Ben Park|Photographer|“That strap’s got my name on it. I sold him the camera yesterday. Cash. I didn’t want my partner seeing the sale.”|Ben’s business partner confirms that they split print revenue. Equipment sales were a sore point.|portrait=7~stamp=18 APR • 15:00
18|receipt|Camera sale|Boardwalk Photo|Includes used strap marked PARK. The buyer declined a new one.|Duplicate supplied by the buyer’s family. A parking stub and two little shells were in the same envelope.|rows=17 APR>16:12 / Buyer>A. Bell / Camera>B9 • sealed / Paid>$86 cash~sign=Ben Park
19|letter|Late relief|Shift exception • Luis Ito|My bus broke down. Iris Shaw kept the S4 desk until I got there at 05:18. She was mad because she’d already clocked out.|The city route notice and his arrival swipe agree within two minutes. He requested his pay be adjusted.|sign=Luis Ito
20|receipt|Bonus voucher|Meridian Desk|Paid in full. Extra compensation for changing the stop.|Payer’s file held at the Hilo office. Receipt book numbered in green wax pencil. No passenger signature required.|rows=Batch>M-4 / Job>31 • reroute / Recipient>S4 / Credit>$450.00 / Date>18 APR~sign=Accounts

HUNT|0|Who killed Adrian on the reef steps?|Prove cause of death, the push and who wore the jacket.
PICK|Name|Ben Park|Nora Pike|Iris Shaw|*Dean Orr
PICK|Jacket at the fall|P91|*P16|D7
PROOF|21,29|24,28|25,31
HINT|A gate key can change hands. Look for something worn.|Match the jacket in 24 to 25. Check the final opinion in 21.|Dean Orr wore P16. Attach 21, 24 and 25.
MISS|I need the cause, the act and a positive identification.|Double-check what the person actually wore.
OPEN|Dean Orr, in jacket P16, pushed Adrian down the stairs. The fall killed him.
21|medical|Final opinion|Examiner • J. Reyes|Adrian Bell. Fatal head injury from the fall down the reef steps. Injury pattern fits the landing edge. No competing cause found. The injury alone cannot distinguish a push from a slip.|Exam at 09:40. Partly blanching lividity and early jaw stiffness fit a recent death. Those signs cannot give a precise minute.|sign=Dr. J. Reyes~stamp=AMENDED
22|photo|Camera B9|Recovery • lower rocks|B9 was wedged below the landing. PARK is scratched on its strap. The card kept a short burst of moving images.|Camera recovered in its clear outer shell. The strap snagged on a fishing swivel. File set 014 was intact.|image=camera~caption=07:46   ITEM B9
23|interview|Dean Orr|Rental manager|“I watched him slip from the stand. Didn’t go near the steps. Yeah, my brother took my gate key. He returns boards for me.”|Dean also collects rent on the disputed parcel. His brother confirmed borrowing a key but denied borrowing clothes.|portrait=5~stamp=18 APR • 17:40
24|photo|Last frames|B9 • continuous burst|A person in P16 plants both hands on Adrian and shoves. He falls down the steps. The face stays above the frame.|Local clock runs four minutes fast. The stitched wave sits above both digits in every frame.|image=push~caption=B9   06:33:08
25|photo|Gate footage|Surf school • east rail|Dean Orr in P16. Face visible. No cut or jacket change as he reaches the top step at 06:29. The wall hides the fall.|Two staff independently identified Dean. This camera points down the long access ramp and stops at the bend.|image=gate~caption=06:28:59   RAMP
26|log|Key register|Reef Gear|D7 opens the vehicle gate. Three staff can sign it out. No clothing is issued here.|Dean’s brother signed for the van key last winter as well. Key ledgers use a D prefix for driveway.|rows=05:58>D7 • Dean Orr / 06:12>To Cal Orr / 06:29>Cal on lot duty / 06:44>Returned D7
27|letter|Wallet deed|Copy • Parcel 8|The north line runs sixty paces seaward of the old steps. Rent payable to Dean Orr. Transfer witnessed by Nora Pike. Attachment missing.|Adrian underlined “seaward” twice. Under violet light an earlier shoreline appears inland of the new line. No date survives.|sign=Nora Pike
28|interview|Keoni West|Beach cleaner|“I was below them. Saw P16 on the back. Both hands went out and pushed that man down the stairs. I couldn’t see a face.”|Keoni told the operator about the number before police recovered the camera. Mist initially obscured the color of the jacket.|portrait=9~stamp=18 APR • 07:25
29|report|Second review|Independent pathologist|I reviewed the examination images, scans and stair survey separately. The injury caused by the fall down those steps was fatal. The available medical findings cannot establish intent.|Independent review requested after the family challenged the drowning notice. No witness statements supplied to reviewer.|sign=Dr. N. Field~stamp=REVIEWED
30|photo|Stand sightline|Task force • reconstruction|View from Dean’s register. The stairway disappears behind a wall. Anyone here could see the van, but nobody on the lower steps.|Photographed next morning in similar light. The barrier predates the rental company’s lease.|image=wall~caption=06:29   19 APR
31|letter|Coach’s note|Surf school • instructor|I zipped Dean Orr into P16 at six twenty-five. I walked behind him to the stairs. I was still looking at that patch when Bell went over. The rail blocked my view of their hands.|The coach stayed with Adrian until the medics arrived. She knew Dean for six years and recognized him by face and voice.|sign=Sal Miki
32|press|A blue cap at dawn|Shoreline Weekly|A delivery driver saw a blue cap near the steps. Manager Dean Orr and photographer Ben Park both have one. The surf shop gave out eighty at its opening.|Reporter’s correction. The first radio bulletin used an old photograph of Ben on the same beach.|image=cap
33|map|Parcel 8|Trust survey • overlay|The rental lot on the wallet deed lies in the sea. Adrian was due to challenge Dean’s lease that morning.|Surveyor’s sketch uses the original concrete stairs as a control point. The official boundary stayed on land.|image=parcelMap
34|photo|Returns bay|Reef Gear • lot|Cal Orr, Dean’s brother, checks in a longboard while wearing a striped tank. Gate key D7 hangs from his belt.|Continuous recording covers 06:15 to 06:41. Three customers confirmed Cal helped with their boards.|image=boards~caption=06:29:03   LOT
35|log|Clock check|Lab • time comparison|Our first reference was ticket 30. The print in B9 reads 31. Subtract four minutes from B9.|Two test exposures agree with the difference on the ticket image. No reset appears in the image sequence.|rows=Ticket 30>05:03 issued / Ticket 31>05:08 issued / B9 reprint>05:12 display / B9 fall>06:33 display / Local fall>06:29 HST
36|ticket|Boarding pass|Channel Air|Found folded around a Meridian reimbursement. The stub alone cannot prove travel.|A handwritten Wailea guest list was tucked into the same archive folder. June Aki’s name is boxed.|rows=Guest>M. Vale / Flight>CA 402 / Route>HNL → OGG / Board>19 APR • 09:15 / Seat>4A
FINAL|Dean Orr was arrested. The original drowning notice was withdrawn. The paid diversion went to a separate review.
NEXT|A boarding pass tucked into the M-4 file leads to a benefit in Wailea.
```

### Production note • Black Sand
The full author sheet precedes the game data. Preserve the numbering for saved games. Corrections belong here first, then rebuild JSON. Place a stamp or handwritten ring where it would plausibly appear on a working copy. The filing report uses the art and identities in the packet.

### M3 • Black Sand in play
- Full copy committed as 2782a4a before implementation. scripts/compile.mjs generates box/cases/black.json from this manuscript. Run with --check to catch drift. Longest record is 65 words including the reverse. 36 exhibits, 6 statements, 11 unique illustrated plates. One incident, three envelopes.
- box/draw.ts provides scalable ink primitives, box/shore.ts contains the original North Shore scenes. box/paper.ts adds perforations, receipt teeth, ink signatures, time rings, folding and handling marks. Removed the throwaway packet.
- Build and proof checks passed. A has four minimum combinations, B eighteen and C eight. Browser route 03+04, 16+19+15, 29+28+31 led to a clean S finding. Verified the full desk on a 1350 × 860 viewport and the phone layout. Reworked the overlaid portrait in #25 into the actual camera view. Corrected misplaced clips and tacks after the toolbar simplification. The clock on that developer run is not a first-time solve statistic.
- **Next • M4.** Fresh local origin. Walk through visually on a small viewport with no Tools or prior save. Check the two-minute opening, three-control cap, navigation friction, error recovery and fairness. Log fixes and retest. Title, replay shelf, daily and arrest are still M6.
