import type { ReactNode } from "react";
import { BottomNav } from "./bottom-nav";

/** Mobile-first app shell with bottom navigation. */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto min-h-screen w-full max-w-md bg-off-white pb-24">
      {children}
      <BottomNav />
    </div>
  );
}
