import type { ReactNode } from "react";
import { BottomNav } from "./BottomNav";

/**
 * Mobile phone frame. Centers a phone-sized viewport on desktop,
 * fills the screen on mobile.
 */
export function MobileShell({
  children,
  hideNav,
  headerless,
}: {
  children: ReactNode;
  hideNav?: boolean;
  headerless?: boolean;
}) {
  return (
    <div className="bg-mesh flex min-h-screen w-full items-center justify-center bg-background p-0 sm:p-6">
      <div
        className={
          "relative flex h-[100dvh] w-full max-w-[440px] flex-col overflow-hidden bg-background text-foreground shadow-none sm:h-[860px] sm:rounded-[44px] sm:border sm:border-border/60 sm:shadow-glow"
        }
      >
        <div
          className={
            "no-scrollbar relative flex-1 overflow-y-auto " +
            (hideNav ? "pb-2" : "pb-28") +
            (headerless ? "" : " pt-safe")
          }
        >
          {children}
        </div>
        {!hideNav && <BottomNav />}
      </div>
    </div>
  );
}
