# Repository instructions for coding agents

## Handbook notes and the homepage's “New notes” list

- When adding a note under `docs/`, add its doc ID to the appropriate category in `sidebars.ts` so it is included in handbook navigation and the printable handbook.
- The homepage's **New notes** list is generated into `src/generated/recentNotes.ts` by `scripts/generate-print-all.ts`. It shows the ten Markdown notes with the latest Git commit timestamps, newest first.
- Whenever you add or edit a note, run `npm run generate:print-all` to refresh both generated files, including `src/generated/recentNotes.ts`.
- Verify the changed or newly added note appears in `src/generated/recentNotes.ts` when its latest Git commit timestamp places it among the ten newest notes. Uncommitted changes do not affect the list; inspect Git history/order rather than manually editing the generated file.
- Run `npm run build` after content changes to verify the note, sidebar, printable handbook, and homepage build together.