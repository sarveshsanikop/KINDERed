import { createFileRoute } from "@tanstack/react-router";
import { MobileShell } from "@/components/MobileShell";
import { X, Heart, Star, MapPin, Briefcase, Music2, Languages, Sparkles, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { getProfiles } from "@/services/profile.service";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/discover")({
  head: () => ({ meta: [{ title: "Discover — Kindred" }] }),
  component: Discover,
});

function Discover() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState<"left" | "right" | null>(null);
  const [matched, setMatched] = useState<null | any>(null);

  const [profiles, setProfiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfiles();
  }, []);

  async function loadProfiles() {
    try {
      const data = await getProfiles();
      setProfiles(data);
    } finally {
      setLoading(false);
    }
  }

  const people = profiles;

  const stack =
    people.length > 0
      ? [0, 1, 2]
          .filter((offset) => people[index + offset])
          .map((offset) => people[index + offset])
      : [];

  const swipe = (d: "left" | "right") => {
    if (!people.length) return;

    setDir(d);

    setTimeout(() => {
      const current = people[index];

      if (d === "right" && Math.random() > 0.4) {
        setMatched(current);
      }

      if (index < people.length - 1) {
        setIndex(index + 1);
      }

      setDir(null);
    }, 260);
  };

  if (loading) {
    return (
      <MobileShell>
        <div className="flex h-full items-center justify-center">
          Loading...
        </div>
      </MobileShell>
    );
  }

  if (people.length === 0) {
    return (
      <MobileShell>
        <div className="flex h-full items-center justify-center text-center">
          <div>
            <h2 className="text-2xl font-bold">No people found</h2>
            <p className="mt-2 text-muted-foreground">
              Invite your friends to Kindred.
            </p>
          </div>
        </div>
      </MobileShell>
    );
  }

  return (
    <MobileShell>
      <header className="flex items-center justify-between px-5 py-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">Discover</h1>
          <p className="text-xs text-muted-foreground">People near you with shared interests</p>
        </div>
        <button className="glass rounded-2xl px-3 py-2 text-xs font-semibold">Filters</button>
      </header>

      <div className="relative mx-4 mt-2 h-[560px]">
        {stack.map((p, i) => {
          const isTop = i === 0;
          const scale = 1 - i * 0.05;
          const translateY = i * 12;
          return (
            <article
              key={`${p.id}-${index}-${i}`}
              className={cn(
                "absolute inset-0 overflow-hidden rounded-[32px] border border-border/60 bg-card shadow-glow transition-all duration-300",
                isTop && dir === "left" && "-translate-x-full -rotate-12 opacity-0",
                isTop && dir === "right" && "translate-x-full rotate-12 opacity-0",
              )}
              style={{
                transform: isTop && dir ? undefined : `translateY(${translateY}px) scale(${scale})`,
                zIndex: 10 - i,
              }}
            >
              <div className={cn("relative h-[62%] w-full", p.cover)}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <div className="absolute right-3 top-3 flex gap-1.5">
                  {p.badges.map((b: string) => (
                    <span key={b} className="glass rounded-full px-2.5 py-1 text-[10px] font-bold text-white">
                      {b === "Verified" ? "✓ Verified" : b}
                    </span>
                  ))}
                </div>
                <div className="absolute inset-x-4 bottom-4 text-white">
                  <div className="flex items-end justify-between">
                    <div>
                      <h2 className="text-3xl font-extrabold leading-tight">
                        {p.name}, <span className="font-medium">{p.age}</span>
                      </h2>
                      <p className="mt-1 flex items-center gap-1.5 text-sm opacity-90">
                        <Briefcase className="h-3.5 w-3.5" /> {p.occupation}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1.5 text-sm opacity-90">
                        <MapPin className="h-3.5 w-3.5" /> {p.location} · {p.distance}
                      </p>
                    </div>
                    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white/15 backdrop-blur-xl">
                      <div className="text-center leading-tight">
                        <div className="text-lg font-black">{p.activityScore}</div>
                        <div className="text-[9px] uppercase opacity-80">active</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3 p-4">
                <p className="text-sm leading-relaxed">{p.bio}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.interests.map((t: string) => (
                    <span key={t} className="rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold text-accent-foreground">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div className="rounded-xl bg-surface p-2.5">
                    <div className="flex items-center gap-1 text-muted-foreground"><Sparkles className="h-3 w-3" /> Communities</div>
                    <div className="mt-1 truncate font-semibold">{p.communities.join(" · ")}</div>
                  </div>
                  <div className="rounded-xl bg-surface p-2.5">
                    <div className="flex items-center gap-1 text-muted-foreground"><Music2 className="h-3 w-3" /> Top artist</div>
                    <div className="mt-1 truncate font-semibold">{p.spotifyArtist}</div>
                  </div>
                  <div className="rounded-xl bg-surface p-2.5">
                    <div className="flex items-center gap-1 text-muted-foreground"><Languages className="h-3 w-3" /> Languages</div>
                    <div className="mt-1 truncate font-semibold">{p.languages.join(", ")}</div>
                  </div>
                  <div className="rounded-xl bg-surface p-2.5">
                    <div className="flex items-center gap-1 text-muted-foreground"><Info className="h-3 w-3" /> Mutuals</div>
                    <div className="mt-1 font-semibold">4 shared interests</div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-5 flex items-center justify-center gap-5">
        <button
          onClick={() => swipe("left")}
          className="grid h-14 w-14 place-items-center rounded-2xl border border-border bg-card shadow-card transition active:scale-90"
          aria-label="Pass"
        >
          <X className="h-6 w-6 text-muted-foreground" />
        </button>
        <button
          onClick={() => swipe("right")}
          className="bg-gradient-sunset grid h-16 w-16 place-items-center rounded-3xl shadow-glow transition active:scale-90"
          aria-label="Interested"
        >
          <Heart className="h-7 w-7 fill-white text-white" />
        </button>
        <button
          className="grid h-14 w-14 place-items-center rounded-2xl border border-border bg-card shadow-card transition active:scale-90"
          aria-label="Super like"
        >
          <Star className="h-6 w-6 text-primary" />
        </button>
      </div>

      {matched && (
        <div
          onClick={() => setMatched(null)}
          className="absolute inset-0 z-50 grid place-items-center bg-black/60 p-6 backdrop-blur-md"
        >
          <div className="animate-pop bg-gradient-sunset w-full max-w-sm rounded-[32px] p-8 text-center text-white shadow-glow">
            <p className="text-xs font-black uppercase tracking-widest opacity-90">It's a match</p>
            <h2 className="mt-2 text-4xl font-black">You & {matched.name}</h2>
            <div className="mt-6 flex justify-center gap-3">
              <div className="grid h-24 w-24 place-items-center rounded-3xl bg-white/20 text-2xl font-black backdrop-blur">You</div>
              <div className={cn("grid h-24 w-24 place-items-center rounded-3xl text-2xl font-black ring-4 ring-white/20", matched.avatar)}>
                {matched.initial}
              </div>
            </div>
            <button className="mt-6 w-full rounded-2xl bg-white py-3 text-sm font-bold text-primary">
              Send a message
            </button>
            <button className="mt-2 w-full rounded-2xl bg-white/10 py-3 text-sm font-semibold text-white">
              Keep swiping
            </button>
          </div>
        </div>
      )}
    </MobileShell>
  );
}