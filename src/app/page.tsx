import Link from "next/link";
import { Navbar } from "@/components/Navbar";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex flex-1 flex-col items-center justify-center px-6">
        <div className="animate-fade-in mx-auto max-w-2xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 text-xs text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse-glow" />
            AI-powered content planning
          </div>

          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            30 days of social content,{" "}
            <span className="text-accent">planned in minutes</span>
          </h1>

          <p className="mx-auto mt-6 max-w-lg text-lg text-muted">
            Postly generates Instagram and TikTok captions tailored to your
            niche and tone. Sign up, fill in your brand details, and get a full
            content calendar.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/signup"
              className="rounded-lg bg-accent px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
            >
              Get started free
            </Link>
            <Link
              href="/login"
              className="rounded-lg border border-border px-8 py-3 text-sm text-muted transition-colors hover:border-zinc-600 hover:text-foreground"
            >
              Log in
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-24 grid max-w-4xl gap-6 px-6 pb-24 sm:grid-cols-3">
          {[
            {
              title: "Define your brand",
              desc: "Set your niche and tone of voice — personal trainer, witty, professional, whatever fits you.",
            },
            {
              title: "AI generates captions",
              desc: "Get 30 unique captions optimized for Instagram and TikTok, spread across a full month.",
            },
            {
              title: "Plan in a calendar",
              desc: "Browse, filter, and copy captions from a clean content calendar. Post with confidence.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border bg-surface p-6 text-left"
            >
              <h3 className="font-medium">{item.title}</h3>
              <p className="mt-2 text-sm text-muted">{item.desc}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
