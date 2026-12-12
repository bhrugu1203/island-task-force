# Island Task Force

A single-player detective game set in Hawaiʻi. Follow leads, compare testimony with evidence, and build a referral across four episodes.

**[Play Island Task Force](https://bhrugu1203.github.io/island-task-force/)**

Choose **Start season** for Black Sand or **Daily Case** to compare spoiler-free results with friends. Each browser keeps its own local progress. Use the same browser and site address to continue. A WebGL-capable browser is required.

## Development

Use Node.js 22.12 or newer. Run `npm ci` and `npm run dev` to play locally. Run `node checks.mjs` for the investigation checks. The Pages release is the contents of `dist/` after `npm run build -- --base ./ --assetsDir .`, published at the root of the `gh-pages` branch.

Development notes and case data contain spoilers.
