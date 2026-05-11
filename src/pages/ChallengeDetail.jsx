import { useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { challenges, skillLabels } from '../data/challenges.js';
import { useLocalState } from '../lib/useLocalState.js';

export default function ChallengeDetail() {
  const { id } = useParams();
  const challenge = challenges.find((c) => c.id === id);
  const [completed, setCompleted] = useLocalState('completed-challenges', []);
  const [copied, setCopied] = useState(null);

  if (!challenge) return <Navigate to="/challenges" replace />;

  const isDone = completed.includes(challenge.id);
  const toggle = () =>
    setCompleted((prev) =>
      prev.includes(challenge.id) ? prev.filter((x) => x !== challenge.id) : [...prev, challenge.id]
    );

  const copy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(null), 1500);
    } catch {
      // ignore
    }
  };

  return (
    <article className="space-y-8">
      <div>
        <Link to="/challenges" className="text-sm text-ink/60 hover:text-accent">
          ← All challenges
        </Link>
        <div className="mt-3 flex items-start justify-between gap-4">
          <h1 className="text-3xl font-bold tracking-tight">{challenge.title}</h1>
          <button
            onClick={toggle}
            className={isDone ? 'btn-primary' : 'btn-ghost'}
            aria-pressed={isDone}
          >
            {isDone ? '✓ Done' : 'Mark done'}
          </button>
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className="tag-accent">{cap(challenge.difficulty)}</span>
          {challenge.skills.map((s) => (
            <span key={s} className="tag">{skillLabels[s]}</span>
          ))}
          <span className="tag">~{challenge.estimatedTime}</span>
        </div>
      </div>

      <section className="card">
        <h2 className="font-semibold mb-2">The brief</h2>
        <pre className="whitespace-pre-wrap text-sm text-ink/80 font-sans leading-relaxed">
{challenge.brief}
        </pre>
      </section>

      <section className="card">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">Starter prompt</h2>
          <button
            onClick={() => copy(challenge.promptStarter, 'prompt')}
            className="btn-ghost text-xs"
          >
            {copied === 'prompt' ? 'Copied!' : 'Copy'}
          </button>
        </div>
        <p className="text-sm text-ink/60 mt-1">
          Paste this into Claude Code as a starting point. Then improve on it — half the
          practice is editing the prompt.
        </p>
        <pre className="mt-3 rounded-lg bg-ink text-paper p-4 text-xs overflow-x-auto">
{challenge.promptStarter}
        </pre>
      </section>

      <section className="card">
        <h2 className="font-semibold">After you finish</h2>
        <p className="text-sm text-ink/70 mt-2">
          Head to the{' '}
          <Link to="/journal" className="text-accent hover:underline">journal</Link>{' '}
          and jot a few notes: what went well, where Claude got stuck, what you'd prompt
          differently next time.
        </p>
      </section>
    </article>
  );
}

function cap(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
