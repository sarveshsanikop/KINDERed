import { useState } from "react";
import { Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, MapPin, Calendar, Users } from "lucide-react";
import type { Post } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export function PostCard({ post }: { post: Post }) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  return (
    <article className="animate-float-up rounded-3xl border border-border/60 bg-card p-4 shadow-card">
      <header className="mb-3 flex items-center gap-3">
        <div className={cn("grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-white font-bold", post.author.avatar)}>
          {post.author.initial}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <p className="truncate font-semibold">{post.author.name}</p>
            {post.author.verified && (
              <span className="grid h-4 w-4 place-items-center rounded-full bg-primary text-[9px] font-black text-primary-foreground">✓</span>
            )}
          </div>
          <p className="truncate text-xs text-muted-foreground">
            {post.author.handle} · {post.time}
          </p>
        </div>
        <button className="rounded-xl p-2 text-muted-foreground hover:bg-secondary" aria-label="More">
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </header>

      <p className="text-[15px] leading-relaxed text-foreground/90">{post.text}</p>

      {post.kind === "image" && post.imageGradient && (
        <div className={cn("relative mt-3 aspect-[4/3] w-full overflow-hidden rounded-2xl", post.imageGradient)}>
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          <div className="absolute bottom-3 left-3 rounded-full bg-black/40 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur">
            📷 by {post.author.handle}
          </div>
        </div>
      )}

      {post.kind === "poll" && post.poll && (
        <div className="mt-3 rounded-2xl border border-border bg-surface p-4">
          <p className="mb-3 text-sm font-semibold">{post.poll.question}</p>
          <div className="space-y-2">
            {post.poll.options.map((o, i) => (
              <button
                key={i}
                className="relative w-full overflow-hidden rounded-xl border border-border bg-background p-3 text-left transition hover:border-primary"
              >
                <div
                  className="absolute inset-y-0 left-0 bg-gradient-primary opacity-20"
                  style={{ width: `${o.pct}%` }}
                />
                <div className="relative flex items-center justify-between text-sm">
                  <span className="font-medium">{o.label}</span>
                  <span className="tabular-nums text-muted-foreground">{o.pct}%</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {post.kind === "event" && post.event && (
        <div className="mt-3 overflow-hidden rounded-2xl border border-border bg-surface">
          <div className="bg-gradient-cool h-20" />
          <div className="p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Event</p>
            <p className="mt-1 font-bold">{post.event.title}</p>
            <div className="mt-2 space-y-1 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" />{post.event.date}</div>
              <div className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />{post.event.location}</div>
              <div className="flex items-center gap-1.5"><Users className="h-3.5 w-3.5" />{post.event.going} going</div>
            </div>
            <button className="bg-gradient-primary mt-3 w-full rounded-xl py-2.5 text-sm font-semibold text-primary-foreground shadow-soft">
              RSVP
            </button>
          </div>
        </div>
      )}

      <div className="mt-3 flex flex-wrap gap-1.5">
        {post.tags.map((t) => (
          <span key={t} className="rounded-full bg-accent px-2.5 py-1 text-[11px] font-semibold text-accent-foreground">
            #{t}
          </span>
        ))}
      </div>

      <footer className="mt-3 flex items-center justify-between border-t border-border/70 pt-3 text-muted-foreground">
        <button
          onClick={() => setLiked((v) => !v)}
          className={cn("flex items-center gap-1.5 rounded-xl px-2 py-1.5 text-sm transition", liked && "text-coral")}
        >
          <Heart className={cn("h-5 w-5", liked && "fill-current animate-pop")} />
          <span className="tabular-nums">{post.likes + (liked ? 1 : 0)}</span>
        </button>
        <button className="flex items-center gap-1.5 rounded-xl px-2 py-1.5 text-sm">
          <MessageCircle className="h-5 w-5" />
          <span className="tabular-nums">{post.comments}</span>
        </button>
        <button className="flex items-center gap-1.5 rounded-xl px-2 py-1.5 text-sm">
          <Share2 className="h-5 w-5" />
        </button>
        <button
          onClick={() => setSaved((v) => !v)}
          className={cn("flex items-center gap-1.5 rounded-xl px-2 py-1.5 text-sm", saved && "text-primary")}
        >
          <Bookmark className={cn("h-5 w-5", saved && "fill-current")} />
        </button>
      </footer>
    </article>
  );
}
