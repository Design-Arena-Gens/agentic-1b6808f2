import { CtaBanner } from "@/components/cta-banner";
import { Experience } from "@/components/experience";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Impact } from "@/components/impact";
import { Mentors } from "@/components/mentors";
import { Programs } from "@/components/programs";
import { Vision } from "@/components/vision";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden pb-24 pt-6">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-[520px] bg-gradient-to-b from-white/80 via-transparent to-transparent" />
        <div className="absolute left-1/2 top-32 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-gradient-to-r from-blue-500/15 via-indigo-500/10 to-purple-500/15 blur-3xl" />
        <div className="absolute -bottom-40 right-20 h-[520px] w-[520px] rounded-full bg-gradient-to-br from-purple-500/20 via-blue-500/15 to-transparent blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(37,99,235,0.08),transparent_60%)]" />
      </div>

      <div className="px-4 md:px-6">
        <Header />
        <main className="mx-auto mt-12 flex max-w-6xl flex-col gap-24">
          <Hero />
          <Vision />
          <Programs />
          <Experience />
          <Mentors />
          <Impact />
          <CtaBanner />
        </main>
        <Footer />
      </div>
    </div>
  );
}
