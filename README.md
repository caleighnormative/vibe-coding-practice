# vibe coding practice

A tiny web app for getting better at building with Claude Code. It combines:

- **Challenges** — bite-sized project briefs sorted by difficulty and skill
- **Prompt library** — patterns for prompting Claude Code well
- **Journal** — a place to reflect after each session

Everything is local-first. Your progress and journal entries live in `localStorage`. Nothing leaves your browser.

## This is also a practice project

The codebase itself is the first thing you can practice on. It's intentionally small, vanilla React, no clever abstractions. Open it in your editor, ask Claude Code to add a feature, and use the prompt library while you do it.

## Run it locally

You'll need Node 18+ and npm.

```bash
cd vibe-platform
npm install
npm run dev
```

The dev server prints a local URL (usually `http://localhost:5173`). Open it.

## Build

```bash
npm run build
npm run preview   # to test the production build locally
```

The build outputs to `dist/`.

## Deploy

### Option A — Vercel (easiest)
1. Push this folder to a new GitHub repo.
2. Go to vercel.com, import the repo, accept the defaults.
3. Done — every push to `main` redeploys.

### Option B — GitHub Pages (free, no extra account)
1. Push to GitHub.
2. In `vite.config.js`, change `base: './'` to `base: '/your-repo-name/'`.
3. Run `npm run deploy` (uses the `gh-pages` package included in devDependencies).
4. In GitHub repo settings → Pages, point at the `gh-pages` branch.

## Practice exercises (ordered, easy → harder)

Each of these is a real task you can hand to Claude Code on this very repo. The point is the conversation, not the output.

1. **Add a dark mode toggle.** Header button, persisted to localStorage.
2. **Add a new challenge.** Edit `src/data/challenges.js`, hot-reload, see it appear.
3. **Add a "completion %" bar on Home.** Reads from the same `completed-challenges` key.
4. **Add a new prompt category.** Update `src/data/prompts.js`, see the tab appear.
5. **Add tag-based search to the prompt library.** Free-text search across `title` and `prompt`.
6. **Add an export/import button to the journal.** JSON download + paste-to-restore.
7. **Add a "today's pick" widget to Home** that surfaces one random unfinished challenge.
8. **Replace localStorage with a real backend.** Wire up Supabase free tier, add magic-link auth.

For each one, try the prompt patterns from the library — especially "Plan in prose before writing code" and "Refactor without changing behavior."

## Project layout

```
vibe-platform/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx              # entry, HashRouter
    ├── App.jsx               # routes
    ├── index.css             # tailwind + a few component classes
    ├── components/
    │   └── Layout.jsx        # header, nav, footer
    ├── lib/
    │   ├── storage.js        # localStorage wrapper
    │   └── useLocalState.js  # useState mirrored to localStorage
    ├── data/
    │   ├── challenges.js     # edit me to add challenges
    │   └── prompts.js        # edit me to add prompt patterns
    └── pages/
        ├── Home.jsx
        ├── Challenges.jsx
        ├── ChallengeDetail.jsx
        ├── Prompts.jsx
        └── Journal.jsx
```

## Why HashRouter?

So `index.html` works on GitHub Pages (or any static host) without server-side rewrites. If you deploy somewhere with full routing support (Vercel does this by default), you can swap `HashRouter` → `BrowserRouter` in `src/main.jsx`.

---

Built as a v1. Make it yours.
