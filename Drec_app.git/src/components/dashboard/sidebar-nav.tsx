'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutGrid,
  Users,
  Building,
  LandPlot,
  ArrowRightLeft,
  Wallet,
  FileText,
  Bot,
  Settings,
  Map,
} from 'lucide-react';
import { DiamondIcon } from '@/components/icons';
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from '@/components/ui/tooltip';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutGrid },
  { href: '/dashboard/blocks', label: 'Blocks', icon: Building },
  { href: '/dashboard/plots', label: 'Plots', icon: LandPlot },
  { href: '/dashboard/clients', label: 'Clients', icon: Users },
  { href: '/dashboard/transactions', label: 'Transactions', icon: ArrowRightLeft },
  { href: '/dashboard/payments', label: 'Payments', icon: Wallet },
  { href: '/dashboard/reports', label: 'Reports', icon: FileText },
  { href: '/dashboard/maps', label: 'Maps', icon: Map },
  { href: '/dashboard/chatbot', label: 'Chat Assistant', icon: Bot },
];

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex md:flex-col md:border-r h-full bg-card">
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
          <Link href="/dashboard" className="flex items-center gap-2 font-semibold font-headline text-primary">
            <DiamondIcon className="h-6 w-6" />
            <span className="">Diamond Real Estate</span>
          </Link>
        </div>
        <div className="flex-1">
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            <TooltipProvider>
              {navItems.map(({ href, label, icon: Icon }) => (
                <Tooltip key={href} delayDuration={0}>
                  <TooltipTrigger asChild>
                    <Link
                      href={href}
                      className={cn(
                        'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
                        (pathname === href || (href !== '/dashboard' && pathname.startsWith(href))) && 'bg-muted text-primary'
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      {label}
                    </Link>
                  </TooltipTrigger>
                  <TooltipContent side="right">
                    <p>{label}</p>
                  </TooltipContent>
                </Tooltip>
              ))}
            </TooltipProvider>
          </nav>
        </div>
        <div className="mt-auto p-4">
          <nav>
             <Link
                href="#"
                className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
              >
                <Settings className="h-4 w-4" />
                Settings
              </Link>
          </nav>
        </div>
      </div>
    </aside>
  );
}
