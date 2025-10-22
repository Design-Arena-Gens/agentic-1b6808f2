export function Footer() {
  const links = [
    "Programs",
    "Admissions",
    "Impact Lab",
    "Mentor Guild",
    "Partner with us",
  ];

  return (
    <footer className="mx-auto mt-24 max-w-6xl rounded-[2.5rem] border border-white/30 bg-white/70 px-10 py-12 text-sm text-muted shadow-[0_25px_80px_-50px_rgba(15,23,42,0.75)] backdrop-blur-2xl dark:border-white/10 dark:bg-white/10">
      <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-500 text-lg font-semibold text-white shadow-lg">
              I
            </div>
            <div>
              <p className="text-base font-semibold text-foreground">Indian Institute of Future Skills</p>
              <p className="text-xs uppercase tracking-[0.4em]">Bengaluru · New Delhi · Shillong</p>
            </div>
          </div>
          <p className="max-w-md text-sm">
            © {new Date().getFullYear()} IIFS. We are a public good initiative to rewire India&apos;s
            education system for an AI-native, sustainable future.
          </p>
        </div>
        <div className="grid gap-2 text-sm md:text-right">
          {links.map((link) => (
            <a key={link} href="#programs" className="transition hover:text-blue-600">
              {link}
            </a>
          ))}
          <p className="text-xs text-muted">
            Reach us at <a href="mailto:hello@iifs.in" className="text-blue-600">hello@iifs.in</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
