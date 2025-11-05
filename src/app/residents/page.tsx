import { Header } from '@/components/layout/header';
import { AppSidebar } from '@/components/layout/sidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Users } from 'lucide-react';

export default function ResidentsPage() {
  return (
    <>
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1 space-y-4 p-4 md:p-8 pt-6">
          <Card>
            <CardHeader>
                <CardTitle className='font-headline'>Residents</CardTitle>
                <CardDescription>Manage resident information.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col items-center justify-center h-64 text-muted-foreground border-2 border-dashed rounded-lg">
                    <Users className="w-16 h-16 mb-4" />
                    <p className="text-lg">No resident data available.</p>
                    <p className="text-sm">Start by adding new residents.</p>
                </div>
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
    </>
  );
}
