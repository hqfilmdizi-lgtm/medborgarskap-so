import type { ReactNode } from "react";
import { Navbar } from "./Navbar";
import { DisclaimerFooter } from "./DisclaimerFooter";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="sticky top-0 z-50 shadow-sm">
        <Navbar />
      </header>
      <main className="flex-1">{children}</main>
      <DisclaimerFooter />
    </div>
  );
}
