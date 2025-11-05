import { Header } from '@/components/layout/header';
import { AppSidebar } from '@/components/layout/sidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import Maintenance from '@/components/dashboard/maintenance';
import SuggestionTool from '@/components/dashboard/suggestion-tool';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function MaintenancePage() {
  return (
    <>
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1 space-y-4 p-4 md:p-8 pt-6">
            <Maintenance />
            <SuggestionTool />
        </main>
      </SidebarInset>
    </>
  );
}
