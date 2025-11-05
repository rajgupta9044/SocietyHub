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
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <div className="lg:col-span-4 space-y-4">
                    <Maintenance />
                </div>
                <div className="lg:col-span-3 space-y-4">
                    <SuggestionTool />
                </div>
            </div>
        </main>
      </SidebarInset>
    </>
  );
}
