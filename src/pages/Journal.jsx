import { useState } from 'react';
import { useLocalState } from '../lib/useLocalState.js';
import { challenges } from '../data/challenges.js';

export default function Journal() {
  const [entries, setEntries] = useLocalState('journal-entries', []);
  const [draft, setDraft] = useState({
    challengeId: '',
    whatWorked: '',
    whatStuck: '',
    nextTime: '',
  });

  const submit = (e) => {
    e.preventDefault();
    if (!draft.whatWorked && !draft.whatStuck && !draft.nextTime) return;
    const entry = {
      ...draft,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    setEntries([entry, ...entries]);
    setDraft({ challengeId: '', whatWorked: '', whatStuck: '', nextTime: '' });
  };

  const remove = (id) => {
    if (!confirm('Delete this entry?')) return;
    setEntries(entries.filter((e) => e.id !== id));
  };

  const challengeTitle = (id) => challenges.find((c) => c.id === id)?.title;

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Journal</h1>
        <p className="text-ink/70 mt-2">
          Short reflections after each Claude Code session. Habit &gt; length.
        </p>
      </div>

      <form onSubmit={submit} className="card space-y-4">
        <h2 className="font-semibold">New entry</h2>
        <label className="block text-sm">
          <span className="text-ink/70">Related challenge (optional)</span>
          <select
            value={draft.challengeId}
            onChange={(e) => setDraft({ ...draft, challengeId: e.target.value })}
            className="mt-1 w-full rounded-md border border-ink/15 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
          >
            <option value="">— None —</option>
            {challenges.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
        </label>
        <Field
          label="What worked?"
          value={draft.whatWorked}
          onChange={(v) => setDraft({ ...draft, whatWorked: v })}
          placeholder="A prompt pattern, an approach, a tool…"
        />
        <Field
          label="Where did you (or Claude) get stuck?"
          value={draft.whatStuck}
          onChange={(v) => setDraft({ ...draft, whatStuck: v })}
          placeholder="Hallucinated import? Misread the spec?"
        />
        <Field
          label="What would you try differently next time?"
          value={draft.nextTime}
          onChange={(v) => setDraft({ ...draft, nextTime: v })}
          placeholder="The one change that would have saved 20 minutes."
        />
        <div className="flex justify-end">
          <button type="submit" className="btn-primary">Save entry</button>
        </div>
      </form>

      <section>
        <h2 className="font-semibold mb-3">Past entries ({entries.length})</h2>
        {entries.length === 0 ? (
          <p className="text-sm text-ink/60">
            Nothing here yet. Finish a challenge, then come back.
          </p>
        ) : (
          <ul className="space-y-4">
            {entries.map((e) => (
              <li key={e.id} className="card">
                <div className="flex items-center justify-between">
                  <div className="text-xs text-ink/50">
                    {new Date(e.createdAt).toLocaleString()}
                    {e.challengeId && (
                      <span className="ml-2 tag-accent">{challengeTitle(e.challengeId)}</span>
                    )}
                  </div>
                  <button onClick={() => remove(e.id)} className="text-xs text-ink/40 hover:text-red-500">
                    Delete
                  </button>
                </div>
                <dl className="mt-3 space-y-2 text-sm">
                  {e.whatWorked && <Row term="Worked" desc={e.whatWorked} />}
                  {e.whatStuck && <Row term="Stuck" desc={e.whatStuck} />}
                  {e.nextTime && <Row term="Next time" desc={e.nextTime} />}
                </dl>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

function Field({ label, value, onChange, placeholder }) {
  return (
    <label className="block text-sm">
      <span className="text-ink/70">{label}</span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={2}
        className="mt-1 w-full rounded-md border border-ink/15 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent resize-y"
      />
    </label>
  );
}

function Row({ term, desc }) {
  return (
    <div className="flex gap-3">
      <dt className="w-20 shrink-0 text-ink/50 uppercase tracking-wide text-xs pt-0.5">
        {term}
      </dt>
      <dd className="flex-1 text-ink/80 whitespace-pre-wrap">{desc}</dd>
    </div>
  );
}
