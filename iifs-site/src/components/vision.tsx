const pillars = [
  {
    title: "AI-as-a-copilot pedagogy",
    description:
      "Adaptive learning journeys pair every learner with AI mentors, nudging them through curated knowledge and personalised studio challenges.",
    points: ["Personalised skill graphs", "Conversational assessments", "Ethical AI literacy"],
  },
  {
    title: "Studios over classrooms",
    description:
      "Each cohort co-creates audacious prototypes guided by industry builders, policy shapers, and research labs across India’s innovation hubs.",
    points: ["Capstone innovation sprints", "Mentor councils", "Open innovation showcase"],
  },
  {
    title: "Equity at national scale",
    description:
      "Levelling the playing field with inclusive access, vernacular-first content, and outcome-based fellowships for emerging Bharat.",
    points: ["Vernacular learning pods", "Future Skills scholarships", "Jobs-to-entrepreneurship pipeline"],
  },
];

export function Vision() {
  return (
    <section id="vision" className="mx-auto mt-28 max-w-6xl space-y-12">
      <div className="space-y-4 text-center md:text-left">
        <span className="inline-flex items-center rounded-full bg-blue-100/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-blue-700 dark:bg-blue-500/10 dark:text-blue-200">
          Why IIFS
        </span>
        <h2 className="text-balance text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
          A national blueprint to accelerate India&apos;s leap into the future economy.
        </h2>
        <p className="text-lg text-muted md:w-3/4">
          We are building India’s open platform for lifelong upskilling. By uniting public policy,
          deep-tech R&amp;D, and grassroots youth innovators, IIFS unlocks future-ready careers for every
          learner—whether from metro cities or tier-3 towns.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {pillars.map((pillar) => (
          <article
            key={pillar.title}
            className="group relative overflow-hidden rounded-3xl border border-blue-100 bg-gradient-to-br from-white via-white to-blue-50/40 p-8 shadow-[0_30px_90px_-60px_rgba(15,23,42,0.7)] transition-transform duration-500 hover:-translate-y-1 hover:border-blue-300 dark:border-white/10 dark:from-white/5 dark:via-white/2 dark:to-blue-500/5"
          >
            <div className="absolute inset-0 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/15 via-indigo-500/10 to-purple-500/15" />
            </div>
            <h3 className="relative text-lg font-semibold text-foreground">
              {pillar.title}
            </h3>
            <p className="relative mt-4 text-sm leading-relaxed text-muted">{pillar.description}</p>
            <ul className="relative mt-6 space-y-3 text-sm text-foreground/90">
              {pillar.points.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <span className="mt-1 inline-flex h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
