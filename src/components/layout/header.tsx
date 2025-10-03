
"use client";

import { Leaf } from "lucide-react";
import { SidebarTrigger } from "../ui/sidebar";

export function Header() {
  return (
    <header className="flex h-16 items-center justify-between gap-4 border-b bg-background/60 px-4 md:px-6 backdrop-blur-sm sticky top-0 z-30">
      <div className="flex items-center gap-2">
        <SidebarTrigger />
        <Leaf className="text-primary size-7" />
        <h1 className="font-headline text-2xl text-primary">BloomWatch</h1>
      </div>
    </header>
  );
}
