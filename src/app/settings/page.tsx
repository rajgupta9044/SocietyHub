import { Header } from '@/components/layout/header';
import { AppSidebar } from '@/components/layout/sidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Settings } from 'lucide-react';

export default function SettingsPage() {
  return (
    <>
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1 space-y-4 p-4 md:p-8 pt-6">
          <Card>
            <CardHeader>
                <CardTitle className='font-headline'>Settings</CardTitle>
                <CardDescription>Manage your application settings.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col items-center justify-center h-64 text-muted-foreground border-2 border-dashed rounded-lg">
                    <Settings className="w-16 h-16 mb-4" />
                    <p className="text-lg">Settings page is under construction.</p>
                    <p className="text-sm">Come back soon!</p>
                </div>
            </CardContent>
          </Card>
        </main>
      </SidebarInset>
    </>
  );
}
