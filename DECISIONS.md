# Architecture Decision Records — Vinyl Paradox (Midnight Vinyl Sequel)

Vinyl Paradox is the sequel to Midnight Vinyl: a synthwave music player for Kanye West, Travis Scott and Tyler, The Creator. It has iTunes previews, a canvas visualizer, shuffle/repeat and rotating artwork. It was rewritten in **TypeScript** with **Tailwind CSS**.

These records were reconstructed from the code in this repo (`*.ts`, `*.js`, `songs.js`, `tsconfig.json`, the HTML pages).

---

# ADR-001: TypeScript source compiled to plain JS, with no bundler

## Context
The first Midnight Vinyl was vanilla JS. The sequel was a chance to learn TypeScript and catch DOM and data-shape bugs at compile time, without adopting a framework.

## Alternatives Considered
- **Stay with vanilla JS**: Nothing to set up, but no type safety.
- **React + Vite + TS**: A modern toolchain, but a big jump in complexity for three pages.
- **JSDoc types in JS**: Some checking without a compile step, but weaker than real TS.

## Decision
Write `travis.ts`, `tyler.ts` and `ye.ts` with `Song` and `AudioPlayer` interfaces and typed DOM lookups (`as HTMLCanvasElement`). Compile them with `tsc` (target ES2017, `strict: false`) to `.js` files committed next to the source and loaded by plain `<script>` tags.

## Rationale
It's the smallest step into TypeScript: types where they help most (song data, DOM elements), with no bundler.

## Tradeoffs
- **Gained:** typed song data and DOM access, and a gentle learning curve.
- **Cost:** `strict: false` turns off null checks, the most valuable part of TS for DOM code. TypeScript isn't in `package.json` and there's no `build` script, so builds depend on a globally installed `tsc`. Committing the compiled `.js` lets it drift from the source: `ye.ts` is **774 lines** but `ye.js` is **475**, so the deployed Kanye page may not match its source. The three artist files are near-duplicates.

## What I'd Change
- Add `typescript` as a devDependency and a `"build": "tsc"` script, turn on `strict: true`, and stop committing compiled JS (build at deploy time).
- Pull the shared player into one `player.ts` module configured per artist, as Midnight Vinyl v1 already does with `player-core.js`.

## Measurement
- Source sizes: `travis.ts` 408, `tyler.ts` 414, `ye.ts` 774 lines, and `travis.ts` vs `tyler.ts` differ in only 86 lines once artist names are normalized (mostly the image lists), so about 80% is duplicated.
- Compiled JS: 485 / 475 / 475 lines.

---

# ADR-002: Tailwind via the Play CDN

## Context
The project needed fast styling iteration on neon/synthwave themes without CSS files growing out of control.

## Alternatives Considered
- **Hand-written CSS (as in v1)**: Full control, but slow to iterate and keep consistent.
- **Tailwind CLI/PostCSS build**: Production-ready output, but needs a build pipeline.

## Decision
Load `https://cdn.tailwindcss.com` with an inline `tailwind.config` on each page.

## Rationale
Utility classes work immediately with no build tooling.

## Tradeoffs
- **Gained:** fast styling.
- **Cost:** the Play CDN is **intended for development only**. It ships the full JIT compiler (~100 KB+ of JS) and generates CSS in the browser at runtime, which slows first paint and causes a flash of unstyled content. The config is duplicated across four HTML files.

## What I'd Change
Use the Tailwind CLI (`npx tailwindcss -i input.css -o styles.css --minify`) with one shared `tailwind.config.js`, together with the `tsc` build.

## Measurement
Not measured yet. Compare Lighthouse performance with the Play CDN against a compiled CSS file.

---

# ADR-003: iTunes previews pre-fetched with a Node script (trimmed JSON)

## Context
This follows Midnight Vinyl's approach (legal 30-second previews, no login), and improves on it by storing only the needed fields.

## Alternatives Considered
- **Spotify SDK**: Needs a Premium login for every listener.
- **Live iTunes calls from the browser**: Rate-limited and slower.

## Decision
`songs.js` (Node, `node-fetch`, `npm start`) pages through the iTunes Search API (limit 200) for each artist and saves **only** `trackName`, `previewUrl`, `collectionName` and `artworkUrl100` to `Kanye_West.json`, `Travis_Scott.json` and `Tyler_The_Creator.json`.

## Rationale
Small JSON, fast loads, and no API key.

## Tradeoffs
- **Gained:** much smaller data files than v1 (4 fields instead of ~30).
- **Cost:** there's no deduplication or remix/live filtering (v1 had both), so the same song can appear on several albums or compilations. Preview URLs go stale over time. The README advertises "real-time search with debounced input", but there's no search code in the `.ts`/`.js` sources.

## What I'd Change
Port v1's filters (exclude remix/cover/karaoke/live), and deduplicate by `trackName` while preferring the original album. Either build the advertised search or remove it from the README.

## Measurement
- Tracks: **Kanye 196, Travis Scott 194, Tyler 194 = 584 previews**.

---

# ADR-004: No backend, authentication, database or payments

## Decision
It's a fully static site, with all data in local JSON.

## Rationale
It's a portfolio demo with nothing to persist.

## Tradeoffs
Nothing to secure. No personalization.

## What I'd Change
Nothing.

## Measurement
Not applicable.
