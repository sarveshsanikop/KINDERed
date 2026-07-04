import { createFileRoute, useRouter, Link } from "@tanstack/react-router";
import { MobileShell } from "@/components/MobileShell";
import { people, communities, events } from "@/lib/mock-data";
import { ArrowLeft, Search as SearchIcon, TrendingUp, Clock, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

export const Route = createFileRoute("/search")({
  head: () => ({ meta: [{ title: "Search — Kindred" }] }),
  component: SearchPage,
});

const tabs = ["Top", "People", "Communities", "Events", "Tags"] as const;
const trending = ["#comiccon", "#slowreads", "#nycpickup", "#kpopnewjeans", "#analogphoto", "#supperclub"];
const recent = ["badminton", "photo walk", "book club"];

function SearchPage() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [tab, setTab] = useState<(typeof tabs)[number]>("Top");

  return (
    <MobileShell>
      <header className="sticky top-0 z-20 bg-background/85 px-3 pb-2 pt-3 backdrop-blur-xl">
        <div className="flex items-center gap-2">
          <button onClick={() => router.history.back()} className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-secondary">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-2xl bg-secondary px-3 py-2.5">
            <SearchIcon className="h-4 w-4 text-muted-foreground" />
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search people, communities, events…"
              className="min-w-0 flex-1 bg-transparent text-sm focus:outline-none"
            />
            {q && <button onClick={() => setQ("")} className="text-muted-foreground"><X className="h-4 w-4" /></button>}
          </div>
        </div>
        <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "shrink-0 rounded-full px-3.5 py-1.5 text-xs font-bold transition",
                tab === t ? "bg-foreground text-background" : "bg-secondary text-muted-foreground",
              )}
            >
              {t}
            </button>
          ))}
        </div>
      </header>

      {!q ? (
        <div className="px-5 pt-4">
          <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            <Clock className="h-3 w-3" /> Recent
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {recent.map((r) => (
              <span key={r} className="rounded-full bg-secondary px-3 py-1.5 text-xs font-semibold">{r}</span>
            ))}
          </div>
          <p className="mt-5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
            <TrendingUp className="h-3 w-3" /> Trending now
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {trending.map((t) => (
              <span key={t} className="bg-gradient-primary rounded-full px-3 py-1.5 text-xs font-bold text-primary-foreground">{t}</span>
            ))}
          </div>

          <p className="mt-6 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Suggested people</p>
          <div className="mt-2 space-y-2">
            {people.slice(0, 3).map((p) => (
              <div key={p.id} className="flex items-center gap-3 rounded-2xl bg-card p-3 border border-border">
                <div className={cn("grid h-11 w-11 place-items-center rounded-2xl text-white font-bold", p.avatar)}>{p.initial}</div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-sm">{p.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{p.occupation}</p>
                </div>
                <button className="bg-gradient-primary rounded-xl px-3 py-1.5 text-xs font-bold text-primary-foreground">Follow</button>
              </div>
            ))}
          </div>

          <p className="mt-5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Communities to explore</p>
          <Link to={"/communities" as never} className="mt-2 grid grid-cols-2 gap-2">
            {communities.slice(0, 4).map((c) => (
              <div key={c.id} className={cn("overflow-hidden rounded-2xl p-3 text-white", c.cover)}>
                <div className="text-2xl">{c.emoji}</div>
                <p className="mt-2 truncate text-sm font-bold">{c.name}</p>
                <p className="text-[10px] opacity-80">{c.members}</p>
              </div>
            ))}
          </Link>
        </div>
      ) : (
        <div className="px-4 pt-3 space-y-2">
          {[...people, ...events].slice(0, 6).map((r, i) => (
            <div key={i} className="flex items-center gap-3 rounded-2xl bg-card p-3 border border-border">
              <SearchIcon className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm">{"name" in r ? r.name : (r as typeof events[number]).title}</span>
            </div>
          ))}
        </div>
      )}
    </MobileShell>
  );
}
