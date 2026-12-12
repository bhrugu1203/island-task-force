# Case records, version 1
cases.json contains a nonempty array. state.ts validates it at startup with Zod. Unknown keys fail. Each case requires a unique lowercase ASCII slug id (letters, digits or hyphens), unique positive integer episode, nonempty plain text title, location, brief and objective, integer start (minutes after midnight HST, 0–1439) and positive integer deadline (duration in minutes). Use the bundled Black Sand record as a template. Keep IDs stable across saves. Only bundle trusted text as it is rendered in HTML.

The first episode uses shore.json, an array of id, name, kind, x/y (1120×600), tool (0 lens, 1 UV, 2 print kit, 3 phone), agent (-1 any, otherwise team index), note and optional decoy. Provide an SVG prop keyed to each id in field.ts. Team and scene assets are bundled separately and currently rely on TypeScript inference.

lab.json entries require a stable id, source (shore item id), method, duration in minutes, result and place (locations.json index or -1). Optional requires is a prior report id. Preserve source, job and location references when editing.

records.json holds alibi strings, times in minutes, and simulated warrant types with allowed supporting fact IDs. Lab and notebook share stable clue IDs. coast.json is projected geometry from https://raw.githubusercontent.com/plotly/datasets/master/geojson-counties-fips.json feature 15003. Map labels and roads are schematic. All durations are game minutes.

deductions.json and reasons.json share indices. Each question has an ordered three-fact chain, also accepted in reverse. First two reasons match successive edges, the others are distractors. pursuits.json routes use 350×260 chart coordinates with north up. Add supporting court order, evidence, and intake rules in casework.ts, lab.ts and interview.ts when extending the data.

Season archive in season.json holds title, place, hours, art, brief, open, people [name, role, statement], sites [place, three records], links [person index, zero-based flattened record index, question], actions, best (index), win, loss, tag and aside [person index, text]. Keep 5 people and 5 sites per entry. Episode 0 doubles as a supplement to the sandbox. Run node checks.mjs after edits.
