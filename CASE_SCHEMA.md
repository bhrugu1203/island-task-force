# Writing a case box

The fenced `case` sections of [REDESIGN.md](REDESIGN.md) are the master copy and contain solutions. Edit the manuscript first, run `npm run cases` and commit the regenerated JSON in `box/cases`. Both the build and tests check for drift.

## Manuscript rows

Each row uses a vertical bar between cells. An exhibit’s attribute list uses a tilde between properties. Keep punctuation inside a cell distinct from its delimiters.

| First cell | Following cells in order |
| --- | --- |
| BOX | Lowercase identifier, title, island, incident date, incident number, accused portrait index |
| SUBJECT | Opening subject, location, inquiry type and a registered illustration without answer details |
| CASE | Spoiler-free opening account, at most 65 words |
| HUNT | Partner index 0–3, current question, short filing instruction |
| RECAP | What happened, what to look for. At most 25 words together. Include only available facts |
| PICK | Field name followed by the choices. Prefix exactly one correct option with an asterisk |
| PROOF | Two or three cells, one per required fact. Within a cell, list alternate exhibit numbers separated by commas |
| HINT | Nudge, useful document references, full solution and one accepted attachment set |
| MISS | Missing support, unsupported conclusion. Do not reveal the answer |
| OPEN | Verified finding. This becomes visible only after the player proves it |
| LINK | Short heading, explanation and one physical label per proof group in order. Limit the heading to 26 characters, the explanation to 22 words and tags to 16 characters |
| 01 … 40 | Kind, short title, issuing source, front, reverse and optional attributes |
| FINAL | Disposition of the case. Distinguish an arrest from a conviction |
| NEXT | The next lead or invitation to play the Daily |

Repeat HUNT through LINK and the exhibits for each of three envelopes. Include four to six interview portraits among 30–40 numbered files per main box. The first packet of Black Sand has only four exhibits. Keep existing identifiers and numbers stable for saved runs.

## Paper

Kinds include `photo`, `map`, `chart`, `press`, `interview`, `phone`, `ticket`, `receipt`, `medical`, `log`, `letter` and `report`. Supported properties are `image`, `alt`, `portrait`, `caption`, `sign`, `stamp`, `circle` and `rows`. Rows use a greater-than sign between columns and a slash surrounded by spaces between rows. A circled row index starts at zero.

Each sheet uses a 360 × 480 coordinate system. Draw a new 400 × 300 plate in the location module and register it in `box/plates.ts`. Keep essential details readable on the front at phone size. Document backs add context. Include the meaning of visual evidence in a caption, table or description. The camera crops both sides of the plate and stamps the lower left corner. Keep important details inside x 40–360 and above y 250. Match labels and numbers to the actual paper, including decoys.

## Fair proof

- Each fact needs two independent sources. The player chooses one distinct exhibit per fact. Alternative PROOF rows define different valid routes.
- Two or three files can be attached. A third corroborating record must contribute to a group. Duplicate or unrelated papers fail.
- Use only records already available in the current packet or an earlier one. Keep alternative paths independent of optional tools.
- Recaps and the objective can guide the search. Do not include numbers of required documents or a solution for the current hunt. Hints are separate.
- Every label and explanation must be supported by every valid combination for that group. Use an exact observation or a short inference. Keep new background information in the next brief.
- The Daily generator in `box/daily.ts` rotates a single objective and ten documents by the date in Hawaiʻi. Keep date seeds stable when revising descriptive copy. The tests reconstruct answers from the actual evidence. The seven-day sequence starts on December 13, 2026 in Hawaiʻi. The prior date generator is preserved. New stories in `box/dailyStories.ts` supply six proof records and four decoys in author order. When the visible illustration varies by date, put its variables in `panel` and draw them with `box/dailyArt.ts`. Supply the same information through a caption or an accessible description.

After generation, use `npm test` and `npm run build`. Check a fresh browser profile, file turns, a wrong filing, a different valid proof, reloading a sealed envelope and the closing report. Review both portrait and landscape.
