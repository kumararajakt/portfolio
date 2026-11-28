import { useState } from 'react';
import { PROJECTS, type ProjectCategory } from '../data/portfolio';

type FilterValue = 'all' | ProjectCategory;

const FILTERS: { label: string; value: FilterValue }[] = [
  { label: 'All', value: 'all' },
  { label: 'KDE / Kirigami', value: 'kde' },
  { label: 'React & Node.js', value: 'web' },
  { label: 'Systems / Rust', value: 'systems' },
];

export function Projects() {
  const [filter, setFilter] = useState<FilterValue>('all');

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((project) => project.category === filter);

  return (
    <section id="projects" className="mx-auto w-full max-w-5xl border-t border-slate-200 px-5 py-18 dark:border-slate-800">
      <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="mb-1.5 inline-block font-mono text-xs text-indigo-600 dark:text-indigo-400">
            02 / Projects
          </span>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
            Selected work
          </h2>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
          {FILTERS.map((item) => {
            const active = filter === item.value;
            return (
              <button
                key={item.value}
                type="button"
                onClick={() => setFilter(item.value)}
                className={`cursor-pointer rounded-lg border px-3.5 py-1.5 text-xs font-medium transition ${
                  active
                    ? 'border-indigo-500 bg-indigo-500/15 text-indigo-600 dark:text-indigo-300'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 dark:hover:border-slate-700 dark:hover:text-slate-100'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
          >
            <div>
              <div className="mb-3 flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400">{project.categoryLabel}</span>
                <div className="flex gap-3.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} GitHub`}
                    className="transition hover:text-slate-900 dark:hover:text-slate-100"
                  >
                    Code
                  </a>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} Live Demo`}
                      className="transition hover:text-slate-900 dark:hover:text-slate-100"
                    >
                      Live &nearr;
                    </a>
                  )}
                </div>
              </div>

              <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-slate-100">{project.title}</h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{project.description}</p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
