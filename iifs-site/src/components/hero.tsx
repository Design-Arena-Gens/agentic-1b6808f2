export function Hero() {
  const highlights = [
    { stat: "60+", label: "AI-first micro degrees" },
    { stat: "120K+", label: "Learners across 28 states" },
    { stat: "300+", label: "Industry mentors & partners" },
  ];

  return (
    <section className="relative overflow-hidden rounded-[3rem] border border-white/60 bg-white/80 px-10 pb-20 pt-16 shadow-[0_40px_120px_-45px_rgba(15,23,42,0.65)] backdrop-blur-xl dark:border-white/10 dark:bg-white/5 md:px-16 md:pt-20">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-16 top-10 h-56 w-56 rounded-full bg-gradient-to-br from-blue-500/40 via-indigo-400/30 to-transparent blur-3xl" />
        <div className="absolute -bottom-24 right-0 h-64 w-64 rounded-full bg-gradient-to-tl from-purple-500/30 to-blue-400/20 blur-3xl" />
        <div className="absolute inset-10 rounded-[2.5rem] border border-white/20" />
      </div>

      <div className="relative mx-auto max-w-4xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-blue-600 dark:border-blue-500/40 dark:bg-blue-500/10 dark:text-blue-200">
          Future of Learning
        </span>
        <h1 className="mt-6 text-balance text-4xl font-semibold tracking-tight text-foreground md:text-6xl">
          Reimagining Indian education with{" "}
          <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-500 bg-clip-text text-transparent">
            AI-native
          </span>{" "}
          learning experiences.
        </h1>
        <p className="mt-6 text-balance text-lg text-muted md:text-xl">
          IIFS builds future-proof talent by weaving generative AI, systems thinking, and
          industry studio projects into every classroom. We are architecting a national movement
          for lifelong learning, innovation, and equitable growth.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#programs"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-500 px-7 py-3 text-sm font-semibold text-white shadow-[0_20px_45px_-20px_rgba(79,70,229,0.95)] transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-[0_30px_60px_-20px_rgba(79,70,229,1)]"
          >
            Explore Future Skills Tracks
          </a>
          <a
            href="#vision"
            className="inline-flex items-center justify-center rounded-full border border-blue-200 bg-white/70 px-7 py-3 text-sm font-semibold text-blue-600 transition hover:border-blue-500 hover:text-blue-700 dark:border-white/10 dark:bg-white/5 dark:text-blue-200"
          >
            Discover the IIFS Blueprint
          </a>
        </div>
      </div>

      <div className="relative mt-16 grid gap-6 rounded-3xl border border-blue-100 bg-white/60 p-6 shadow-[0_30px_90px_-40px_rgba(37,99,235,1)] dark:border-white/10 dark:bg-white/5 sm:grid-cols-3">
        {highlights.map((highlight) => (
          <div
            key={highlight.label}
            className="rounded-3xl border border-blue-100 bg-white/80 p-6 text-center shadow-[0_25px_70px_-35px_rgba(37,99,235,0.8)] transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_30px_80px_-35px_rgba(37,99,235,1)] dark:border-white/10 dark:bg-white/10"
          >
            <p className="text-3xl font-semibold text-foreground md:text-4xl">
              {highlight.stat}
            </p>
            <p className="mt-2 text-sm font-medium uppercase tracking-[0.35em] text-muted">
              {highlight.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
