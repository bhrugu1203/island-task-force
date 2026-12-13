# Island Task Force
Read this first. Original code art only. See original pasted brief for milestone order. Under $100 cap, no usage meter available. Run npm ci then npm run dev. npm run build checks strict TS and bundles.
## M1
main.ts runs one Phaser 3 WebGL scene with a DOM screen router, camera flashes, push-in and toggleable Film GLSL pass (water, grain, vignette and color separation). art.ts generates the seeded Canvas texture. state.ts validates cases (see CASE_SCHEMA.md) and three localStorage slots itf.v1.1–3 storing version, case id, scene, elapsed minutes, clues and credibility. Bad saves are unavailable and preserved.
Browser QA via in-app browser after standalone Chrome aborted twice. Tested new game, save & exit, reload, resume and FX. test.mjs is an optional standalone smoke script for environments with Chrome. Build warnings for bundle size and Zod annotations. Requires WebGL. Current scope ends at briefing. More effects, time progression, audio and gameplay pending.
## Next
M2 glass HQ and interactive table. Add data for team and locations. Keep save version compatible. Test in browser, screenshot, update notes and commit each milestone.

## M2
hq.ts and hq.css add the smart table, map, locker, case panel and animated SVG roster. team.json order defines saved agent index (defaults to Mara). locations.json uses 350×270 map coordinates. Browser-tested all panels, M1 migration, reload with Emi selected and narrow/desktop views. Removed moving panel transition after a rapid back click missed. Time tint is approximate, skyline remains fixed. HQ.jpg and Team.jpg captured. Next M3 North Shore search.

## M3
Island map → Search beach. field.ts uses seeded SVG with a clipped magnifier, selectable tools and agent cycle. shore.json holds 7 items (2 decoys). New finds persist immediately and cost 15 min, resume at HQ. Browser tested all seven, incorrect agent/tool, duplicates, reload at 46:15 remaining, independent second slot, magnifier fix. Screenshot NorthShore.jpg. One searchable scene, fixed lighting and lens, no separate night flashlight yet. Next M4 lab.

## M4
Lab under Evidence locker. lab.ts runs the first queued job per Run next, charges minutes, grants report and location access. lab.json is data driven. Version 1 queue and reports arrays default empty. Tested in slot 1 with all seven items. Phone and print queue survived reload, Emi reduced 75 min to 45. Completed all five tests by 21:06 and confirmed Kalihi and Waikīkī on map. Lab.jpg. No ballistic exhibit for this case. Locations are leads only. Slot 2 at HQ with no finds, slot 3 unused in test browser.
Next M5: interview Nora Pike at Kalihi, challenge claim with clasp print. Keep future saves backward compatible. No live spend meter.

## Fix pass after M4
Shared sky.ts selects four palettes by case time, Canvas skyline redraws at phase boundaries, field lens reveals tracks and nearby shimmer. island.ts + detail.ts render three SVG scales. Coast is projected from Plotly geojson-counties-fips.json polygon 15003, no external art. City blocks, highways, terrain and traffic are illustrative. Travel charged outbound only. Slot 2 verified alternate 90m route, night search, collection, signed tags, denial and grant, Dean timeline and empty filing rejection. Oahu.jpg and SearchNight.jpg. Native ChatGPT banner not accessible to browser controller. No imports.
casework.ts handles custody, notebook, simulated judicial and prosecutor decisions, timelines. Old saves have no fabricated handlers. Re-log legacy items in custody, obtain phone order before relying on phone results. Incident history uses in-game timestamps. Simplified game rules, expedited tests and fictional weather/tide data, no court simulation. Current scope is one beach and one district. Additional legal systems should follow the game abstraction. Next M5.

