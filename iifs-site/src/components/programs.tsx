const tracks = [
  {
    title: "AI & Data Leadership",
    duration: "12 months · Hybrid",
    description:
      "Architect multi-agent systems, data trust frameworks, and responsible AI policies for large-scale adoption across India’s public and private sectors.",
    outcomes: ["National AI policy residency", "Capstone with Digital India partners", "Mentorship by CTO guild"],
  },
  {
    title: "Climate & Sustainable Engineering",
    duration: "9 months · Immersive",
    description:
      "Build intelligent climate solutions that blend earth observation, robotics, and circular design to power resilient communities.",
    outcomes: ["Field labs in coastal & agrarian zones", "ESG analytics playbook", "Industry studio with green-tech unicorns"],
  },
  {
    title: "Healthcare Intelligence & BioTech",
    duration: "10 months · Blended",
    description:
      "Design AI-native healthcare systems combining precision diagnostics, bio-informatics, and accessible patient experience journeys.",
    outcomes: ["AI+Bio innovation hackathons", "Clinical validation pathways", "Mentor support from national institutes"],
  },
];

const microCredentials = [
  "National Digital Public Infrastructure",
  "Future of Work + Cognitive Apprenticeship",
  "Ethics, Policy & Foresight for Emerging Tech",
  "Vernacular Design & Inclusive Interfaces",
];

export function Programs() {
  return (
    <section id="programs" className="mx-auto mt-28 max-w-6xl">
      <div className="text-center md:text-left">
        <span className="inline-flex items-center rounded-full bg-indigo-100/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-indigo-700 dark:bg-indigo-400/10 dark:text-indigo-200">
          Programs
        </span>
        <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
          Future Skills Tracks engineered with industry, academia, and the public sector.
        </h2>
        <p className="mt-4 text-lg text-muted md:w-3/4">
          Each track integrates AI-native curriculum, live studio residencies, mentor councils, and
          national missions—ensuring every learner delivers measurable impact within 12 weeks of
          onboarding.
        </p>
      </div>

      <div className="mt-14 grid gap-8 md:grid-cols-3">
        {tracks.map((track) => (
          <div
            key={track.title}
            className="gradient-border relative overflow-hidden rounded-[2.25rem] bg-white/80 p-8 shadow-[0_28px_80px_-50px_rgba(79,70,229,0.7)] backdrop-blur-xl dark:bg-white/10"
          >
            <div className="relative space-y-5">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted">
                  {track.duration}
                </p>
                <h3 className="mt-3 text-xl font-semibold text-foreground">{track.title}</h3>
              </div>
              <p className="text-sm leading-relaxed text-muted">{track.description}</p>
              <ul className="space-y-2 text-sm text-foreground/90">
                {track.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2">
                    <span className="mt-1 inline-flex h-2.5 w-2.5 shrink-0 rounded-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#cta"
                className="inline-flex items-center font-semibold text-blue-600 transition hover:text-blue-800 dark:text-blue-200 dark:hover:text-blue-100"
              >
                View curriculum →
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 rounded-[2.5rem] border border-white/20 bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 px-8 py-10 text-center shadow-[0_25px_90px_-45px_rgba(14,116,144,0.6)] dark:border-white/10 dark:from-blue-500/10 dark:via-indigo-500/10 dark:to-purple-500/10 md:text-left">
        <h3 className="text-lg font-semibold text-foreground">
          Stackable national micro-credentials
        </h3>
        <p className="mt-2 text-sm text-muted md:w-2/3">
          Earn credits that align with National Credit Framework (NCrF) &amp; accelerate your
          transitions from university to workforce to entrepreneurship.
        </p>
        <div className="mt-6 grid gap-3 md:grid-cols-2">
          {microCredentials.map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-blue-200/70 bg-white/80 px-4 py-3 text-sm font-medium text-foreground shadow-sm dark:border-white/10 dark:bg-white/5"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
