// Curated prompt patterns for working with Claude Code.
// Goal: teach you the *shapes* of effective prompts, not just give you copy-paste recipes.

export const promptCategories = [
  { id: 'context', label: 'Giving good context' },
  { id: 'scoping', label: 'Scoping a feature' },
  { id: 'debugging', label: 'Debugging together' },
  { id: 'refactoring', label: 'Refactoring' },
  { id: 'review', label: 'Reviewing AI output' },
  { id: 'planning', label: 'Planning before coding' },
];

export const prompts = [
  {
    id: 'context-stack-summary',
    category: 'context',
    title: 'Tell Claude what stack you are in',
    why: 'Without this, Claude picks reasonable defaults that may not match your project.',
    prompt: `Quick context for this conversation:
- Stack: [Next.js 14 app router / Vite + React / Python + FastAPI / ...]
- Styling: [Tailwind / CSS modules / styled-components]
- State: [useState only / Zustand / Redux]
- Testing: [Vitest / Jest / none yet]

Please match these conventions. If something would be much cleaner outside them, suggest it first instead of just doing it.`,
  },
  {
    id: 'context-paste-file',
    category: 'context',
    title: 'Paste the file you want changed, not just describe it',
    why: 'Claude is dramatically better at editing concrete code than at guessing what your file looks like.',
    prompt: `I want to add [feature] to this file. Here is the current code:

\`\`\`tsx
// paste the file
\`\`\`

Constraint: only change what is needed for the feature. Keep existing behavior intact.`,
  },
  {
    id: 'scoping-mvp',
    category: 'scoping',
    title: 'Force an MVP before scope creep',
    why: 'AI loves to add "nice to haves." Naming an MVP up front keeps the first version shippable.',
    prompt: `I want to build [feature]. Before writing any code, list:
1. The smallest version that is actually useful (the MVP)
2. What I am intentionally *not* building yet
3. The 1-2 risks where this gets ugly

Then ask me one clarifying question before you start.`,
  },
  {
    id: 'scoping-acceptance',
    category: 'scoping',
    title: 'Define "done" with acceptance criteria',
    why: 'Concrete criteria turn vibes into a checklist Claude can actually satisfy.',
    prompt: `Feature: [one sentence]

Acceptance criteria — this feature is done when:
- [ ] A user can [action] from [page]
- [ ] [State] persists across reloads
- [ ] [Edge case] is handled gracefully
- [ ] No console errors on the happy path

Build the smallest thing that satisfies all of these.`,
  },
  {
    id: 'debugging-reproduce',
    category: 'debugging',
    title: 'Give Claude the reproduction, not the symptom',
    why: '"It doesn\'t work" is unsolvable. A reproduction is fixable.',
    prompt: `Bug: [one sentence]

Steps to reproduce:
1. [action]
2. [action]
3. [what you expected vs what happened]

Console output:
\`\`\`
[paste]
\`\`\`

Relevant file:
\`\`\`
[paste]
\`\`\`

Suggest 2-3 likely causes before changing any code.`,
  },
  {
    id: 'debugging-hypothesis',
    category: 'debugging',
    title: 'Ask for hypotheses before fixes',
    why: 'Stops Claude from confidently "fixing" the wrong thing.',
    prompt: `I think the bug is in [area] but I'm not sure. Before patching anything, give me:
1. Your top 3 hypotheses, ranked by likelihood
2. One quick check I can run for each (a log, a test, a click)

I'll run the checks and tell you what I find.`,
  },
  {
    id: 'refactor-safe',
    category: 'refactoring',
    title: 'Refactor without changing behavior',
    why: 'Naming the constraint prevents Claude from rewriting half your app.',
    prompt: `Refactor this file for clarity. Hard constraint: the *external behavior* must be identical — same props, same exports, same DOM output. Only internal structure and naming change.

\`\`\`
[paste file]
\`\`\`

After the refactor, list every behavioral guarantee you preserved.`,
  },
  {
    id: 'refactor-extract',
    category: 'refactoring',
    title: 'Extract, don\'t rewrite',
    why: 'Asking for an *extraction* (a smaller, scoped change) avoids accidental rewrites.',
    prompt: `In this file, extract [piece] into its own [hook / component / utility]. Do not change anything else. Show me the new file and the diff of the original.`,
  },
  {
    id: 'review-checklist',
    category: 'review',
    title: 'Review AI code with a checklist',
    why: 'Don\'t just skim — actively check the failure modes AI tends to have.',
    prompt: `Before merging, review the code you just wrote against this list:
- Does every variable have an obvious purpose?
- Any hallucinated APIs or imports?
- Off-by-one or empty-array edge cases?
- Anything that only works on the happy path?
- Anything you would write differently if you were starting over?

Be honest. If you'd change something, change it.`,
  },
  {
    id: 'review-second-opinion',
    category: 'review',
    title: 'Get a second opinion on your own code',
    why: 'A fresh review pass catches things the implementation pass missed.',
    prompt: `Pretend you've never seen this code before. Review it as a senior engineer would — call out the top 3 things you'd flag in a PR. Be specific about file and line.`,
  },
  {
    id: 'planning-plan-first',
    category: 'planning',
    title: 'Plan in prose before writing code',
    why: 'A short written plan catches design mistakes before they become code mistakes.',
    prompt: `Before writing any code, write a 5-bullet plan for [feature]:
- What new files or components are needed
- What existing files change, and how
- The data shape that flows through
- One thing that could go wrong
- The smallest first commit that proves it works

Wait for me to approve the plan before coding.`,
  },
  {
    id: 'planning-ask-questions',
    category: 'planning',
    title: 'Make Claude ask first',
    why: 'Forcing questions surfaces assumptions you didn\'t know you were making.',
    prompt: `I want [vague goal]. Before suggesting anything, ask me the 3 questions that most change what you'd build. Wait for my answers.`,
  },
];
