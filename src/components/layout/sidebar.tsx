'use client';

import {
  Home,
  MessageSquareQuote,
  Phone,
  Settings,
  ShoppingCart,
  Users,
  Wrench,
  Fingerprint,
} from 'lucide-react';
import Link from 'next/link';

import { Badge } from '@/components/ui/badge';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { usePathname } from 'next/navigation';
import { Logo } from '../icons/logo';

const menuItems = [
  { href: '/', label: 'Dashboard', icon: Home },
  { href: '#', label: 'Visitors', icon: Fingerprint, badge: '6' },
  { href: '#', label: 'Marketplace', icon: ShoppingCart },
  { href: '#', label: 'Maintenance', icon: Wrench, badge: '3' },
  { href: '#', label: 'Feedback', icon: MessageSquareQuote },
  { href: '#', label: 'Directory', icon: Phone },
  { href: '#', label: 'Residents', icon: Users },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarHeader>
          <Link href="/" className="flex items-center gap-2 font-headline text-lg font-semibold text-sidebar-foreground">
            <Logo className="h-6 w-6 text-accent" />
            <span>Society Hub</span>
          </Link>
        </SidebarHeader>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={{ children: item.label, side: 'right' }}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                  {item.badge && <Badge className="ml-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">{item.badge}</Badge>}
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
         <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton tooltip={{ children: 'Settings', side: 'right' }}>
                    <Settings />
                    <span>Settings</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
         </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
