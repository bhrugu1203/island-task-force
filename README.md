# Island Task Force

**[Play in your browser](https://bhrugu1203.github.io/island-task-force/)**

Open a box from the Hawaiʻi cold case unit. Look through the files, pick an answer and attach the records that prove it. Each finding opens another envelope.

| Box | Location | Files |
| --- | --- | ---: |
| Black Sand | Oʻahu | 36 |
| Trade Winds | Maui | 32 |
| Red Tide | Molokaʻi | 33 |
| Kīlauea | Hawaiʻi Island | 36 |

The first four papers in Black Sand introduce the investigation. Each packet starts with a **Case recap** and a **Look for** line. Tap that paper to open the full case cover or choose **Tools → Case recap** from a document. It costs no points. Tap a pinned exhibit in the recap or report to see the original. Reading the fronts is enough to solve every case.

When filing, **tap a paper to read it** or **check its corner to attach it**. The slips at the top show your proof. Tap one to remove it. **Tools → Find a file** searches the fronts of all open records, including words printed inside photos and maps. Matches are underlined until you close the search. Try `#05` for one file or `0712` for a time. Your own highlights stay on the paper.

**Daily Mini-Case** gives everyone the same ten-file mystery for the day in Hawaiʻi. Seven different mysteries rotate each week starting December 13, 2026. Earlier date links keep their original cases. After closing it, use **Share result** to copy your score with a dated puzzle link or save a spoiler-free image.

**Resume** on the cover returns to the active case, including an open exhibit or a half-filed answer. Progress lives in the browser and device where you play. Friends can use the same link for their own investigations. Replaying a solved box keeps its best grade and later unlocks. No account, purchases or server-side save required.

![The four case boxes](NewCaseShelf.jpg)

## Local development

Use a recent Node.js release, tested with Node 26. Run the commands from this directory.

```sh
npm ci
npm run dev
```

- `npm test` checks the manuscript, proofs, scoring, paper rendering, progress, Daily variants and recap boundaries.
- `npm run build` checks the case files and TypeScript, then creates a relative-path static site in `dist/`.
- `npm run preview` serves that build locally. GitHub Pages serves the contents of `dist/` from the root of `gh-pages`.

Read [the style guide](STYLE.md) and [authoring guide](CASE_SCHEMA.md) to add material. [REDESIGN.md](REDESIGN.md) contains the complete stories and **spoilers**. The original game is tagged `v1-task-force`.
