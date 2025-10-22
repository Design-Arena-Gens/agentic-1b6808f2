const impactMetrics = [
  {
    label: "Young innovators funded",
    value: "1,400",
    detail: "Backed through Future Skills fellowships & state innovation programs.",
  },
  {
    label: "District transformation labs",
    value: "42",
    detail: "Live sandboxes across healthcare, climate, agriculture, and skilling.",
  },
  {
    label: "Employment & venture outcomes",
    value: "87%",
    detail: "Learners launch startups, secure roles, or enter policy fellowships within 90 days.",
  },
];

const voices = [
  {
    quote:
      "IIFS helped our district launch an AI-powered agri-advisory that now supports 65,000 farmers weekly. Their learners work with deep empathy.",
    name: "Arpita Das",
    role: "Mission Director, Assam Start-up Mission",
  },
  {
    quote:
      "Our studio cohort built a multilingual health navigation bot deployed across 34 clinics. Their pace and systems thinking are unmatched.",
    name: "Dr. Rohan Kulkarni",
    role: "Head of Innovation, Swasth Alliance",
  },
];

export function Impact() {
  return (
    <section id="impact" className="mx-auto mt-28 max-w-6xl">
      <div className="rounded-[3rem] border border-white/40 bg-gradient-to-br from-blue-500/15 via-indigo-500/10 to-purple-500/15 px-10 py-16 shadow-[0_40px_120px_-60px_rgba(14,116,144,0.7)] dark:border-white/10">
        <div className="flex flex-col gap-16 lg:flex-row lg:items-center lg:justify-between">
          <div className="lg:w-[42%]">
            <span className="inline-flex items-center rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-blue-100">
              Tangible Impact
            </span>
            <h2 className="mt-5 text-balance text-3xl font-semibold tracking-tight text-white md:text-5xl">
              A national movement turning ideas into jobs, ventures, and policy change.
            </h2>
            <p className="mt-4 text-sm text-blue-50/80">
              We create measurable, equitable impact by partnering with governments, industry, and
              community organisations. Every cohort ships a portfolio of live pilots that keep
              scaling beyond graduation.
            </p>
          </div>

          <div className="grid gap-6 lg:w-[50%]">
            <div className="grid gap-6 sm:grid-cols-3">
              {impactMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-3xl border border-white/20 bg-white/10 p-6 text-white shadow-lg shadow-blue-950/30 backdrop-blur-xl"
                >
                  <p className="text-3xl font-semibold">{metric.value}</p>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.2em] text-blue-100">
                    {metric.label}
                  </p>
                  <p className="mt-3 text-xs text-blue-100/80">{metric.detail}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-4">
              {voices.map((voice) => (
                <blockquote
                  key={voice.name}
                  className="rounded-[1.75rem] border border-white/25 bg-white/10 p-6 text-sm text-white/90 shadow-[0_25px_70px_-45px_rgba(2,6,23,0.7)] backdrop-blur-xl"
                >
                  “{voice.quote}”
                  <footer className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-blue-100">
                    {voice.name} · {voice.role}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
