const mentors = [
  {
    name: "Dr. Aditi Raman",
    role: "Director, National AI Mission · Ex-IIT Bombay",
    expertise: "Responsible AI at scale",
  },
  {
    name: "Kailash Menon",
    role: "CTO, Bharat Digital Infrastructure",
    expertise: "Digital public goods",
  },
  {
    name: "Sana Iqbal",
    role: "Founder, Regen Planet Labs",
    expertise: "Climate intelligence",
  },
  {
    name: "Rishabh Chatterjee",
    role: "Head of AI Research, Swasth Alliance",
    expertise: "Healthcare systems",
  },
  {
    name: "Meera Krishnan",
    role: "Policy Fellow, NITI Aayog",
    expertise: "Foresight & Futures",
  },
  {
    name: "Dr. Anand K Rao",
    role: "Chair, SpaceTech Innovation Council",
    expertise: "Satellite & robotics",
  },
];

export function Mentors() {
  return (
    <section id="mentors" className="mx-auto mt-28 max-w-6xl">
      <div className="flex flex-col gap-4 text-center md:flex-row md:items-end md:justify-between md:text-left">
        <div>
          <span className="inline-flex items-center rounded-full bg-purple-100/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-purple-700 dark:bg-purple-500/10 dark:text-purple-200">
            Mentor Guild
          </span>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
            Builders, policy shapers, and researchers guiding every cohort.
          </h2>
        </div>
        <p className="text-sm text-muted md:w-[40%]">
          A curated guild of 300+ mentors ensures each learner is co-creating with the sharpest minds
          across sectors, bringing global expertise with deep local context.
        </p>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {mentors.map((mentor) => (
          <div
            key={mentor.name}
            className="rounded-3xl border border-white/40 bg-white/80 p-6 shadow-[0_20px_70px_-45px_rgba(147,51,234,0.7)] transition hover:-translate-y-1 dark:border-white/10 dark:bg-white/10"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 text-sm font-semibold text-white shadow-lg">
              {mentor.name
                .split(" ")
                .map((token) => token[0])
                .join("")
                .slice(0, 2)}
            </div>
            <p className="mt-6 text-lg font-semibold text-foreground">{mentor.name}</p>
            <p className="mt-2 text-sm text-muted">{mentor.role}</p>
            <p className="mt-4 inline-flex rounded-full bg-purple-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-purple-600 dark:bg-purple-500/20 dark:text-purple-200">
              {mentor.expertise}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
