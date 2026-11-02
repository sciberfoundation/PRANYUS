import React from "react";
import { Header } from "./header";
import { Footer } from "./footer";

interface SiteShellProps {
  children: React.ReactNode;
}

export const SiteShell: React.FC<SiteShellProps> = ({ children }) => {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground overflow-x-hidden">
      <Header />
      <div className="flex-1 w-full flex flex-col">{children}</div>
      <Footer />
    </div>
  );
};
