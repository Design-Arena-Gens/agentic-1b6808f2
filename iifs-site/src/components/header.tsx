import Link from "next/link";

const navigation = [
  { label: "Vision", href: "#vision" },
  { label: "Programs", href: "#programs" },
  { label: "Experience", href: "#experience" },
  { label: "Mentors", href: "#mentors" },
  { label: "Impact", href: "#impact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/40 bg-white/70 px-6 py-4 shadow-[0_10px_40px_-20px_rgba(37,99,235,0.55)] transition-colors duration-300 hover:bg-white/85 dark:border-white/10 dark:bg-white/5 md:mt-6">
        <Link href="#" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/40">
            <span className="text-lg font-semibold">I</span>
          </div>
          <div className="leading-tight">
            <p className="text-sm font-medium uppercase tracking-[0.5em] text-muted">
              IIFS
            </p>
            <p className="text-base font-semibold text-foreground">
              Indian Institute of Future Skills
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-muted md:flex">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative pb-1 transition-all duration-300 hover:text-foreground after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-center after:scale-x-0 after:bg-gradient-to-r after:from-blue-400 after:to-indigo-500 after:transition-transform after:duration-300 hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="#programs"
            className="hidden rounded-full border border-blue-200 px-5 py-2 text-sm font-semibold text-blue-600 transition hover:border-blue-500 hover:text-blue-700 md:block"
          >
            Download Prospectus
          </Link>
          <Link
            href="#cta"
            className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-500 px-5 py-2 text-sm font-semibold text-white shadow-[0_18px_35px_-15px_rgba(79,70,229,0.9)] transition hover:shadow-[0_20px_45px_-15px_rgba(79,70,229,1)]"
          >
            Apply for 2025 Cohort
          </Link>
        </div>
      </div>
    </header>
  );
}
