import { NavLink, Outlet } from 'react-router-dom';

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/challenges', label: 'Challenges' },
  { to: '/prompts', label: 'Prompt library' },
  { to: '/journal', label: 'Journal' },
];

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-ink/10 bg-white/70 backdrop-blur sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <NavLink to="/" className="flex items-center gap-2 group">
            <span className="inline-block h-7 w-7 rounded-lg bg-accent text-white grid place-items-center font-bold">
              v
            </span>
            <span className="font-semibold tracking-tight group-hover:text-accent transition">
              vibe coding practice
            </span>
          </NavLink>
          <nav className="flex items-center gap-1">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.end}
                className={({ isActive }) =>
                  `px-3 py-1.5 rounded-md text-sm font-medium transition ${
                    isActive
                      ? 'bg-ink text-white'
                      : 'text-ink/70 hover:text-ink hover:bg-ink/5'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <div className="max-w-5xl mx-auto px-6 py-10">
          <Outlet />
        </div>
      </main>
      <footer className="border-t border-ink/10 py-6">
        <div className="max-w-5xl mx-auto px-6 text-xs text-ink/50 flex items-center justify-between">
          <span>Built to practice vibe coding with Claude Code.</span>
          <span>Local data only — nothing leaves your browser.</span>
        </div>
      </footer>
    </div>
  );
}
