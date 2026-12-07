import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, BookOpen, Check, Compass, Play, Sparkles, WandSparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AI Academy — Make AI make sense" },
      { name: "description", content: "A practical, beginner-friendly path to using AI with confidence." },
      { property: "og:title", content: "AI Academy — Make AI make sense" },
      { property: "og:description", content: "A practical, beginner-friendly path to using AI with confidence." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const principles = [
    { icon: Compass, title: "Start with the basics", text: "Understand what AI can do, in language that feels clear from day one." },
    { icon: WandSparkles, title: "Learn by trying", text: "Turn ideas into useful prompts and see how small changes improve the result." },
    { icon: BookOpen, title: "Build real confidence", text: "Follow concise lessons at your own pace and return whenever you need a refresher." },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <Link to="/" className="flex items-center gap-3" aria-label="AI Academy home">
            <span className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground shadow-[var(--shadow-electric)]">
              <Sparkles aria-hidden="true" className="size-5" />
            </span>
            <span className="font-display text-sm font-bold tracking-[0.18em]">AI ACADEMY</span>
          </Link>
          <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex" aria-label="Main navigation">
            <a className="transition-colors hover:text-foreground" href="#approach">The approach</a>
            <a className="transition-colors hover:text-foreground" href="#preview">Preview</a>
            <Link className="transition-colors hover:text-foreground" to="/subscribe">Membership</Link>
          </nav>
          <Link to="/subscribe" className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-4 py-2.5 text-sm font-semibold text-foreground transition hover:border-primary/60 hover:bg-secondary">
            Get started <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </header>

      <section className="relative isolate border-b border-border/60">
        <div aria-hidden="true" className="landing-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[680px] opacity-70" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-36 top-12 -z-10 size-[520px] rounded-full bg-accent/10 blur-[120px]" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-24 pt-16 sm:px-8 sm:pt-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-32 lg:pt-28">
          <div className="max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-2 text-xs font-semibold tracking-wide text-primary">
              <span className="size-1.5 rounded-full bg-primary shadow-[0_0_14px_var(--primary)]" />
              YOUR FIRST STEP INTO AI
            </div>
            <h1 className="font-display text-5xl font-semibold leading-[1.02] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
              Make AI make <span className="gradient-text">sense.</span>
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-muted-foreground sm:text-xl">
              A practical, friendly place to start learning AI—without the jargon, overwhelm, or tech background.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link to="/subscribe" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-[var(--shadow-electric)] transition hover:-translate-y-0.5 hover:brightness-105">
                Start learning <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <a href="#preview" className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-semibold text-foreground transition hover:bg-secondary">
                <Play aria-hidden="true" className="size-4 fill-current" /> See the preview
              </a>
            </div>
            <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2"><Check aria-hidden="true" className="size-4 text-primary" /> Made for beginners</span>
              <span className="inline-flex items-center gap-2"><Check aria-hidden="true" className="size-4 text-primary" /> Learn at your pace</span>
            </div>
          </div>

          <div id="preview" className="relative mx-auto w-full max-w-xl scroll-mt-28">
            <div aria-hidden="true" className="absolute -inset-4 rounded-[2rem] bg-[var(--gradient-electric)] opacity-20 blur-2xl" />
            <div className="glow-panel relative overflow-hidden rounded-[1.6rem] border border-border bg-card p-3 sm:p-4">
              <div role="img" aria-label="Demo video area. The preview will appear here after it is uploaded." className="video-orbit relative grid aspect-[1.36/1] place-items-center overflow-hidden rounded-[1.15rem] border border-border/70">
                <div aria-hidden="true" className="absolute inset-0 opacity-60">
                  <div className="absolute left-1/2 top-1/2 size-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/25" />
                  <div className="absolute left-1/2 top-1/2 size-[200px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/30" />
                  <div className="absolute left-1/2 top-1/2 size-[116px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-electric/35" />
                </div>
                <div className="relative flex flex-col items-center text-center">
                  <span className="mb-5 grid size-[68px] place-items-center rounded-full border border-primary/40 bg-primary/10 text-primary shadow-[0_0_38px_-12px_var(--primary)]">
                    <Play aria-hidden="true" className="ml-1 size-7 fill-current" />
                  </span>
                  <span className="font-display text-xl font-semibold">A first look at AI Academy</span>
                  <span className="mt-2 text-sm text-muted-foreground">Your demo video will appear here</span>
                </div>
                <span className="absolute bottom-4 left-4 rounded-full border border-border/70 bg-background/70 px-3 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-muted-foreground backdrop-blur">PREVIEW LESSON</span>
                <span className="absolute right-4 top-4 size-2 rounded-full bg-primary shadow-[0_0_16px_var(--primary)]" />
              </div>
              <div className="flex items-center justify-between gap-4 px-2 pb-1 pt-4 sm:px-1">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">A little less mystery</p>
                  <p className="mt-1 text-sm font-medium">A clear start, one lesson at a time.</p>
                </div>
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary text-primary"><Sparkles aria-hidden="true" className="size-5" /></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="approach" className="scroll-mt-20 px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold tracking-[0.2em] text-primary">A BETTER WAY TO BEGIN</span>
            <h2 className="font-display mt-5 text-3xl font-semibold tracking-[-0.04em] sm:text-5xl">Curiosity is enough to get started.</h2>
            <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg">AI can feel like a lot. AI Academy breaks it into small, useful ideas you can put to work right away.</p>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {principles.map(({ icon: Icon, title, text }, index) => (
              <article key={title} className="group rounded-2xl border border-border bg-card/70 p-7 transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-card">
                <span className="grid size-12 place-items-center rounded-xl bg-secondary text-primary transition group-hover:bg-primary group-hover:text-primary-foreground"><Icon aria-hidden="true" className="size-5" /></span>
                <span className="mt-7 block text-xs font-semibold tracking-[0.16em] text-muted-foreground">0{index + 1}</span>
                <h3 className="font-display mt-2 text-xl font-semibold">{title}</h3>
                <p className="mt-3 leading-7 text-muted-foreground">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-24 sm:px-8 lg:pb-32">
        <div className="mx-auto grid max-w-7xl gap-10 overflow-hidden rounded-[2rem] border border-border bg-card px-7 py-10 md:grid-cols-[1fr_auto] md:items-center md:px-12 md:py-14">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-electric"><ArrowDown aria-hidden="true" className="size-4" /> SMALL STEPS. REAL MOMENTUM.</span>
            <h2 className="font-display mt-4 max-w-2xl text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Learn what AI can do for you.</h2>
            <p className="mt-4 max-w-xl leading-7 text-muted-foreground">Join a learning space made for people who are ready to explore, experiment, and get more comfortable with AI.</p>
          </div>
          <Link to="/subscribe" className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-primary px-6 py-3.5 font-semibold text-primary-foreground shadow-[var(--shadow-electric)] transition hover:-translate-y-0.5 hover:brightness-105 md:self-center">
            Explore membership <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </section>

      <footer className="border-t border-border px-5 py-7 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 text-sm text-muted-foreground sm:flex-row sm:items-center">
          <span className="font-display font-bold tracking-[0.16em] text-foreground">AI ACADEMY</span>
          <span>Make AI make sense.</span>
        </div>
      </footer>
    </main>
  );
}
