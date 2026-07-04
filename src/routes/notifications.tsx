import { createFileRoute, useRouter } from "@tanstack/react-router";
import { MobileShell } from "@/components/MobileShell";
import { notifications } from "@/lib/mock-data";
import { ArrowLeft, Heart, UserPlus, Sparkles, MessageCircle, Calendar, Users } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/notifications")({
  head: () => ({ meta: [{ title: "Notifications — Kindred" }] }),
  component: Notifications,
});

const iconOf: Record<string, { icon: typeof Heart; g: string }> = {
  like: { icon: Heart, g: "bg-gradient-to-br from-rose-400 to-fuchsia-500" },
  follow: { icon: UserPlus, g: "bg-gradient-to-br from-sky-400 to-indigo-500" },
  match: { icon: Sparkles, g: "bg-gradient-sunset" },
  comment: { icon: MessageCircle, g: "bg-gradient-to-br from-emerald-400 to-teal-500" },
  event: { icon: Calendar, g: "bg-gradient-to-br from-amber-400 to-orange-500" },
  community: { icon: Users, g: "bg-gradient-to-br from-purple-400 to-indigo-500" },
};

function Notifications() {
  const router = useRouter();
  return (
    <MobileShell>
      <header className="sticky top-0 z-20 flex items-center gap-3 bg-background/85 px-4 py-3 backdrop-blur-xl">
        <button onClick={() => router.history.back()} className="grid h-10 w-10 place-items-center rounded-2xl bg-secondary">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-lg font-extrabold">Notifications</h1>
      </header>

      <div className="flex gap-2 px-5 pb-2">
        {["All", "Mentions", "Requests"].map((t, i) => (
          <button key={t} className={cn(
            "rounded-full px-3.5 py-1.5 text-xs font-bold transition",
            i === 0 ? "bg-gradient-primary text-primary-foreground" : "bg-secondary text-muted-foreground",
          )}>{t}</button>
        ))}
      </div>

      <div className="px-3">
        <p className="px-3 pt-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Today</p>
        {notifications.slice(0, 3).map((n) => <NotifRow key={n.id} n={n} unread />)}
        <p className="px-3 pt-4 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">This week</p>
        {notifications.slice(3).map((n) => <NotifRow key={n.id} n={n} />)}
      </div>
    </MobileShell>
  );
}

function NotifRow({ n, unread }: { n: (typeof notifications)[number]; unread?: boolean }) {
  const meta = iconOf[n.type];
  return (
    <div className={cn(
      "flex items-center gap-3 rounded-2xl p-3 transition",
      unread ? "bg-primary/[.06]" : "hover:bg-secondary",
    )}>
      <div className="relative">
        <div className={cn("grid h-11 w-11 place-items-center rounded-2xl text-white font-bold", n.who.avatar)}>
          {n.who.initial}
        </div>
        <div className={cn("absolute -bottom-1 -right-1 grid h-6 w-6 place-items-center rounded-xl text-white ring-2 ring-background", meta.g)}>
          <meta.icon className="h-3 w-3" />
        </div>
      </div>
      <div className="min-w-0 flex-1 text-sm">
        <span className="font-semibold">{n.who.name}</span>{" "}
        <span className="text-muted-foreground">{n.text}</span>
        <p className="mt-0.5 text-[11px] text-muted-foreground">{n.time}</p>
      </div>
      {n.type === "follow" && (
        <button className="bg-gradient-primary rounded-xl px-3 py-1.5 text-[11px] font-bold text-primary-foreground">Follow</button>
      )}
    </div>
  );
}
