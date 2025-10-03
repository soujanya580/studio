
"use client";

import { Leaf, WandSparkles } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { HistoricalComparisonTool } from "../bloom-watch/historical-comparison-tool";
import type { Location } from "@/lib/mock-data";

type HeaderProps = {
  selectedLocation: Location | null;
}

export function Header({ selectedLocation }: HeaderProps) {
  return (
    <header className="flex h-16 items-center justify-between gap-4 border-b bg-background/60 px-4 md:px-6 backdrop-blur-sm sticky top-0 z-20">
      <div className="flex items-center gap-2">
        <Leaf className="text-primary size-7" />
        <h1 className="font-headline text-2xl text-primary">BloomWatch</h1>
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="gap-2">
            <WandSparkles className="text-accent" />
            AI Analysis
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-screen max-w-md p-4" align="end">
          <HistoricalComparisonTool selectedLocation={selectedLocation} />
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
