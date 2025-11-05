import { Header } from '@/components/layout/header';
import { AppSidebar } from '@/components/layout/sidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import EntryManagement from '@/components/dashboard/entry-management';

export default function VisitorsPage() {
  return (
    <>
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1 space-y-4 p-4 md:p-8 pt-6">
          <EntryManagement />
        </main>
      </SidebarInset>
    </>
  );
}
