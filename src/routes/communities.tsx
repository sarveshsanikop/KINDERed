import { createFileRoute, useRouter } from "@tanstack/react-router";
import { MobileShell } from "@/components/MobileShell";
import { communities } from "@/lib/mock-data";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

export const Route = createFileRoute("/communities")({
  head: () => ({ meta: [{ title: "Communities — Kindred" }] }),
  component: Communities,
});

const cats = ["All", "Sports", "Gaming", "Anime", "Photography", "Travel", "Music", "Books", "Technology", "Fitness", "Cooking"];

function Communities() {
  const router = useRouter();
  const [cat, setCat] = useState("All");

  return (
    <MobileShell>
      <header className="sticky top-0 z-20 bg-background/85 px-4 py-3 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <button onClick={() => router.history.back()} className="grid h-10 w-10 place-items-center rounded-2xl bg-secondary">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-lg font-extrabold">Communities</h1>
        </div>
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={cn(
                "shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition",
                cat === c ? "bg-foreground text-background" : "bg-secondary text-muted-foreground",
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </header>

      {/* Featured */}
      <section className="px-4 pt-3">
        <div className="bg-gradient-sunset overflow-hidden rounded-3xl p-5 text-white shadow-glow">
          <p className="text-[10px] font-black uppercase tracking-widest opacity-80">Featured this week</p>
          <h2 className="mt-1 text-2xl font-black">Slow Reads Book Club</h2>
          <p className="mt-1 text-sm opacity-90">6.1k members · one chapter a week</p>
          <button className="mt-4 rounded-2xl bg-white px-4 py-2 text-xs font-bold text-primary">Join community</button>
        </div>
      </section>

      <section className="mt-4 space-y-3 px-4 pb-6">
        {communities.map((c) => (
          <article key={c.id} className="overflow-hidden rounded-3xl border border-border bg-card shadow-card">
            <div className={cn("relative h-28", c.cover)}>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute right-3 top-3 rounded-full bg-white/15 px-2 py-1 text-[10px] font-bold text-white backdrop-blur">
                {c.category}
              </div>
              <div className="absolute -bottom-6 left-4 grid h-14 w-14 place-items-center rounded-2xl bg-card text-2xl shadow-card ring-4 ring-card">
                {c.emoji}
              </div>
            </div>
            <div className="px-4 pb-4 pt-8">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="truncate text-base font-bold">{c.name}</h3>
                  <p className="text-xs text-muted-foreground">{c.members} members · Active daily</p>
                </div>
                <button className="bg-gradient-primary shrink-0 rounded-xl px-3.5 py-2 text-xs font-bold text-primary-foreground">Join</button>
              </div>
              <p className="mt-2 text-sm text-foreground/80">{c.desc}</p>
              <div className="mt-3 flex -space-x-2">
                {["from-fuchsia-400 to-purple-600","from-orange-400 to-pink-500","from-cyan-400 to-indigo-600","from-emerald-400 to-teal-600"].map((g, i) => (
                  <div key={i} className={cn("h-6 w-6 rounded-lg ring-2 ring-card bg-gradient-to-br", g)} />
                ))}
                <span className="pl-3 text-[11px] font-semibold text-muted-foreground">+{c.members} members</span>
              </div>
            </div>
          </article>
        ))}
      </section>
    </MobileShell>
  );
}
