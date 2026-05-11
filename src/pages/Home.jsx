import { Link } from 'react-router-dom';
import { challenges } from '../data/challenges.js';
import { prompts } from '../data/prompts.js';
import { useLocalState } from '../lib/useLocalState.js';

export default function Home() {
  const [completed] = useLocalState('completed-challenges', []);
  const [entries] = useLocalState('journal-entries', []);

  const stats = [
    { label: 'Challenges', value: challenges.length, to: '/challenges' },
    { label: 'Completed', value: completed.length, to: '/challenges' },
    { label: 'Prompts saved', value: prompts.length, to: '/prompts' },
    { label: 'Journal entries', value: entries.length, to: '/journal' },
  ];

  return (
    <div className="space-y-12">
      <section>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          Practice <span className="text-accent">vibe coding</span> with intent.
        </h1>
        <p className="mt-4 text-lg text-ink/70 max-w-2xl">
          A small workshop for getting better at building with Claude Code. Pick a
          challenge, steal a prompt pattern, log what you learned. Repeat.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/challenges" className="btn-primary">Browse challenges</Link>
          <Link to="/prompts" className="btn-ghost">Prompt library</Link>
        </div>
      </section>

      <section className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {stats.map((s) => (
          <Link key={s.label} to={s.to} className="card text-center hover:border-accent/30">
            <div className="text-3xl font-bold">{s.value}</div>
            <div className="text-xs uppercase tracking-wide text-ink/50 mt-1">
              {s.label}
            </div>
          </Link>
        ))}
      </section>

      <section className="grid md:grid-cols-3 gap-4">
        <div className="card">
          <h3 className="font-semibold">1. Pick a challenge</h3>
          <p className="text-sm text-ink/70 mt-2">
            Browse briefs sorted by difficulty and skill area. Each one is small enough
            to finish in a sitting.
          </p>
        </div>
        <div className="card">
          <h3 className="font-semibold">2. Steal a prompt</h3>
          <p className="text-sm text-ink/70 mt-2">
            The prompt library is patterns, not recipes — shapes of effective requests
            you can adapt to anything.
          </p>
        </div>
        <div className="card">
          <h3 className="font-semibold">3. Reflect in the journal</h3>
          <p className="text-sm text-ink/70 mt-2">
            After each session, jot what worked and what didn't. Skills compound when
            you notice them.
          </p>
        </div>
      </section>
    </div>
  );
}
