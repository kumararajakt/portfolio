import { EXPERIENCES } from '../data/portfolio';

export function Experience() {
  return (
    <section id="experience" className="mx-auto w-full max-w-5xl border-t border-slate-200 px-5 py-18 dark:border-slate-800">
      <div className="mb-9">
        <span className="mb-1.5 inline-block font-mono text-xs text-indigo-600 dark:text-indigo-400">
          02 / Experience
        </span>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
          Where I&apos;ve worked
        </h2>
      </div>

      <div className="flex flex-col gap-5">
        {EXPERIENCES.map((item) => (
          <article
            key={`${item.company}-${item.period}`}
            className="grid grid-cols-1 gap-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 md:grid-cols-[220px_1fr] md:gap-6"
          >
            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400">{item.period}</span>
              <span className="text-sm font-medium text-slate-600 dark:text-slate-400">{item.company}</span>
            </div>
            <div>
              <h3 className="mb-1.5 text-base font-semibold text-slate-900 dark:text-slate-100">{item.role}</h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.summary}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
