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
