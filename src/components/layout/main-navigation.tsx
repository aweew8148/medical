"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Calendar, Stethoscope, Video, Siren } from 'lucide-react';
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';

const navItems = [
    { href: '/', icon: Home, label: 'Dashboard' },
    { href: '/appointments', icon: Calendar, label: 'Appointments' },
    { href: '/prescriptions', icon: Stethoscope, label: 'Prescriptions' },
    { href: '/video-call', icon: Video, label: 'Video Call' },
    { href: '/emergency', icon: Siren, label: 'Emergency' },
];

export function MainNavigation() {
    const pathname = usePathname();
    return (
        <SidebarMenu>
            {navItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton asChild isActive={pathname === item.href}>
                        <Link href={item.href}>
                            <item.icon />{item.label}
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            ))}
        </SidebarMenu>
    );
}
