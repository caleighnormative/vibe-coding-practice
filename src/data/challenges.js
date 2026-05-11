// Each challenge is a self-contained brief you can paste to Claude Code as a project.
// Edit, add, or remove freely — this file is intentionally simple to encourage tinkering.

export const challenges = [
  {
    id: 'pomodoro-timer',
    title: 'Pomodoro Timer with Streaks',
    difficulty: 'beginner',
    skills: ['prompting', 'frontend'],
    estimatedTime: '45 min',
    summary:
      'A clean 25/5 timer that tracks consecutive sessions and persists streak data across reloads.',
    brief: `Build a single-page Pomodoro timer.

Requirements:
- Start, pause, reset controls
- 25-minute focus / 5-minute break cycle that auto-switches
- Visible session counter and a "streak" that resets if you skip a break
- Persist state to localStorage so refreshes don't reset progress
- Subtle sound or visual cue when a session ends

Stretch:
- Customizable durations
- Dark mode toggle
- Keyboard shortcuts (space to start/pause, r to reset)`,
    promptStarter:
      'Build a single-file HTML+JS Pomodoro timer with start/pause/reset, auto-switching 25/5 cycles, a streak counter that resets on a skipped break, and localStorage persistence.',
  },
  {
    id: 'markdown-scratchpad',
    title: 'Markdown Scratchpad',
    difficulty: 'beginner',
    skills: ['frontend', 'reading-ai-code'],
    estimatedTime: '1 hour',
    summary:
      'Side-by-side markdown editor and live preview, autosaved locally with a slash-command palette.',
    brief: `Build a minimal markdown notes app.

Requirements:
- Split view: editor on the left, rendered preview on the right
- Autosave to localStorage with a "last saved" timestamp
- Support multiple notes (simple sidebar list)
- Syntax highlighting in preview for fenced code blocks

Stretch:
- "/" slash command palette for inserting templates (h1, code block, table, etc.)
- Export current note as .md download
- Search across notes`,
    promptStarter:
      'Build a React markdown notes app with a sidebar of notes, a split editor/preview view, autosave to localStorage, and code block syntax highlighting in the preview.',
  },
  {
    id: 'api-explorer',
    title: 'Public API Explorer',
    difficulty: 'intermediate',
    skills: ['prompting', 'frontend', 'fullstack'],
    estimatedTime: '1.5 hours',
    summary:
      'Pick a free public API and build a friendly explorer UI on top of it — filters, detail views, favorites.',
    brief: `Choose any free public API (PokeAPI, Open Library, Dog CEO, NASA APOD, etc.) and build an explorer.

Requirements:
- List view with search/filter
- Detail view for a single item
- "Favorites" stored in localStorage
- Loading and error states that actually look intentional

Stretch:
- Infinite scroll or pagination
- Compare two items side-by-side
- A 30-second loom-style demo recorded in the README`,
    promptStarter:
      'Help me build a React explorer for the PokeAPI: a paginated list with type filters, a detail page per Pokémon, and a favorites tab persisted to localStorage. Handle loading and error states gracefully.',
  },
  {
    id: 'habit-tracker',
    title: 'Habit Tracker with Calendar Heatmap',
    difficulty: 'intermediate',
    skills: ['frontend', 'reading-ai-code'],
    estimatedTime: '2 hours',
    summary:
      'Track 3–5 daily habits with a GitHub-style calendar heatmap and weekly summary stats.',
    brief: `Build a habit tracker.

Requirements:
- Add/remove habits (max 6)
- Tap once per day to mark complete
- GitHub-contribution-style heatmap for the last 90 days
- Weekly completion percentage per habit
- All data in localStorage

Stretch:
- Streak detection ("you're on a 12-day streak!")
- Export/import data as JSON
- Drag to reorder habits`,
    promptStarter:
      'Build a React habit tracker with up to 6 habits, daily check-ins, a 90-day GitHub-style heatmap per habit, and weekly stats. Persist everything to localStorage.',
  },
  {
    id: 'ai-code-reviewer',
    title: 'AI Code Review Trainer',
    difficulty: 'intermediate',
    skills: ['reading-ai-code', 'prompting'],
    estimatedTime: '2 hours',
    summary:
      'A page that shows you AI-generated code snippets with subtle bugs. You spot the issue, then compare against the answer.',
    brief: `Build a trainer that sharpens your "is this AI code actually correct?" instincts.

Requirements:
- A list of 10+ code snippets (any language) where each has one or two intentional bugs
- For each: show the snippet, ask the user "what's wrong?", reveal the answer on click
- Track which ones you got right
- Mix bug types: off-by-one, wrong type, missing edge case, hallucinated API, etc.

Stretch:
- Multiple choice mode vs. free-text mode
- Difficulty levels
- Ability to add your own snippets`,
    promptStarter:
      'Build a React app that quizzes me on spotting bugs in AI-generated code. Show one snippet at a time, let me guess, reveal the answer, and track my score in localStorage.',
  },
  {
    id: 'tiny-saas-landing',
    title: 'Tiny SaaS Landing Page',
    difficulty: 'beginner',
    skills: ['frontend', 'prompting'],
    estimatedTime: '1 hour',
    summary:
      'Invent a fake product and ship a polished landing page — hero, features, pricing, FAQ, CTA.',
    brief: `Pick a niche (dog walker scheduling, plant care reminders, anything) and build a landing page that looks like a real startup wrote it.

Requirements:
- Hero section with headline, subhead, primary CTA
- 3-feature section with icons
- 3-tier pricing table
- 4-question FAQ (accordion)
- Footer with fake social links

Stretch:
- Dark mode toggle that actually looks good in both
- A subtle animation on scroll
- A working "email me when it launches" form (just stores to localStorage)`,
    promptStarter:
      'Build a polished single-page React landing page for an imaginary SaaS called [your idea]. Include hero, 3 features with icons, 3-tier pricing, accordion FAQ, and footer. Use Tailwind.',
  },
  {
    id: 'fullstack-bookmark-saver',
    title: 'Full-Stack Bookmark Saver',
    difficulty: 'advanced',
    skills: ['fullstack', 'prompting'],
    estimatedTime: '4+ hours',
    summary:
      'Save URLs with tags and notes, backed by a real database. Optional auth, optional API.',
    brief: `Build a full-stack bookmark app. Free-tier services only.

Requirements:
- Add a URL, auto-fetch title and favicon
- Tag and note each bookmark
- Filter by tag, search by text
- Backed by a real database (Supabase, Turso, or Neon free tier)

Stretch:
- Auth (magic link via Supabase)
- Public profile pages
- Browser extension that POSTs the current tab`,
    promptStarter:
      'Help me build a full-stack bookmark saver with React + Supabase. Schema: bookmarks (id, url, title, favicon, tags[], note, created_at). Pages: list with search and tag filter, add form that auto-fetches title via a small serverless function.',
  },
];

export const difficultyOrder = ['beginner', 'intermediate', 'advanced'];

export const skillLabels = {
  prompting: 'Prompting',
  'reading-ai-code': 'Reading AI code',
  frontend: 'Frontend',
  fullstack: 'Full-stack',
};
