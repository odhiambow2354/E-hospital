
import { AppShell } from "@/components/AppShell";
import { Footer } from "@/components/Footer";
import { ReactNode } from "react";

interface AppShellWithFooterProps {
  children: ReactNode;
}

export function AppShellWithFooter({ children }: AppShellWithFooterProps) {
  return (
    <div className="flex flex-col min-h-screen">
      <AppShell>
        <div className="flex-grow pb-8">
          {children}
        </div>
      </AppShell>
      <Footer />
    </div>
  );
}
