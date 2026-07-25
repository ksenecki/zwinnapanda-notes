# ZwinnaPanda Notes

A personal handbook of Agile, product management, leadership and project
management notes — originally kept as a single running Markdown file
(`original-notes/notes.md`), now organized into a searchable, printable
Docusaurus site.

## Why this exists

Over the years these notes grew into one long, hard-to-navigate document.
This project restructures that content into topic-based pages (Agile,
Product & Discovery, Prioritization, Leadership, Teams & Culture, Metrics,
Project Management Tools, Assessments, etc.), while keeping the original
notes untouched in `original-notes/` for reference.

## Setup

```bash
npm install
```

## Local development

```bash
npm start
```

Starts a local dev server at `http://localhost:3000` with live reload.

## Build

```bash
npm run build
```

Generates a static production build in `build/`.

## Using the site

- **Browse** — pick a topic from the sidebar under "Handbook".
- **Search** — use the search box in the navbar to find anything across all notes.
- **Print everything** — click "Print All" in the navbar to open a single
  page containing the entire handbook, then use your browser's print dialog
  (Ctrl/Cmd+P → Save as PDF) to export it as one document.

## Project structure

- `docs/` — the restructured handbook content (one folder per topic).
- `original-notes/` — the original, unmodified `notes.md` and its assets.
- `src/`, `static/` — site code, styling and static assets.
- `scripts/generate-print-all.mjs` — builds the combined "Print All" document from `docs/`.