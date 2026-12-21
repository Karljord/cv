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
- AI is presented as what Leo explores next, in one line, not as delivered projects.
- Every text exists in both `en` and `sv`. Change both.

## Design direction

Värmland at dusk: forest ridges, mist, sun behind the portrait, and a river running down the page. It should signal a calm, senior professional with technical depth. The main reader is a recruiter or client who skims: they should get the picture within 10 seconds, without selecting anything. Technical detail lives in the timeline, and in the competence map that opens from the portrait.

Leo has asked for **less** visual noise several times. These were tried and removed, so don't bring them back: an always visible competence map (it only opens on demand), rolling sentence, tabs with a diagram each, skill buttons, systems line on the first screen, contour lines, background grid, Karlstad label with coordinates, year bars for skills.

- Say each thing once on the CV page. Before adding something, check where it already says it.
- Only two things move on their own after the page has loaded: the dots on the river, and the ring around the portrait, which stops once the competence map has been opened. The river also fills as you scroll.
- The first screen (hero and proof points) should fit in 1440×900 without scrolling.
- Headings and body text use Schibsted Grotesk. The `.mono` class (Red Hat Mono) is only for technical details: systems, technology, dates and diagram labels.
- Colours are variables in `src/app.css`. "What I do" overrides them for its dark theme at the top of the styles in `Skills.svelte`.

## Where things are

| File | What |
|---|---|
| `src/lib/cv.ts` | All texts: person, proof points, blocks in "What I do", selected work, timeline entries, interface texts. Bump `AS_OF` when updating |
| `src/lib/diagram.ts` | The diagram in "What I do", and `systems` (only in the PDF) |
| `src/lib/landscape.ts` | Generates the forest ridges, and `smooth()` for curves |
| `Cv.svelte` | Page, and which timeline entry is open |
| `Intro.svelte` + script in `src/app.html` | Start-up screen: once per browser tab, skipped by any input |
| `Hero.svelte` | First screen |
| `Skills.svelte`, `Work.svelte`, `Timeline.svelte` | "What I do", "Selected work" and the timeline |
| `CompetenceMap.svelte` | The portrait, and the map that opens around it: on hover or click on wide screens, on tap elsewhere. A new skill needs a position in both `wide` and `narrow` |
| `Net.svelte` | Nodes and links, used by the diagram and the map |
| `River.svelte` | Measures the layout and draws the river. Headings with `data-station` get a marker |

## Things that are easy to get wrong

- SvelteKit 3: configuration is in `vite.config.ts` (no `svelte.config.js`), and imports use `#lib/file.ts` with the extension, not `$lib`.
- Adding an npm package can remove generated types, and `check` then complains about `$app/tsconfig`. Run `npm run build` once to restore them.
- The language link uses `data-sveltekit-reload` so that `<html lang>` is correct.
- Motion must respect `prefers-reduced-motion`, which shows everything still and skips the start-up screen.
- The PDF is the print version of the page (`.no-print`, `.print-only`). Check it after layout changes. It should be 3 pages.
- Check changes at about 1440, 1000 and 390 px wide, in both languages.
