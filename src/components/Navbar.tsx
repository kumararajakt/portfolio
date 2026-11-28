import { useState } from 'react';
import { PROFILE } from '../data/portfolio';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      id="top"
      className="sticky top-0 z-40 border-b border-slate-200/80 bg-slate-50/80 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#0b0f19]/80"
    >
      <nav className="mx-auto flex h-17 w-full max-w-5xl items-center justify-between px-5" aria-label="Primary">
        <a href="#top" className="inline-flex items-center gap-2 font-bold tracking-tight text-slate-900 dark:text-slate-100">
          <span className="rounded-md bg-indigo-500/15 px-2 py-1 font-mono text-xs text-indigo-600 dark:text-indigo-400">
            &lt;/&gt;
          </span>
          <span>{PROFILE.brand}</span>
        </a>

        <button
          type="button"
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 sm:hidden"
          aria-expanded={menuOpen}
          aria-controls="nav-links"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="h-0.5 w-4 rounded bg-slate-800 dark:bg-slate-200" />
          <span className="h-0.5 w-4 rounded bg-slate-800 dark:bg-slate-200" />
        </button>

        <div
          id="nav-links"
          className={`${
            menuOpen ? 'flex' : 'hidden'
          } absolute top-17 right-0 left-0 flex-col items-start gap-4 border-b border-slate-200 bg-white px-6 py-5 dark:border-slate-800 dark:bg-slate-900 sm:static sm:flex sm:flex-row sm:items-center sm:gap-7 sm:border-0 sm:bg-transparent sm:p-0 dark:sm:bg-transparent`}
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-slate-100"
            >
              {link.label}
            </a>
          ))}

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            onClick={() => setMenuOpen(false)}
            className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-slate-100"
          >
            GitHub
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-800 transition hover:-translate-y-0.5 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-500"
          >
            {theme === 'dark' ? (
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            ) : (
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" />
              </svg>
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}
