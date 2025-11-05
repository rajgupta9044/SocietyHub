import { Header } from '@/components/layout/header';
import { AppSidebar } from '@/components/layout/sidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Phone } from 'lucide-react';

export default function DirectoryPage() {
  return (
    <>
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1 space-y-4 p-4 md:p-8 pt-6">
          <Card>
            <CardHeader>
                <CardTitle className='font-headline'>Directory</CardTitle>
                <CardDescription>Contact information for residents and staff.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col items-center justify-center h-64 text-muted-foreground border-2 border-dashed rounded-lg">
                    <Phone className="w-16 h-16 mb-4" />
                    <p className="text-lg">Directory is currently empty.</p>
                    <p className="text-sm">Check back later for updates.</p>
                </div>
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
    </>
  );
}
