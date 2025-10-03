"use client";

import { SidebarTrigger } from "@/components/ui/sidebar";

export function Header() {
  return (
    <header className="flex h-14 items-center gap-4 border-b bg-background/60 px-4 md:px-6 backdrop-blur-sm sticky top-0 z-10">
      <SidebarTrigger className="md:hidden" />
      <h1 className="text-lg font-semibold md:text-xl font-headline">
        Global Bloom Dashboard
      </h1>
    </header>
  );
}