## M5
Case files and map expose interviews after relevant leads. interview.ts, interviews.json, state.interviews store live stress, honesty, warning, asked, line, caught. Browser verified Dean, waiver, ask, press, rental exhibit, punch-in stamp and notebook, Nora opening, no console errors. WebAudio sting synthesized, playback not independently heard. checks.mjs verifies exclusion, counsel lock, admission, prosecutor accept and reject, broken custody, four sky phases. Excluded statement content also redacted from history after test caught leakage. Screenshots Interview.jpg and Contradiction.jpg. Next user addition: state atlas, TV story and detailed maps before M6. Never interact with import dialog.

## State atlas and TV pass
State → eight main islands in island.ts and fleet.ts, generated coast paths in islands.json projected from Plotly counties dataset (Molokaʻi omits separate Kalawao polygon). Niʻihau and Kahoʻolawe remote survey only by design. All other destinations use game travel estimates. Warrant unlocks scripted passenger alert. show.ts + show.json add timed/skippable opening, title cards and transit, Maui and Hilo sequences. Black Sand is the single playable episode. Other islands are maps, not full scenes. Story travel is scripted, no roaming AI or freeform vehicle play. Title remembers most recently loaded slot. Updated detail.ts street and site views and filing corkboard. Browser verified all 8, logged legacy items in slot 1, received travel, bank, home orders, accepted fraud filing, helicopter Maui, flight Hilo, skipped ending and saw case closed, 06:26 after save & exit. Slot 2 incomplete, slot 3 fresh. State.jpg. Next M6.

## M6
Case files and evidence locker open the corkboard. Three questions in deductions.json. board.ts supports pointer drag, taps and keyboard. Browser played all three in slot 1 and verified incorrect chain −5 credibility and +30m, persisted deductions, replayed cold open. Board.jpg contains the first answer. Next M7 action scenes. Opening surf view needs a distinct beach background instead of the city overlay.

## M7 first pass (superseded by new direction)
Tested three timed scenes on slot 2, all wins persisted. Harbor.jpg is historical only. Player feedback requests replacing timed play with command turns, then realism audit and M6 revision. Scene replay now uses shore instead of the city for beach cuts. node checks.mjs verifies a full filing and island access with simulated pursuit flags.

