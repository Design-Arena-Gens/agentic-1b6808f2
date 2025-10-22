const phases = [
  {
    title: "1. Discovery",
    summary: "AI-guided diagnostics craft a personalised skill graph and co-create a learning roadmap with mentors.",
    metrics: ["Skill genome scan", "AI-led cohort onboarding", "Civic impact immersion"],
  },
  {
    title: "2. Studio Residencies",
    summary:
      "Learners co-build prototypes in live studios hosted by partner industries, state innovation labs, and social enterprises.",
    metrics: ["Live multi-city studios", "Mentor guild every fortnight", "National innovation showcase"],
  },
  {
    title: "3. Impact Launchpad",
    summary:
      "Ideas move into real deployment with access to venture partners, policy pilots, and job placement squads.",
    metrics: ["Future of Work cells", "National fellowships & grants", "Placement + entrepreneurship pathways"],
  },
];

export function Experience() {
  return (
    <section
      id="experience"
      className="relative mx-auto mt-28 max-w-6xl overflow-hidden rounded-[3rem] border border-white/30 bg-white/70 px-10 py-16 shadow-[0_32px_100px_-40px_rgba(14,116,144,0.6)] backdrop-blur-2xl dark:border-white/10 dark:bg-white/5 md:px-20"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-gradient-to-br from-sky-500/20 via-blue-500/10 to-transparent blur-3xl" />
        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-gradient-to-tr from-blue-500/20 via-indigo-500/15 to-transparent blur-3xl" />
      </div>

      <div className="relative grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
            Cohort journeys engineered for inspiration, experimentation, and national impact.
          </h2>
          <p className="mt-4 text-lg text-muted">
            Every learner moves through a human + AI guided journey. We combine adaptive curriculum,
            community rituals, and on-ground immersions to transform intent into real impact projects.
          </p>

          <div className="mt-10 space-y-8">
            {phases.map((phase) => (
              <div
                key={phase.title}
                className="rounded-[1.75rem] border border-white/40 bg-white/90 p-6 shadow-[0_24px_70px_-45px_rgba(59,130,246,0.8)] transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/10"
              >
                <h3 className="text-lg font-semibold text-foreground">{phase.title}</h3>
                <p className="mt-2 text-sm text-muted">{phase.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-muted">
                  {phase.metrics.map((metric) => (
                    <li
                      key={metric}
                      className="rounded-full border border-blue-200/60 px-4 py-1 transition hover:border-blue-500 hover:text-blue-600 dark:border-white/10 dark:text-blue-200"
                    >
                      {metric}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="relative rounded-[2.75rem] border border-white/20 bg-gradient-to-br from-blue-500/10 via-indigo-500/15 to-purple-500/10 p-10 text-sm text-muted shadow-[0_24px_80px_-50px_rgba(14,116,144,0.6)] dark:border-white/10">
          <h3 className="text-foreground">Future Skills Stack</h3>
          <p className="mt-3 text-xs uppercase tracking-[0.3em] text-blue-500">
            Generative AI · Systems Thinking · Design Futures
          </p>
          <div className="mt-8 space-y-5">
            <div className="glass-panel relative rounded-2xl p-4">
              <p className="text-sm font-semibold text-foreground">AI Copilot Layer</p>
              <p className="mt-2 text-xs text-muted">
                Personalised nudges, instant feedback on assignments, and multilingual copilots
                ensure agencies for every learner.
              </p>
            </div>
            <div className="glass-panel relative rounded-2xl p-4">
              <p className="text-sm font-semibold text-foreground">Mentor Guilds</p>
              <p className="mt-2 text-xs text-muted">
                1:6 mentor ratio with leaders from ISRO, MeitY, IITs, and India&apos;s fastest-growing
                startups.
              </p>
            </div>
            <div className="glass-panel relative rounded-2xl p-4">
              <p className="text-sm font-semibold text-foreground">National Sandboxes</p>
              <p className="mt-2 text-xs text-muted">
                Pilots designed with state governments &amp; industry partners to validate outcomes and
                unlock scale.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
