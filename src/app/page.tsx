import {
  Activity,
  DollarSign,
  Users,
  Wrench,
} from 'lucide-react';
import { Header } from '@/components/layout/header';
import { AppSidebar } from '@/components/layout/sidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export default function Home() {
  return (
    <>
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1 space-y-4 p-4 md:p-8 pt-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                    Total Residents
                    </CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold font-headline">1,234</div>
                    <p className="text-xs text-muted-foreground">
                    +20.1% from last month
                    </p>
                </CardContent>
                </Card>
                <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">
                    Maintenance Dues
                    </CardTitle>
                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold font-headline">₹45,231.89</div>
                    <p className="text-xs text-muted-foreground">
                    +180.1% from last month
                    </p>
                </CardContent>
                </Card>
                <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Open Tickets</CardTitle>
                    <Wrench className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold font-headline">+12</div>
                    <p className="text-xs text-muted-foreground">
                    +19% from last month
                    </p>
                </CardContent>
                </Card>
                <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Visitors Today</CardTitle>
                    <Activity className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold font-headline">+57</div>
                    <p className="text-xs text-muted-foreground">
                    +2 since last hour
                    </p>
                </CardContent>
                </Card>
            </div>
            <div className='pt-8'>
                <h2 className="text-2xl font-headline font-semibold mb-4">Quick Actions</h2>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    <Card className="hover:bg-muted/50 transition-colors">
                        <Link href="/visitors" className='block h-full'>
                            <CardHeader>
                                <CardTitle className='font-headline text-lg'>Visitor Management</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className='text-muted-foreground text-sm'>Pre-approve visitors and view logs.</p>
                            </CardContent>
                        </Link>
                    </Card>
                     <Card className="hover:bg-muted/50 transition-colors">
                        <Link href="/maintenance" className='block h-full'>
                            <CardHeader>
                                <CardTitle className='font-headline text-lg'>Maintenance Requests</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className='text-muted-foreground text-sm'>Raise and track maintenance tickets.</p>
                            </CardContent>
                        </Link>
                    </Card>
                     <Card className="hover:bg-muted/50 transition-colors">
                        <Link href="/feedback" className='block h-full'>
                            <CardHeader>
                                <CardTitle className='font-headline text-lg'>Feedback & Complaints</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className='text-muted-foreground text-sm'>Submit feedback or raise complaints.</p>
                            </CardContent>
                        </Link>
                    </Card>
                     <Card className="hover:bg-muted/50 transition-colors">
                        <Link href="/marketplace" className='block h-full'>
                            <CardHeader>
                                <CardTitle className='font-headline text-lg'>Marketplace</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className='text-muted-foreground text-sm'>Buy and sell with neighbors.</p>
                            </CardContent>
                        </Link>
                    </Card>
                </div>
            </div>
        </main>
      </SidebarInset>
    </>
  );
}