## Realism audit — command redesign, before board revision
- Retired the reflex lane loop. Three untimed calls on persistent schematic maps with bearing calculated from successive path points. Local agencies, time, weather, sea or road conditions and lead skills affect civilian risk and contact. Injury costs time and credibility. Escape requires approved travel records and Maui coordination. Simplified narrative results, no collision simulation. Browser-tested freeway, foot and harbor resolutions, reload on turn 2, bearing 132°. checks.mjs also covers injury and escape. Historical Harbor.jpg has been replaced by HarborCommand.jpg.
- Road audit found 45 minutes outbound and zero return. [Go Hawaiʻi driving estimates](https://www.gohawaii.com/islands/oahu/regions) give 60 minutes to Haleʻiwa and 75 to Waimea Bay from Waikīkī. Game now estimates 65 minutes from HQ, 90 at peak, or 95–107 by scenic route. Field departure charges the return independently. These are estimates.
- Inter-island audit found island-center distances and no transparent transfer allowance. Now approximated from hubs. [Maui travel information](https://www.gohawaii.com/islands/maui/travel-info) gives about half an hour airborne from Honolulu. Allow 100 min transfer and processing plus distance at 480 km/h, approximately 125 min total to Maui. Helicopter uses 25 min plus distance at 198 km/h. Boat uses 45 min plus distance at 40.8 km/h. This is a design speed below the [USCG reference maximum](https://www.dcms.uscg.mil/Our-Organization/Assistant-Commandant-for-Acquisitions-CG-9/Programs/Surface-Programs/Response-Boat-Medium/RBM-Profile-Copy/), not a schedule. No real routing, live weather, transfers through hubs or agency availability model.
- The prior automatically custodial intake was incorrect. Now voluntary interviews are separate, fictional probable-cause checks precede arrest, and only custodial questioning presents the rights choice. Reviewed [HRS 803-5](https://law.justia.com/codes/hawaii/title-38/chapter-803/section-803-5/), [search warrants](https://law.justia.com/codes/hawaii/title-38/chapter-803/section-803-31/), [custodial interrogation](https://www.law.cornell.edu/wex/custodial_interrogation). Added distinct Kahului search order and verified references on submissions. Abstract court decisions, evidence exclusions and hearing times are game rules. Existing completed interviews stand. Legacy pending interviews without an arrest entry return to intake.
- [DOJ lab needs report](https://www.justice.gov/d9/pages/attachments/2019/12/20/1645511-nafl_final_508.pdf) indicates backlogs and variable turnaround measured in days. Previous 12h DNA was implausible for a routine final result. Use fictional rush triage only, 72h provisional DNA with reference outside the 48h window, 5h latent shortlist, 6h phone review, 4h document check, 90m CCTV. Emi cuts non-DNA times by 20%. No claim of actual HPD turnaround.
- Place audit: retained Hawaiian marks in Oʻahu, Haleʻiwa, Koʻolau, Kīlauea, Hawaiʻi, Kāneʻohe, Lānaʻi, Kauaʻi, Līhuʻe and Waikīkī. Adopted requested Kaʻiwi label. [State channel table](https://files.hawaii.gov/dbedt/economic/databook/db2024/section05.pdf#page=8) and [Honolulu planning material](https://honolulu.gov/tod/neighborhoods/downtown/chinatown-station) for context. Orthographic variants exist. No claim of surveyed street or pier positions.

## M6 reasoning revision after audit
Each of three questions now requires two explicitly justified links using actual notebook records. Card artwork uses suspect image, camera frame, map, documents and sticky notes. Positions are fixed to support drag and tap. Scripted multiple-choice reasons, no natural-language inference. Legacy solved chains retained. Tested missing justification, successful review, legacy Nora intake, current time and replay isolation in browser. Slot 1 closed at 12:15 HST. Slot 2 partial. Command replay under Case files runs on a clone for any slot. Build and checks.mjs passed including reverse reasoning, invalid links, absent evidence, injury, escape, voluntary choice, and simulated full filing progression. The integration test uses simulated pursuit flags; browser tests cover the three command scenes separately. Evidence deadlines indicate overdue, not automatic loss. No credit meter available. Next full milestone is M8, expanding the single case into full-length cases.

## M8 A: Koa contextual tips and replayable field manual
Browser checked and built. See adjacent source and screenshots.

## M8 B: four linked episode dossiers with 20 records each and branching outcomes
Browser checked and built. See adjacent source and screenshots.

## M8 C: incident exhibits, uncertain testimony, tide and clock reconciliation
Browser checked and built. See adjacent source and screenshots.

## M8 D: progression, daily and feedback
How to play and Koa tips in manual.ts. Case files on title → season archive, independent localStorage season.1.0 through .3 per episode, separate from original Play Season → Black Sand sandbox slots. Each episode has 5 people, 5 sites, 15 exhibits, statement comparisons, action choice and two endings. Episode one is an extended supplement. Browser test on port 5189 collected 20/20 in all four and solved 13 findings, grade A each. Tested career Lieutenant, trust 4/4 and spoiler-free result. No errors logged. Port 5173 has no QA medals or daily answer; Trade Winds has two test records. node checks.mjs includes both endings. Final builds warn about bundle size.
Career grades stored separately across replays, rank based on successful distinct episodes. Source and text filter at Detective, review discount at Lieutenant. Trust is collective. Side and cold map markers on Lānaʻi and Kauaʻi and date-based HST daily reuse one small clock puzzle. Missing full 30–45 minute length, archive is text-led not full sandbox, no independent per-agent bonds, no full procedural M9 or complete audio/controller polish. Next work should integrate archive with saves and deepen episode-specific fieldwork. Original budget cannot be verified via available tools.

## Season usability and art pass

This supersedes the M8 archive instructions above. Start or continue one local season. Case Files lists progress and replays. The first load reads the active field slot and older episode records, time and dispositions. The old storage keys remain untouched. Previously inferred links need review on the new board. Career awards and tutorial preferences persist across replays.

### Fresh Black Sand playtest

Played on isolated browser origins, leaving the main browser save alone. Detective, skip film, HQ, Waikīkī staff sheet, Iris interview, hotel dispatch video and carbon, two links, Honolulu bookkeeper statement, third link, lab review, referral, preserve originals. Repeated after changes and checked replay exit. The prior test included an early filing attempt.

| Where I hesitated | What changed |
| --- | --- |
| Which save starts the story? | One season entry and one active chapter. Replay restores both chapter and field state. |
| Crowded HQ, long clock count, duplicate actions | One briefing, hours and minutes, one primary action, persistent ordered tabs and back path. |
| Beach first or records first? | Show the first location and distinguish requesting copies from driving to the beach. |
| Which witness should I approach? | Highlight the initial witness role in Black Sand. Later cases leave that choice open. |
| The Board offered an answer by default | Empty selections, selectable source cards, explicit question and a cost for unsupported links. Clear stale finding messages on navigation. |
| Why was filing unavailable? | Name the missing step and route there. Source review now asks where the exhibit stops supporting a conclusion. |
| Was I proving a death or a diversion? | Narrow the referral to the paid route change. Keep cause of death open. Separate upper gate from flooded lower path. |
| Can I miss an exhibit? | Two possible exhibits per finding across the season. Statements and copies remain available. Grade pressure replaces deadline lockout. |
| Did the next episode unlock? | Show Ready in Case Files and the next episode at disposition. Remove the old map ending. |
| Why did lab controls disappear? | Keep the physical lab and secondary reconstruction expanded during work. |

The fictional trip allows 75 minutes between 05:11 in Waikīkī and 06:26 at the North Shore gate, using the [Oʻahu regional driving guide](https://www.gohawaii.com/islands/oahu/regions) as a plausibility check. The sunrise and flooded-path times are scenario assumptions, not station observations. The bank memo, witness recognition and camera frame each have separate limits. Camera ownership and the room change have checkable explanations.

Rookie, Detective and Lieutenant allow three, two and one hint tiers and require one, two and three source reviews respectively. Deadline multipliers are 1.5, 1 and 0.8. The 70–80% goal needs independent first-time testers. Automated route checks cover every episode, both evidence sets, all levels and both dispositions. They test reachability, not player comprehension. Secondary fieldwork remains optional in Black Sand. Earlier map and film art retains some original geometry under the revised grade. See STYLE.md for drawing rules. The before and after browser captures use different viewport sizes.

## Phone and motion-comic pass

Played Black Sand on a separate fresh Detective save in a 390 × 844 browser. Counts include number groups. The previous GitHub release measured 32 on the title and 110 on Scene. The new route measured 11 on title, 7 on the beach with the partner tip, 14 on camera B9, 16 after Iris responded, 4 at dispatch, 12–19 on the board, 12–13 on findings, 19–20 on source review, 15 on referral and 7 on completion. The screens fit the viewport. Original reports are opt-in. Optional fieldwork, maps, career and case forms still use denser specialist displays. The first case now opens directly on Detective unless another difficulty was chosen under More. The playable practice case never touches the season save.

Fixed the old text-heavy opening, wrongly cropped portrait, duplicate stage, overlaid board, low-contrast lab question, floating beach cards, practice counter and a Cinema navigation loop. The body and camera both open the last image. The main evidence path uses the same season data and review rules with visual controls. Choice pairs deliberately have equal weight. Signed and corrected copies remain available behind the enlarged exhibit.

Cinema test in the browser covered the four openings, four endings and four travel sequences, with one visible shot and a Skip control throughout. The eight-shot openings take 14.92 seconds each and four-shot sequences take 7.2 seconds. Browser viewport simulation doesn't measure sustained frame rate or audio on a physical phone. No remote art, fonts or audio dependencies.
