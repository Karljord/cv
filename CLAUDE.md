# CV site for Leo Jordansson

Interactive CV, prerendered to static files. English at `/`, Swedish at `/sv/`. Current state, open questions and next steps are in `STATUS.md`, which is git-ignored and only exists locally. Read it first if it's there, and update it when you finish something.

## Commands

    npm run dev                                          # local only
    npm run dev -- --host --port 5173 --strictPort       # also reachable from a phone on the same network
    npm run check                                        # must give 0 errors and 0 warnings
    npm run build                                        # static site in build/

Run both `check` and `build` before calling something done: the dev server tolerates CSS that the production build rejects.

## Rules for the content

- **Privacy:** the repo is public. Client names, the employer email address and Leo's private email address stay off the site and out of the repo. Clients are described by sector ("Large public-sector organisation"). The only contact address is `leo.jordansson@proto.me`. Employers are named.
- The source CV (`*.docx`) and the original photo (`/*.webp`) contain such details. They are git-ignored and must stay that way.
- **Only true claims.** Text comes from the source CV or from what Leo has said. Don't invent experience, numbers or reasons. Keep shared responsibility as shared ("with the team", "co-responsible").
- AI is presented as something Leo explores, not as delivered projects. Its parts use the heading "How I approach it" instead of "What I did".
- Every text exists in both `en` and `sv`. Change both.

## Design direction

Värmland at dusk: forest ridges, mist, sun behind the portrait, and a river with data pulses running down the page. It should signal a calm, senior professional with technical depth. A reader should get the picture within 10 seconds and be able to dig deeper.

Leo has asked for **less** visual noise several times. These were tried and removed, so don't bring them back: contour lines, background grid, Karlstad label with coordinates, year bars for skills, lines fanning out between skills on hover.

- One movement at a time on the first screen: the rolling sentence and the map share the same `turn`.
- The first screen (hero and proof points) should fit in 1440×900 without scrolling.
- Headings and body text use Schibsted Grotesk. The `.mono` class (Red Hat Mono) is only for technical details: systems, technology, dates and diagram labels.
- Colours are variables in `src/app.css`. "What I do" overrides them for its dark theme at the top of the styles in `Skills.svelte`.

## Where things are

| File | What |
|---|---|
| `src/lib/cv.ts` | Person, proof points, areas, skills, timeline entries, interface texts. Bump `AS_OF` when updating |
| `src/lib/panels.ts` | Tabs in "What I do", their diagrams, and `systems` (`lead` = how many of a group show on the first screen) |
| `src/lib/parts.ts` | Text for each selectable diagram part. Optional `why` adds "Why it was chosen" |
| `src/lib/landscape.ts` | Generates the forest ridges, and `smooth()` for curves |
| `Cv.svelte` | Page and shared state (selected skill, tab, paused, open entry) |
| `Intro.svelte` + script in `src/app.html` | Start-up screen: once per browser tab, skipped by any input |
| `Hero.svelte`, `Roll.svelte`, `CompetenceMap.svelte` | First screen. `PACE` in the map sets the cycling speed |
| `River.svelte` | Measures the layout and draws the river. Headings with `data-station` get a marker |
| `Net.svelte` | Generic nodes and links, used by the map and the diagrams |
| `Skills.svelte`, `Timeline.svelte` | "What I do" and the timeline |

## Things that are easy to get wrong

- SvelteKit 3: configuration is in `vite.config.ts` (no `svelte.config.js`), and imports use `#lib/file.ts` with the extension, not `$lib`.
- Adding an npm package can remove generated types, and `check` then complains about `$app/tsconfig`. Run `npm run build` once to restore them.
- The language link uses `data-sveltekit-reload` so that `<html lang>` is correct.
- New map skills need a position in both `wide` and `narrow` in `CompetenceMap.svelte`. Check for overlapping labels in both languages.
- The caption under the map has a reserved height. Without it, longer texts move the page and make it flicker on mobile.
- Motion must respect "Pause motion" (class `loop` for endless animations) and `prefers-reduced-motion`, which shows everything still and skips the start-up screen.
- The PDF is the print version of the page (`.no-print`, `.print-only`). Check it after layout changes. It should be 3 pages.
- Check changes at about 1440, 1000 and 390 px wide, in both languages.
