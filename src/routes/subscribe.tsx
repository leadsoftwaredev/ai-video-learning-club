import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, LockKeyhole, Sparkles } from "lucide-react";

export const Route = createFileRoute("/subscribe")({
  head: () => ({
    meta: [
      { title: "Membership — AI Academy" },
      { name: "description", content: "Join AI Academy for practical, beginner-friendly AI lessons." },
      { property: "og:title", content: "Membership — AI Academy" },
      { property: "og:description", content: "Join AI Academy for practical, beginner-friendly AI lessons." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SubscribePage,
});

function SubscribePage() {
  return (
    <main className="relative isolate flex min-h-screen flex-col overflow-hidden bg-background text-foreground">
      <div aria-hidden="true" className="landing-grid pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px] opacity-60" />
      <header className="border-b border-border/70 px-5 py-4 sm:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link to="/" className="flex items-center gap-3" aria-label="AI Academy home">
            <span className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground"><Sparkles aria-hidden="true" className="size-5" /></span>
            <span className="font-display text-sm font-bold tracking-[0.18em]">AI ACADEMY</span>
          </Link>
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground"><ArrowLeft aria-hidden="true" className="size-4" /> Back to home</Link>
        </div>
      </header>
      <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1fr_0.85fr] lg:gap-20 lg:py-24">
        <section className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-2 text-xs font-semibold tracking-wide text-primary"><Sparkles aria-hidden="true" className="size-3.5" /> YOUR NEXT CHAPTER STARTS HERE</span>
          <h1 className="font-display mt-7 text-4xl font-semibold leading-tight tracking-[-0.05em] sm:text-5xl">A clearer way to learn <span className="gradient-text">AI.</span></h1>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">One membership opens the door to AI Academy’s beginner-friendly video lessons. Learn at your pace and build confidence as you go.</p>
          <div className="mt-9 space-y-4">
            {[
              "Practical lessons made for beginners",
              "A growing library of videos in one place",
              "Learn whenever it works for you",
            ].map((item) => <div key={item} className="flex items-start gap-3 text-sm text-foreground/90"><span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary/15 text-primary"><Check aria-hidden="true" className="size-3.5" /></span>{item}</div>)}
          </div>
        </section>

        <section aria-labelledby="membership-title" className="glow-panel rounded-[1.75rem] border border-border bg-card p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-primary">AI ACADEMY MEMBERSHIP</p>
              <h2 id="membership-title" className="font-display mt-3 text-2xl font-semibold">All lessons. One place.</h2>
            </div>
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-secondary text-primary"><LockKeyhole aria-hidden="true" className="size-5" /></span>
          </div>
          <div className="my-7 border-t border-border" />
          <div className="flex items-end gap-2">
            <span className="font-display text-5xl font-semibold tracking-[-0.06em]">₹199</span>
            <span className="pb-1.5 text-sm text-muted-foreground">/ month</span>
          </div>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">A simple membership for curious beginners ready to get hands-on with AI.</p>
          <button type="button" disabled className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3.5 font-semibold text-primary-foreground opacity-60">
            Continue to secure checkout <ArrowRight aria-hidden="true" className="size-4" />
          </button>
          <p className="mt-4 text-center text-xs leading-5 text-muted-foreground">Secure checkout will be available once payment setup is connected.</p>
          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted-foreground"><LockKeyhole aria-hidden="true" className="size-3.5" /> Your lessons stay behind member sign-in.</div>
        </section>
      </div>
      <footer className="border-t border-border px-5 py-6 text-center text-xs text-muted-foreground">AI Academy · Make AI make sense.</footer>
    </main>
  );
}