# CV

Svelte (SvelteKit), prerendered to plain static files. English at `/`, Swedish at `/sv/`.

    npm install
    npm run dev      # local development
    npm run build    # static site in build/
    npm run preview  # serve the build

- **Content:** everything is in `src/lib/cv.ts`, in both languages. The diagrams are in `src/lib/panels.ts` and the text behind each part in `src/lib/parts.ts`. Bump `AS_OF` when you update.
- **Portrait:** `src/lib/assets/portrait.jpg`. Replace it with another square image, or delete it and the layout adapts.
- **PDF:** the "Save as PDF" button prints a version with every entry expanded.
- **Hosting:** pushing to `main` publishes to GitHub Pages (`.github/workflows/deploy.yml`). For another host, upload `build/`, and set `BASE_PATH=/subpath` when building if it isn't served from the root.
