import { createFileRoute, Link } from "@tanstack/react-router";
import { MobileShell } from "@/components/MobileShell";
import { Settings, Share2, Grid3x3, Users, Calendar, Award, MapPin, Edit3, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { uploadAvatar } from "@/services/storage.service";
import { getMyProfile } from "@/services/profile.service";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "Profile — Kindred" }] }),
  component: Profile,
});

const tabs = ["Posts", "Communities", "Events"] as const;

function Profile() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<(typeof tabs)[number]>("Posts");

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    try {
      const data = await getMyProfile();
      setProfile(data);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <MobileShell>
        <div className="flex h-full items-center justify-center">
          Loading profile...
        </div>
      </MobileShell>
    );
  }

  if (!profile) {
    return (
      <MobileShell>
        <div className="flex h-full items-center justify-center">
          Profile not found
        </div>
      </MobileShell>
    );
  }

  return (
    <MobileShell>
      <div className={cn("relative h-40 w-full", "bg-gradient-sunset")}>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/50" />
        <div className="absolute right-4 top-4 flex gap-2">
          <button className="glass grid h-9 w-9 place-items-center rounded-2xl text-white"><Share2 className="h-4 w-4" /></button>
          <Link to={"/settings" as never} className="glass grid h-9 w-9 place-items-center rounded-2xl text-white">
            <Settings className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="-mt-12 px-5">
        <div className="flex items-end justify-between">
          <div className={cn("grid h-24 w-24 place-items-center rounded-3xl text-3xl font-black text-white ring-4 ring-background", "bg-gradient-primary")}>
            {profile.full_name?.charAt(0).toUpperCase()}
          </div>
          <button className="bg-gradient-primary flex items-center gap-1.5 rounded-2xl px-3.5 py-2 text-xs font-bold text-primary-foreground shadow-soft">
            <Edit3 className="h-3.5 w-3.5" /> Edit profile
          </button>
        </div>

        <div className="mt-3 flex items-center gap-1.5">
          <h1 className="text-2xl font-extrabold">{profile.full_name}</h1>
          {profile.verified && <CheckCircle2 className="h-5 w-5 fill-primary text-primary-foreground" />}
        </div>
        <p className="text-sm text-muted-foreground">{profile.handle} · {profile.occupation || "Not specified"}</p>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
          <MapPin className="h-3.5 w-3.5" /> {profile.city}, {profile.country}
        </p>
        <p className="mt-3 text-[15px] leading-relaxed">{profile.bio || "No bio yet."}</p>

        <div className="mt-4 flex gap-6 text-sm">
          <Stat n="1.4k" l="Followers" />
          <Stat n="382" l="Following" />
          <Stat n="94" l="Posts" />
          <Stat n="12" l="Events" />
        </div>

        <div className="mt-4">
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Interests</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {profile.interests?.map((t: string) => (
              <span key={t} className="rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold text-accent-foreground">{t}</span>
            ))}
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          {[{ n: profile.activity_score, l: "Active score", icon: Award, g: "from-amber-400 to-orange-500" },
            { n: 8, l: "Communities", icon: Users, g: "from-fuchsia-500 to-purple-600" },
            { n: 12, l: "Events", icon: Calendar, g: "from-emerald-400 to-teal-500" }].map((s) => (
            <div key={s.l} className="rounded-2xl border border-border bg-card p-3">
              <div className={cn("grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br text-white", s.g)}>
                <s.icon className="h-4 w-4" />
              </div>
              <div className="mt-2 text-lg font-black tabular-nums">{s.n}</div>
              <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex gap-1 rounded-2xl bg-secondary p-1">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={cn(
                "flex-1 rounded-xl py-2 text-xs font-bold transition",
                tab === t ? "bg-card shadow-soft text-foreground" : "text-muted-foreground",
              )}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="mt-3 pb-6">
          {tab === "Posts" && (
            <div className="grid grid-cols-3 gap-1.5">
              {["from-fuchsia-400 to-purple-600","from-orange-400 to-rose-500","from-emerald-400 to-teal-500","from-sky-400 to-indigo-500","from-amber-300 to-orange-500","from-rose-400 to-fuchsia-500","from-cyan-400 to-blue-500","from-lime-400 to-emerald-500","from-yellow-300 to-orange-400"].map((g, i) => (
                <div key={i} className={cn("aspect-square rounded-2xl bg-gradient-to-br", g)} />
              ))}
            </div>
          )}
          {tab === "Communities" && (
            <div className="space-y-2">
              {profile.communities?.slice(0, 4).map((c: any) => (
                <div key={c.id} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3">
                  <div className={cn("grid h-12 w-12 place-items-center rounded-2xl text-lg", c.cover)}>{c.emoji}</div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{c.name}</p>
                    <p className="text-xs text-muted-foreground">{c.members} members</p>
                  </div>
                  <button className="rounded-xl bg-secondary px-3 py-1.5 text-xs font-semibold">Open</button>
                </div>
              ))}
            </div>
          )}
          {tab === "Events" && (
            <div className="space-y-2">
              {profile.events?.slice(0, 3).map((e: any) => (
                <div key={e.id} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3">
                  <div className={cn("grid h-12 w-12 place-items-center rounded-2xl text-lg", e.cover)}>{e.emoji}</div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{e.title}</p>
                    <p className="text-xs text-muted-foreground">{e.date} · {e.time}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </MobileShell>
  );
}

function Stat({ n, l }: { n: string | number; l: string }) {
  return (
    <div>
      <div className="text-lg font-black tabular-nums">{n}</div>
      <div className="text-[11px] font-medium text-muted-foreground">{l}</div>
    </div>
  );
}