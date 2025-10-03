import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SidebarProvider, Sidebar, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { Header } from "@/components/layout/header";
import { InteractiveMap } from "@/components/bloom-watch/interactive-map";
import { TrendDashboard } from "@/components/bloom-watch/trend-dashboard";

export default function Home() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1 p-4 md:p-6">
          <Tabs defaultValue="map">
            <TabsList className="mb-4">
              <TabsTrigger value="map">Interactive Map</TabsTrigger>
              <TabsTrigger value="trends">Trend Analytics</TabsTrigger>
            </TabsList>
            <TabsContent value="map">
              <InteractiveMap />
            </TabsContent>
            <TabsContent value="trends">
              <TrendDashboard />
            </TabsContent>
          </Tabs>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
