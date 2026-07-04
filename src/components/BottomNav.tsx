import { Link, useRouterState } from "@tanstack/react-router";
import { Home, Heart, Plus, MessageCircle, User } from "lucide-react";
import { cn } from "@/lib/utils";

type Tab = { to: string; icon: typeof Home; label: string; center?: boolean };
const tabs: Tab[] = [
  { to: "/", icon: Home, label: "Home" },
  { to: "/discover", icon: Heart, label: "Discover" },
  { to: "/create", icon: Plus, label: "Create", center: true },
  { to: "/chats", icon: MessageCircle, label: "Chats" },
  { to: "/profile", icon: User, label: "You" },
];

export function BottomNav() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <nav className="absolute inset-x-0 bottom-0 z-40 px-3 pb-3 pt-2">
      <div className="glass shadow-soft mx-auto flex items-center justify-around rounded-3xl px-2 py-2">
        {tabs.map(({ to, icon: Icon, label, center }) => {
          const active = to === "/" ? pathname === "/" : pathname.startsWith(to);
          if (center) {
            return (
              <Link
                key={to}
                to={to as never}
                className="bg-gradient-sunset -mt-6 grid h-14 w-14 shrink-0 place-items-center rounded-2xl shadow-glow transition-transform active:scale-95"
              >
                <Icon className="h-6 w-6 text-white" strokeWidth={2.5} />
              </Link>
            );
          }
          return (
            <Link
              key={to}
              to={to as never}
              className={cn(
                "flex flex-1 flex-col items-center gap-0.5 rounded-2xl py-2 transition-colors",
                active ? "text-primary" : "text-muted-foreground",
              )}
            >
              <Icon
                className={cn("h-6 w-6 transition-transform", active && "scale-110")}
                strokeWidth={active ? 2.5 : 2}
                fill={active && (label === "Discover") ? "currentColor" : "none"}
              />
              <span className="text-[10px] font-semibold tracking-wide">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
