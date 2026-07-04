import { Bell, Search } from "lucide-react";
import { Link } from "@tanstack/react-router";

export function TopBar({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between gap-3 bg-background/70 px-5 py-3 backdrop-blur-xl">
      <div className="min-w-0">
        <h1 className="text-2xl font-extrabold tracking-tight">
          <span className="text-gradient">{title}</span>
        </h1>
        {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <Link
          to={"/search" as never}
          className="grid h-10 w-10 place-items-center rounded-2xl bg-secondary text-foreground/80 transition hover:bg-accent"
          aria-label="Search"
        >
          <Search className="h-5 w-5" />
        </Link>
        <Link
          to={"/notifications" as never}
          className="relative grid h-10 w-10 place-items-center rounded-2xl bg-secondary text-foreground/80 transition hover:bg-accent"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-coral ring-2 ring-background" />
        </Link>
      </div>
    </header>
  );
}
