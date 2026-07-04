import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { MobileShell } from "@/components/MobileShell";
import { useState } from "react";
import { ArrowLeft, Image as ImageIcon, MapPin, Users, Vote, Calendar, HelpCircle, Save, Send, Hash } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/create")({
  head: () => ({ meta: [{ title: "Create — Kindred" }] }),
  component: Create,
});

const types = [
  { id: "text", label: "Text", icon: Hash, color: "from-primary to-primary-glow" },
  { id: "photo", label: "Photo", icon: ImageIcon, color: "from-fuchsia-500 to-rose-500" },
  { id: "poll", label: "Poll", icon: Vote, color: "from-amber-400 to-orange-500" },
  { id: "event", label: "Event", icon: Calendar, color: "from-emerald-400 to-teal-500" },
  { id: "question", label: "Ask", icon: HelpCircle, color: "from-sky-400 to-indigo-500" },
];

function Create() {
  const router = useRouter();
  const [kind, setKind] = useState("text");
  const [text, setText] = useState("");
  const [tags, setTags] = useState<string[]>(["Photography"]);

  const addTag = (t: string) => setTags((prev) => (prev.includes(t) ? prev : [...prev, t]));

  return (
    <MobileShell>
      <header className="sticky top-0 z-20 flex items-center justify-between bg-background/80 px-4 py-3 backdrop-blur-xl">
        <button onClick={() => router.history.back()} className="grid h-10 w-10 place-items-center rounded-2xl bg-secondary">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-base font-bold">New post</h1>
        <button className="rounded-2xl px-3 py-2 text-sm font-semibold text-muted-foreground">
          <Save className="h-4 w-4 inline mr-1" />Draft
        </button>
      </header>

      <div className="px-5 pt-2">
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-2">
          {types.map((t) => (
            <button
              key={t.id}
              onClick={() => setKind(t.id)}
              className={cn(
                "flex shrink-0 items-center gap-2 rounded-2xl border border-border px-3 py-2 text-sm font-semibold transition",
                kind === t.id ? "bg-gradient-to-br text-white border-transparent shadow-soft " + t.color : "bg-card text-foreground/70",
              )}
            >
              <t.icon className="h-4 w-4" />
              {t.label}
            </button>
          ))}
        </div>

        <div className="mt-4 flex gap-3">
          <div className="bg-gradient-sunset grid h-11 w-11 shrink-0 place-items-center rounded-2xl font-bold text-white">Y</div>
          <div className="flex-1">
            <p className="text-sm font-semibold">You</p>
            <button className="text-xs text-muted-foreground">Posting to <span className="font-semibold text-primary">Everyone</span> ▾</button>
          </div>
        </div>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What's on your mind? Share an interest, an idea, or a question…"
          className="mt-3 h-40 w-full resize-none rounded-2xl bg-transparent text-[15px] leading-relaxed placeholder:text-muted-foreground/70 focus:outline-none"
        />

        {kind === "photo" && (
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className={cn(
                "aspect-square rounded-2xl",
                i === 0 ? "bg-gradient-to-br from-fuchsia-400 to-purple-600 col-span-2 row-span-2" :
                ["bg-gradient-to-br from-orange-400 to-rose-500", "bg-gradient-to-br from-emerald-400 to-teal-500", "bg-gradient-to-br from-sky-400 to-indigo-500", "bg-gradient-to-br from-amber-300 to-orange-500", "bg-gradient-to-br from-rose-400 to-fuchsia-500"][i-1],
              )} />
            ))}
          </div>
        )}

        {kind === "poll" && (
          <div className="space-y-2">
            {["Option 1", "Option 2", "Option 3"].map((p, i) => (
              <input
                key={i}
                placeholder={p}
                className="w-full rounded-2xl border border-border bg-card px-4 py-3 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-none"
              />
            ))}
            <button className="text-xs font-semibold text-primary">+ Add option</button>
          </div>
        )}

        {kind === "event" && (
          <div className="space-y-2 rounded-2xl border border-border bg-card p-4">
            <input placeholder="Event title" className="w-full bg-transparent text-base font-bold placeholder:text-muted-foreground focus:outline-none" />
            <div className="grid grid-cols-2 gap-2 text-sm">
              <input placeholder="Date" className="rounded-xl bg-surface px-3 py-2" />
              <input placeholder="Time" className="rounded-xl bg-surface px-3 py-2" />
            </div>
            <input placeholder="Location" className="w-full rounded-xl bg-surface px-3 py-2 text-sm" />
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <span key={t} className="rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary">
              #{t}
            </span>
          ))}
          {["Community", "Weekend", "NYC"].filter(t => !tags.includes(t)).map((t) => (
            <button key={t} onClick={() => addTag(t)} className="rounded-full border border-dashed border-border px-2.5 py-1 text-[11px] font-semibold text-muted-foreground">
              + {t}
            </button>
          ))}
        </div>

        <div className="mt-4 space-y-2">
          {[
            { icon: MapPin, label: "Add location", value: "Brooklyn, NY" },
            { icon: Users, label: "Community", value: "Weekend Hikers NYC" },
          ].map((r) => (
            <button key={r.label} className="flex w-full items-center gap-3 rounded-2xl border border-border bg-card p-3 text-sm">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-secondary">
                <r.icon className="h-4 w-4" />
              </div>
              <div className="flex-1 text-left">
                <div className="text-xs text-muted-foreground">{r.label}</div>
                <div className="font-semibold">{r.value}</div>
              </div>
              <span className="text-muted-foreground">›</span>
            </button>
          ))}
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-24 z-30 px-5">
        <Link
          to={"/" as never}
          className="bg-gradient-sunset flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-bold text-white shadow-glow"
        >
          <Send className="h-4 w-4" /> Publish
        </Link>
      </div>
    </MobileShell>
  );
}
