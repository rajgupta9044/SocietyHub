'use client';

import { useState } from 'react';
import {
  Activity,
  DollarSign,
  Users,
  CreditCard,
  Package,
} from 'lucide-react';
import { Header } from '@/components/layout/header';
import { AppSidebar } from '@/components/layout/sidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog';

const orders = [
    {
      order: "#3210",
      status: "Out for delivery",
      shop: "FreshMart",
      total: "₹450.00",
    },
    {
      order: "#3209",
      status: "Delivered",
      shop: "Daily Needs",
      total: "₹150.00",
    },
    {
      order: "#3208",
      status: "Accepted",
      shop: "FreshMart",
      total: "₹250.00",
    },
  ];

const dueDetails = [
    { service: 'Plumber', amount: '₹850.00', date: '2025-10-28' },
    { service: 'Electrician', amount: '₹600.50', date: '2025-10-25' },
    { service: 'Carpenter', amount: '₹750.00', date: '2025-10-22' },
    { service: 'Common Area Cleaning', amount: '₹350.00', date: '2025-10-20' },
];

export default function Home() {
  const [isDuesModalOpen, setIsDuesModalOpen] = useState(false);

  return (
    <>
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1 space-y-4 p-4 md:p-8 pt-6">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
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
                
                <Dialog open={isDuesModalOpen} onOpenChange={setIsDuesModalOpen}>
                    <DialogTrigger asChild>
                        <Card className="cursor-pointer hover:bg-muted/50 transition-colors">
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium">
                                Maintenance Dues
                                </CardTitle>
                                <DollarSign className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold font-headline">₹2,550.50</div>
                                <p className="text-xs text-muted-foreground">
                                Click to see breakdown
                                </p>
                            </CardContent>
                        </Card>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Maintenance Dues Breakdown</DialogTitle>
                            <DialogDescription>
                                Detailed list of charges for the current billing cycle.
                            </DialogDescription>
                        </DialogHeader>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Service</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead className="text-right">Amount</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {dueDetails.map(due => (
                                    <TableRow key={due.service}>
                                        <TableCell className='font-medium'>{due.service}</TableCell>
                                        <TableCell>{due.date}</TableCell>
                                        <TableCell className='text-right'>{due.amount}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                         <div className="text-right pr-4 pt-2">
                            <p className="text-sm text-muted-foreground">Total Dues</p>
                            <p className="text-lg font-bold font-headline">₹2,550.50</p>
                        </div>
                    </DialogContent>
                </Dialog>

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
             <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7 pt-4">
                <div className="lg:col-span-4 space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                         <Card className="hover:bg-muted/50 transition-colors">
                            <Link href="/marketplace" className='block h-full'>
                                <CardHeader>
                                    <CardTitle className='font-headline text-lg'>Marketplace</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className='text-muted-foreground text-sm'>Order from local vendors within the society.</p>
                                </CardContent>
                            </Link>
                        </Card>
                         <Card className="hover:bg-muted/50 transition-colors">
                            <Link href="/exchange" className='block h-full'>
                                <CardHeader>
                                    <CardTitle className='font-headline text-lg'>Product Exchange</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className='text-muted-foreground text-sm'>Buy, sell, or exchange items with residents.</p>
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
                            <Link href="/feedback" className='block h-full'>
                                <CardHeader>
                                    <CardTitle className='font-headline text-lg'>Feedback & Complaints</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className='text-muted-foreground text-sm'>Submit feedback or raise complaints.</p>
                                </CardContent>
                            </Link>
                        </Card>
                    </div>
                </div>
                <div className="lg:col-span-3 space-y-4">
                    <Card>
                        <CardHeader className='flex-row items-center'>
                            <div className='flex-1'>
                                <CardTitle className='font-headline text-lg'>My Orders</CardTitle>
                                <CardDescription>Track your recent marketplace orders.</CardDescription>
                            </div>
                            <Button asChild size="sm" className="ml-auto gap-1">
                                <Link href="/marketplace">
                                    View All
                                    <Package className="h-4 w-4" />
                                </Link>
                            </Button>
                        </CardHeader>
                        <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Order</TableHead>
                                    <TableHead>Shop</TableHead>
                                    <TableHead>Total</TableHead>
                                    <TableHead className="text-right">Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {orders.map(order => (
                                    <TableRow key={order.order}>
                                        <TableCell className="font-medium">{order.order}</TableCell>
                                        <TableCell>{order.shop}</TableCell>
                                        <TableCell>{order.total}</TableCell>
                                        <TableCell className="text-right">
                                            <Badge variant={order.status === 'Delivered' ? 'secondary' : 'default'}>{order.status}</Badge>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle className='font-headline text-lg'>Due Payments</CardTitle>
                             <CardDescription>Clear outstanding payments for household orders.</CardDescription>
                        </CardHeader>
                        <CardContent className="grid gap-4">
                            <div className="flex items-center gap-4">
                                <CreditCard className="h-8 w-8 text-muted-foreground" />
                                <div className='flex-1'>
                                    <p className="text-sm font-medium leading-none">Monthly Dues</p>
                                    <p className="text-sm text-muted-foreground">For orders placed by family members.</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-lg font-bold font-headline">₹2,150.00</p>
                                    <Button size="sm" variant="outline" className="mt-1">Pay Now</Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </main>
      </SidebarInset>
    </>
  );
}
