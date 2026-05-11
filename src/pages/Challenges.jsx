import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { challenges, difficultyOrder, skillLabels } from '../data/challenges.js';
import { useLocalState } from '../lib/useLocalState.js';

const allSkills = Object.keys(skillLabels);

export default function Challenges() {
  const [completed, setCompleted] = useLocalState('completed-challenges', []);
  const [difficulty, setDifficulty] = useState('all');
  const [skill, setSkill] = useState('all');

  const filtered = useMemo(() => {
    return challenges.filter((c) => {
      if (difficulty !== 'all' && c.difficulty !== difficulty) return false;
      if (skill !== 'all' && !c.skills.includes(skill)) return false;
      return true;
    });
  }, [difficulty, skill]);

  const toggle = (id) => {
    setCompleted((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Challenges</h1>
        <p className="text-ink/70 mt-2">
          {filtered.length} brief{filtered.length === 1 ? '' : 's'} — pick one and ship it.
        </p>
      </div>

      <div className="flex flex-wrap gap-3 items-center">
        <Filter
          label="Difficulty"
          value={difficulty}
          onChange={setDifficulty}
          options={[{ value: 'all', label: 'All' }, ...difficultyOrder.map((d) => ({ value: d, label: cap(d) }))]}
        />
        <Filter
          label="Skill"
          value={skill}
          onChange={setSkill}
          options={[
            { value: 'all', label: 'All' },
            ...allSkills.map((s) => ({ value: s, label: skillLabels[s] })),
          ]}
        />
      </div>

      <ul className="grid md:grid-cols-2 gap-4">
        {filtered.map((c) => {
          const isDone = completed.includes(c.id);
          return (
            <li key={c.id} className="card flex flex-col">
              <div className="flex items-start justify-between gap-3">
                <Link to={`/challenges/${c.id}`} className="font-semibold hover:text-accent">
                  {c.title}
                </Link>
                <button
                  onClick={() => toggle(c.id)}
                  className={`text-xs rounded-full px-2.5 py-0.5 font-medium border transition ${
                    isDone
                      ? 'bg-accent text-white border-accent'
                      : 'border-ink/15 text-ink/60 hover:bg-ink/5'
                  }`}
                  aria-pressed={isDone}
                >
                  {isDone ? 'Done' : 'Mark done'}
                </button>
              </div>
              <p className="text-sm text-ink/70 mt-2 flex-1">{c.summary}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                <span className="tag-accent">{cap(c.difficulty)}</span>
                {c.skills.map((s) => (
                  <span key={s} className="tag">{skillLabels[s]}</span>
                ))}
                <span className="tag">~{c.estimatedTime}</span>
              </div>
            </li>
          );
        })}
      </ul>

      {filtered.length === 0 && (
        <p className="text-ink/60 text-sm">No challenges match these filters.</p>
      )}
    </div>
  );
}

function Filter({ label, value, onChange, options }) {
  return (
    <label className="text-sm flex items-center gap-2">
      <span className="text-ink/60">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-md border border-ink/15 bg-white px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

function cap(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
