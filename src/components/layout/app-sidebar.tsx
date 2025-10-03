"use client";

import { Leaf } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarGroup,
} from "@/components/ui/sidebar";
import { HistoricalComparisonTool } from "@/components/bloom-watch/historical-comparison-tool";

export function AppSidebar() {
  return (
    <Sidebar variant="inset" side="left" collapsible="icon">
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <Leaf className="text-primary size-6" />
          <h1 className="font-headline text-2xl text-primary">BloomWatch</h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <HistoricalComparisonTool />
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
