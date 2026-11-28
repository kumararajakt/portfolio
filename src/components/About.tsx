import { SKILL_GROUPS } from '../data/portfolio';

export function About() {
  return (
    <section id="about" className="mx-auto w-full max-w-5xl border-t border-slate-200 px-5 py-18 dark:border-slate-800">
      <div className="mb-9">
        <span className="mb-1.5 inline-block font-mono text-xs text-indigo-600 dark:text-indigo-400">01 / About</span>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
          Engineering with clarity and craft
        </h2>
      </div>

      <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-[1fr_1.15fr]">
        <div className="space-y-4 text-slate-600 dark:text-slate-400">
          <p>
            I enjoy turning complex problems into simple, maintainable software. Over the past few years, I&apos;ve
            worked across the stack — designing intuitive front-end experiences, building high-throughput APIs, and
            automating developer workflows.
          </p>
          <p>
            When I&apos;m not writing code, I like exploring systems programming, contributing to open-source tooling,
            and refining my Linux/terminal setup.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.label}
              className="rounded-2xl border border-slate-200 bg-white p-4.5 dark:border-slate-800 dark:bg-slate-900"
            >
              <h3 className="mb-3 text-sm font-semibold text-slate-900 dark:text-slate-100">{group.label}</h3>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-400"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
