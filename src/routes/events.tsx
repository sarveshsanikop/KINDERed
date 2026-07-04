import { createFileRoute, useRouter } from "@tanstack/react-router";
import { MobileShell } from "@/components/MobileShell";
import { events } from "@/lib/mock-data";
import { ArrowLeft, MapPin, Users, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

export const Route = createFileRoute("/events")({
  head: () => ({ meta: [{ title: "Events — Kindred" }] }),
  component: Events,
});

const cats = ["All", "Sports", "Music", "Networking", "Travel", "Study", "Gaming", "Food", "Fitness", "Photography"];

function Events() {
  const router = useRouter();
  const [cat, setCat] = useState("All");
  return (
    <MobileShell>
      <header className="sticky top-0 z-20 bg-background/85 px-4 py-3 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <button onClick={() => router.history.back()} className="grid h-10 w-10 place-items-center rounded-2xl bg-secondary">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="flex-1">
            <h1 className="text-lg font-extrabold">Events</h1>
            <p className="text-[11px] text-muted-foreground">42 events this week near you</p>
          </div>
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

      <section className="px-4 pt-3">
        <div className="bg-gradient-cool relative overflow-hidden rounded-3xl p-5 text-white shadow-glow">
          <div className="text-[10px] font-black uppercase tracking-widest opacity-80">Happening tonight</div>
          <h2 className="mt-1 text-xl font-black">Rooftop Vinyl Jam · Bushwick</h2>
          <div className="mt-2 flex gap-4 text-xs">
            <div className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> Tonight · 8 PM</div>
            <div className="flex items-center gap-1"><Users className="h-3.5 w-3.5" /> 128 going</div>
          </div>
          <button className="mt-4 rounded-2xl bg-white px-4 py-2 text-xs font-bold text-primary">RSVP</button>
        </div>
      </section>

      <section className="mt-4 space-y-3 px-4 pb-6">
        {events.map((e) => (
          <article key={e.id} className="overflow-hidden rounded-3xl border border-border bg-card shadow-card">
            <div className={cn("relative h-32", e.cover)}>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute left-3 top-3 rounded-xl bg-white/15 px-2 py-1 text-[10px] font-bold text-white backdrop-blur">
                {e.category}
              </div>
              <div className="absolute right-3 top-3 rounded-xl bg-white/15 px-2 py-1 text-[10px] font-bold text-white backdrop-blur">
                {e.weather}
              </div>
              <div className="absolute inset-x-3 bottom-3 flex items-end justify-between text-white">
                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest opacity-80">{e.date}</div>
                  <h3 className="text-lg font-black leading-tight">{e.title}</h3>
                </div>
                <div className="text-3xl">{e.emoji}</div>
              </div>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="flex items-center gap-1.5 text-muted-foreground"><Calendar className="h-3.5 w-3.5" />{e.time}</div>
                <div className="flex items-center gap-1.5 text-muted-foreground"><Users className="h-3.5 w-3.5" />{e.attendees} going</div>
                <div className="col-span-2 flex items-center gap-1.5 text-muted-foreground"><MapPin className="h-3.5 w-3.5" />{e.location}</div>
              </div>
              <div className="mt-3 h-20 overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-100 via-sky-100 to-indigo-100 dark:from-emerald-900/30 dark:via-sky-900/30 dark:to-indigo-900/30">
                <div className="grid h-full grid-cols-8 grid-rows-4 gap-px opacity-60">
                  {Array.from({ length: 32 }).map((_, i) => (
                    <div key={i} className="bg-background/30" />
                  ))}
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <div className="flex -space-x-2">
                  {["from-fuchsia-400 to-purple-600","from-orange-400 to-pink-500","from-cyan-400 to-indigo-600"].map((g, i) => (
                    <div key={i} className={cn("h-7 w-7 rounded-xl ring-2 ring-card bg-gradient-to-br", g)} />
                  ))}
                  <span className="pl-3 text-[11px] font-semibold text-muted-foreground">By {e.organizer}</span>
                </div>
                <button className="bg-gradient-sunset rounded-xl px-4 py-2 text-xs font-bold text-white shadow-soft">RSVP</button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </MobileShell>
  );
}
