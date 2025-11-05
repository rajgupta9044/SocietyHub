import { Header } from '@/components/layout/header';
import { AppSidebar } from '@/components/layout/sidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import Marketplace from '@/components/dashboard/marketplace';
import LocalShops from '@/components/dashboard/local-shops';

export default function MarketplacePage() {
  return (
    <>
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1 space-y-4 p-4 md:p-8 pt-6">
            <div className="space-y-4">
              <Marketplace />
              <LocalShops />
            </div>
        </main>
      </SidebarInset>
    </>
  );
}
