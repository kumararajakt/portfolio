import { PROFILE } from '../data/portfolio';

export function Hero() {
  return (
    <section className="mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-12 px-5 py-16 md:grid-cols-[1.2fr_0.9fr] md:py-22">
      <div>
        <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
          <span className="h-2 w-2 rounded-full bg-emerald-500 ring-4 ring-emerald-500/20" aria-hidden="true" />
          {PROFILE.availability}
        </div>

        <h1 className="mb-4 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12] dark:text-slate-100">
          {PROFILE.headline}
        </h1>

        <p className="mb-8 max-w-[54ch] text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-400">
          {PROFILE.subtitle}
        </p>

        <div className="mb-7 flex flex-wrap gap-3.5">
          <a
            href="#projects"
            className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-indigo-500"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-500"
          >
            Get in Touch
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 text-sm text-slate-600 dark:text-slate-400">
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="transition hover:text-indigo-500">
            GitHub
          </a>
          <span aria-hidden="true">/</span>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="transition hover:text-indigo-500">
            LinkedIn
          </a>
          <span aria-hidden="true">/</span>
          <a href={`mailto:${PROFILE.email}`} className="transition hover:text-indigo-500">
            {PROFILE.email}
          </a>
        </div>
      </div>

      <aside
        className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 text-slate-200 shadow-2xl"
        aria-label="Developer profile snippet"
      >
        <div className="flex items-center justify-between border-b border-slate-800 bg-white/[0.02] px-4 py-3">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </div>
          <span className="font-mono text-xs text-slate-400">profile.ts</span>
        </div>

        <pre className="overflow-x-auto p-5 text-[13.5px] leading-relaxed">
          <code>
            <span className="text-purple-400">const</span> <span className="text-slate-200">developer</span> = {'{\n'}
            {'  '}
            <span className="text-sky-300">name</span>: <span className="text-emerald-300">"{PROFILE.name}"</span>,{'\n'}
            {'  '}
            <span className="text-sky-300">role</span>: <span className="text-emerald-300">"{PROFILE.role}"</span>,{'\n'}
            {'  '}
            <span className="text-sky-300">focus</span>: [{'\n'}
            {PROFILE.focus.map((item, idx) => (
              <span key={item}>
                {'    '}
                <span className="text-emerald-300">"{item}"</span>
                {idx < PROFILE.focus.length - 1 ? ',' : ''}
                {'\n'}
              </span>
            ))}
            {'  '}],{'\n'}
            {'  '}
            <span className="text-sky-300">currently</span>:{' '}
            <span className="text-emerald-300">"{PROFILE.currently}"</span>,{'\n'}
            {'  '}
            <span className="text-sky-300">openToWork</span>: <span className="text-amber-300">true</span>
            {'\n}'};
          </code>
        </pre>
      </aside>
    </section>
  );
}
