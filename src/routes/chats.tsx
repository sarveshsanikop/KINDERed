import { createFileRoute, Link } from "@tanstack/react-router";
import { MobileShell } from "@/components/MobileShell";
import { chats } from "@/lib/mock-data";
import { Search, Edit3, Pin } from "lucide-react";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/chats")({
  head: () => ({ meta: [{ title: "Chats — Kindred" }] }),
  component: Chats,
});

function Chats() {
  const pinned = chats.filter(c => c.pinned);
  const rest = chats.filter(c => !c.pinned);
  return (
    <MobileShell>
      <header className="sticky top-0 z-20 bg-background/80 px-5 pb-2 pt-4 backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-extrabold tracking-tight">Chats</h1>
          <button className="bg-gradient-primary grid h-10 w-10 place-items-center rounded-2xl text-white shadow-soft">
            <Edit3 className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-3 flex items-center gap-2 rounded-2xl bg-secondary px-3 py-2.5">
          <Search className="h-4 w-4 text-muted-foreground" />
          <input placeholder="Search conversations" className="flex-1 bg-transparent text-sm focus:outline-none" />
        </div>
        <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto pb-1">
          {chats.map((c) => (
            <div key={c.id} className="flex w-14 shrink-0 flex-col items-center gap-1">
              <div className="relative">
                <div className={cn("grid h-14 w-14 place-items-center rounded-2xl text-white font-bold", c.person.avatar)}>
                  {c.person.initial}
                </div>
                {c.online && <span className="absolute right-0 top-0 h-3.5 w-3.5 rounded-full bg-success ring-2 ring-background" />}
              </div>
              <span className="w-full truncate text-center text-[10px] font-medium">{c.person.name.split(" ")[0]}</span>
            </div>
          ))}
        </div>
      </header>

      <section className="px-3 pt-2">
        {pinned.length > 0 && (
          <>
            <div className="flex items-center gap-1.5 px-3 pb-1 pt-2 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
              <Pin className="h-3 w-3" /> Pinned
            </div>
            {pinned.map((c) => <ChatRow key={c.id} c={c} />)}
          </>
        )}
        <div className="px-3 pb-1 pt-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
          Recent
        </div>
        {rest.map((c) => <ChatRow key={c.id} c={c} />)}
      </section>
    </MobileShell>
  );
}

function ChatRow({ c }: { c: (typeof chats)[number] }) {
  return (
    <Link
      to={"/chat/$id" as never}
      params={{ id: c.id } as never}
      className="flex items-center gap-3 rounded-2xl px-3 py-2.5 transition hover:bg-secondary"
    >
      <div className="relative">
        <div className={cn("grid h-14 w-14 place-items-center rounded-2xl text-white font-bold", c.person.avatar)}>
          {c.person.initial}
        </div>
        {c.online && <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-success ring-2 ring-background" />}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate font-semibold">{c.person.name}</p>
          <span className={cn("shrink-0 text-[11px]", c.unread ? "font-bold text-primary" : "text-muted-foreground")}>{c.time}</span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <p className={cn("truncate text-sm", c.typing ? "text-primary font-semibold" : "text-muted-foreground")}>
            {c.typing ? "typing…" : c.last}
          </p>
          {c.unread ? (
            <span className="bg-gradient-sunset grid h-5 min-w-5 place-items-center rounded-full px-1.5 text-[10px] font-black text-white">{c.unread}</span>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
