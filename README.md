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

## Deploying to GitHub Pages

This repo already includes a GitHub Actions workflow
(`.github/workflows/deploy.yml`) that builds and deploys the site
automatically on every push to `main`.

**One-time setup** (in your GitHub repository):

1. Go to **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Push to `main` — the workflow builds the site and publishes it to
   `https://<your-username>.github.io/zwinnapanda-notes/`.

If you fork or rename the repo, update `organizationName`, `projectName`,
`url` and `baseUrl` in `docusaurus.config.ts` to match your GitHub
username/repo name.

You can also trigger a deploy manually from the **Actions** tab using
"Run workflow" (the workflow has `workflow_dispatch` enabled).

## 🐼 PandaCoach — your AI mentor

PandaCoach is a chat agent grounded in the entire handbook. Ask it about a problem you're facing (a difficult stakeholder, a stuck retro, prioritization chaos) and it will coach you through it, pointing you to the relevant framework from the notes (SCARF, MATCH, Lencioni's dysfunctions, RICE, etc.) and helping you turn it into a concrete next step.

**Setup:**

```bash
cp .env.example .env
```

Then open `.env` and set `OPENAI_API_KEY=sk-...`.

**Usage:**

```bash
npm run coach
```

Chat in your terminal; type `exit` to quit. Optionally set `OPENAI_MODEL` or
`OPENAI_BASE_URL` in `.env` to use a different model/provider (any
OpenAI-compatible Chat Completions API works).

## Project structure

- `docs/` — the restructured handbook content (one folder per topic).
- `original-notes/` — the original, unmodified `notes.md` and its assets.
- `src/`, `static/` — site code, styling and static assets.
- `scripts/generate-print-all.ts` — builds the combined "Print All" document from `docs/`.
- `agent/pandacoach.ts` — the PandaCoach mentor agent (see above).
