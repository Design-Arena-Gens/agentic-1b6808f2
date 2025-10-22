export function CtaBanner() {
  return (
    <section
      id="cta"
      className="mx-auto mt-28 max-w-6xl overflow-hidden rounded-[3rem] border border-blue-200/50 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-10 py-16 shadow-[0_40px_120px_-50px_rgba(37,99,235,0.9)] text-white"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.4em] text-white/70">
            Admissions 2025 · Cohort 01
          </p>
          <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-5xl">
            Be the catalyst for India&apos;s future-ready transformation.
          </h2>
          <p className="text-sm text-white/80 md:text-base">
            Applications close 15 March 2025. Scholarships available for women innovators, rural
            leaders, and public service intrapreneurs. Cohort begins April 2025 at our Bengaluru
            Future Skills Campus.
          </p>
        </div>
        <div className="flex flex-col gap-3 md:items-end">
          <a
            href="https://forms.gle/"
            className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3 text-sm font-semibold text-blue-700 transition hover:-translate-y-0.5 hover:bg-blue-50"
          >
            Start Application
          </a>
          <a
            href="#programs"
            className="inline-flex items-center justify-center rounded-full border border-white/40 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Book a Discovery Call
          </a>
        </div>
      </div>
    </section>
  );
}
