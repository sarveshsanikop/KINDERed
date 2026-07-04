import { createFileRoute, useRouter } from "@tanstack/react-router";
import { MobileShell } from "@/components/MobileShell";
import { chats } from "@/lib/mock-data";
import { ArrowLeft, Phone, Video, Mic, Plus, Smile, Send, Camera } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

export const Route = createFileRoute("/chat/$id")({
  head: () => ({ meta: [{ title: "Chat — Kindred" }] }),
  component: ChatDetail,
});

type Msg = { id: string; from: "me" | "them"; text?: string; kind?: "voice" | "image" | "text"; time: string; reactions?: string[] };

const initial: Msg[] = [
  { id: "m1", from: "them", text: "Hey! Saw your badminton post 🏸", time: "10:12" },
  { id: "m2", from: "them", text: "Are you playing this Saturday?", time: "10:12", reactions: ["❤️"] },
  { id: "m3", from: "me", text: "Yes! Prospect Park, 9am. We have 2 spots left.", time: "10:14" },
  { id: "m4", from: "me", kind: "image", time: "10:14" },
  { id: "m5", from: "them", kind: "voice", time: "10:15" },
  { id: "m6", from: "me", text: "See you at Prospect Park! 🏸", time: "10:16" },
];

function ChatDetail() {
  const { id } = Route.useParams();
  const router = useRouter();
  const chat = chats.find((c) => c.id === id) ?? chats[0];
  const [text, setText] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>(initial);

  const send = () => {
    if (!text.trim()) return;
    setMsgs((m) => [...m, { id: crypto.randomUUID(), from: "me", text, time: "now" }]);
    setText("");
  };

  return (
    <MobileShell hideNav>
      <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-border/60 bg-background/85 px-3 py-3 backdrop-blur-xl">
        <button onClick={() => router.history.back()} className="grid h-10 w-10 place-items-center rounded-2xl bg-secondary">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className={cn("relative grid h-10 w-10 place-items-center rounded-2xl font-bold text-white", chat.person.avatar)}>
          {chat.person.initial}
          {chat.online && <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-success ring-2 ring-background" />}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold">{chat.person.name}</p>
          <p className="text-[11px] text-success">{chat.typing ? "typing…" : chat.online ? "Online now" : "Active 1h ago"}</p>
        </div>
        <button className="grid h-10 w-10 place-items-center rounded-2xl bg-secondary"><Phone className="h-4 w-4" /></button>
        <button className="grid h-10 w-10 place-items-center rounded-2xl bg-secondary"><Video className="h-4 w-4" /></button>
      </header>

      <div className="flex flex-col gap-2 px-4 py-4">
        <div className="mx-auto rounded-full bg-secondary px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          Today
        </div>
        {msgs.map((m) => (
          <div key={m.id} className={cn("flex", m.from === "me" ? "justify-end" : "justify-start")}>
            <div className="max-w-[78%]">
              {m.kind === "image" ? (
                <div className="h-40 w-56 rounded-2xl bg-gradient-to-br from-fuchsia-400 via-purple-500 to-indigo-500" />
              ) : m.kind === "voice" ? (
                <div className="flex items-center gap-2 rounded-2xl border border-border bg-card px-3 py-2.5">
                  <button className="bg-gradient-primary grid h-8 w-8 place-items-center rounded-full text-white">▶</button>
                  <div className="flex h-6 items-center gap-0.5">
                    {[3, 6, 4, 8, 5, 9, 4, 7, 3, 6, 5, 8, 4].map((h, i) => (
                      <span key={i} className="w-0.5 rounded-full bg-primary/60" style={{ height: `${h * 2}px` }} />
                    ))}
                  </div>
                  <span className="text-[10px] tabular-nums text-muted-foreground">0:34</span>
                </div>
              ) : (
                <div className={cn(
                  "relative rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                  m.from === "me"
                    ? "bg-gradient-primary text-primary-foreground rounded-br-md"
                    : "bg-secondary text-foreground rounded-bl-md",
                )}>
                  {m.text}
                  {m.reactions && (
                    <div className="absolute -bottom-3 left-3 rounded-full border border-border bg-card px-1.5 py-0.5 text-xs shadow-card">
                      {m.reactions.join("")}
                    </div>
                  )}
                </div>
              )}
              <div className={cn("mt-1 text-[10px] text-muted-foreground", m.from === "me" && "text-right")}>{m.time}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="sticky bottom-0 z-20 border-t border-border/60 bg-background/90 p-3 backdrop-blur-xl">
        <div className="flex items-center gap-2 rounded-3xl border border-border bg-surface px-2 py-1.5">
          <button className="grid h-9 w-9 place-items-center rounded-2xl bg-secondary text-primary"><Plus className="h-4 w-4" /></button>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Message"
            className="min-w-0 flex-1 bg-transparent px-1 text-sm focus:outline-none"
          />
          <button className="grid h-9 w-9 place-items-center text-muted-foreground"><Smile className="h-4 w-4" /></button>
          <button className="grid h-9 w-9 place-items-center text-muted-foreground"><Camera className="h-4 w-4" /></button>
          {text ? (
            <button onClick={send} className="bg-gradient-sunset grid h-9 w-9 place-items-center rounded-2xl text-white">
              <Send className="h-4 w-4" />
            </button>
          ) : (
            <button className="bg-gradient-primary grid h-9 w-9 place-items-center rounded-2xl text-white"><Mic className="h-4 w-4" /></button>
          )}
        </div>
      </div>
    </MobileShell>
  );
}
