import { createFileRoute, useRouter, Link } from "@tanstack/react-router";
import { MobileShell } from "@/components/MobileShell";
import { ArrowLeft, Bell, Lock, Palette, UserX, Info, Shield, Globe, HelpCircle, LogOut, Moon, ChevronRight, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings — Kindred" }] }),
  component: Settings,
});

const groups: { title: string; items: { icon: typeof Bell; label: string; hint?: string; color: string }[] }[] = [
  { title: "Preferences", items: [
    { icon: Bell, label: "Notifications", hint: "Push, email, in-app", color: "bg-gradient-to-br from-rose-400 to-fuchsia-500" },
    { icon: Palette, label: "Appearance", hint: "Theme & accent", color: "bg-gradient-to-br from-fuchsia-500 to-purple-600" },
    { icon: Globe, label: "Language", hint: "English (US)", color: "bg-gradient-to-br from-sky-400 to-indigo-500" },
  ]},
  { title: "Privacy & security", items: [
    { icon: Lock, label: "Privacy", hint: "Who can see your profile", color: "bg-gradient-to-br from-emerald-400 to-teal-500" },
    { icon: Shield, label: "Security", hint: "2FA, sessions", color: "bg-gradient-to-br from-amber-400 to-orange-500" },
    { icon: UserX, label: "Blocked users", hint: "3 blocked", color: "bg-gradient-to-br from-slate-500 to-slate-700" },
  ]},
  { title: "Support", items: [
    { icon: HelpCircle, label: "Help & FAQ", color: "bg-gradient-to-br from-indigo-400 to-purple-500" },
    { icon: Info, label: "About", hint: "v1.0.0", color: "bg-gradient-to-br from-cyan-400 to-sky-500" },
  ]},
];

function Settings() {
  const router = useRouter();
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <MobileShell>
      <header className="sticky top-0 z-20 flex items-center gap-3 bg-background/85 px-4 py-3 backdrop-blur-xl">
        <button onClick={() => router.history.back()} className="grid h-10 w-10 place-items-center rounded-2xl bg-secondary">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-lg font-extrabold">Settings</h1>
      </header>

      <div className="px-4 pb-6">
        {/* Dark mode row */}
        <div className="mb-4 flex items-center gap-3 rounded-2xl border border-border bg-card p-3">
          <div className="bg-gradient-to-br from-slate-700 to-purple-900 grid h-11 w-11 place-items-center rounded-2xl text-white">
            <Moon className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold">Dark mode</p>
            <p className="text-xs text-muted-foreground">Easier on the eyes at night</p>
          </div>
          <button
            onClick={() => setDark(v => !v)}
            className={cn(
              "relative h-7 w-12 rounded-full transition-colors",
              dark ? "bg-gradient-primary" : "bg-border",
            )}
          >
            <span className={cn("absolute top-0.5 h-6 w-6 rounded-full bg-white shadow-sm transition-transform", dark ? "translate-x-5" : "translate-x-0.5")} />
          </button>
        </div>

        {groups.map((g) => (
          <div key={g.title} className="mb-5">
            <p className="mb-2 px-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">{g.title}</p>
            <div className="overflow-hidden rounded-2xl border border-border bg-card">
              {g.items.map((it, i) => (
                <button
                  key={it.label}
                  className={cn(
                    "flex w-full items-center gap-3 p-3 text-left transition hover:bg-secondary/60",
                    i > 0 && "border-t border-border",
                  )}
                >
                  <div className={cn("grid h-10 w-10 place-items-center rounded-2xl text-white", it.color)}>
                    <it.icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold">{it.label}</p>
                    {it.hint && <p className="text-xs text-muted-foreground">{it.hint}</p>}
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                </button>
              ))}
            </div>
          </div>
        ))}

        <div className="space-y-2">
          <button className="flex w-full items-center gap-3 rounded-2xl border border-border bg-card p-3 text-sm font-semibold">
            <LogOut className="h-4 w-4 text-muted-foreground" /> Log out
          </button>
          <button className="flex w-full items-center gap-3 rounded-2xl border border-destructive/40 bg-destructive/5 p-3 text-sm font-semibold text-destructive">
            <Trash2 className="h-4 w-4" /> Delete account
          </button>
        </div>

        <p className="mt-6 text-center text-[11px] text-muted-foreground">
          Made with 💜 · <Link to={"/onboarding" as never} className="underline">Re-run onboarding</Link>
        </p>
      </div>
    </MobileShell>
  );
}
