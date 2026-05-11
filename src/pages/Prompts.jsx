import { useMemo, useState } from 'react';
import { promptCategories, prompts } from '../data/prompts.js';

export default function Prompts() {
  const [active, setActive] = useState('all');
  const [copied, setCopied] = useState(null);

  const filtered = useMemo(() => {
    if (active === 'all') return prompts;
    return prompts.filter((p) => p.category === active);
  }, [active]);

  const copy = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(null), 1500);
    } catch {
      // ignore
    }
  };

  const tabs = [{ id: 'all', label: 'All' }, ...promptCategories];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Prompt library</h1>
        <p className="text-ink/70 mt-2">
          Patterns for talking to Claude Code effectively. Adapt them — don't just paste.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActive(t.id)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium border transition ${
              active === t.id
                ? 'bg-ink text-white border-ink'
                : 'border-ink/15 text-ink/70 hover:bg-ink/5'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <ul className="space-y-4">
        {filtered.map((p) => (
          <li key={p.id} className="card">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold">{p.title}</h3>
                <p className="text-sm text-ink/60 mt-1">{p.why}</p>
              </div>
              <button
                onClick={() => copy(p.prompt, p.id)}
                className="btn-ghost text-xs shrink-0"
              >
                {copied === p.id ? 'Copied!' : 'Copy prompt'}
              </button>
            </div>
            <pre className="mt-4 rounded-lg bg-ink/5 p-4 text-xs leading-relaxed whitespace-pre-wrap font-mono">
{p.prompt}
            </pre>
          </li>
        ))}
      </ul>
    </div>
  );
}
