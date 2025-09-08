import type { Metadata } from 'next';
import './globals.css';
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/toaster";
import { SidebarProvider, Sidebar, SidebarTrigger, SidebarInset, SidebarHeader, SidebarContent, SidebarFooter } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';
import { Logo } from '@/components/icons';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { MainNavigation } from '@/components/layout/main-navigation';

export const metadata: Metadata = {
  title: 'MediCall',
  description: 'Your modern healthcare companion.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap" rel="stylesheet" />
      </head>
      <body className={cn("font-body antialiased")}>
        <SidebarProvider>
          <Sidebar>
            <SidebarHeader>
              <div className="flex items-center gap-2">
                <Logo className="w-8 h-8 text-primary" />
                <h1 className="text-xl font-semibold font-headline">MediCall</h1>
              </div>
            </SidebarHeader>
            <SidebarContent>
              <MainNavigation />
            </SidebarContent>
            <SidebarFooter>
              <div className="flex items-center gap-3 p-2 border-t">
                <Avatar>
                  <AvatarImage src="https://picsum.photos/40" width={40} height={40} data-ai-hint="person" alt="User Avatar"/>
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold">Jane Doe</span>
                </div>
              </div>
            </SidebarFooter>
          </Sidebar>
          <SidebarInset>
            <header className="flex items-center justify-between p-4 border-b md:hidden sticky top-0 bg-background/80 backdrop-blur-sm z-10">
              <div className="flex items-center gap-2">
                <Logo className="w-7 h-7 text-primary" />
                <h1 className="text-lg font-semibold font-headline">MediCall</h1>
              </div>
              <SidebarTrigger asChild>
                <Button variant="ghost" size="icon"><Menu /></Button>
              </SidebarTrigger>
            </header>
            <main className="flex-1 p-4 md:p-6">
              {children}
            </main>
          </SidebarInset>
        </SidebarProvider>
        <Toaster />
      </body>
    </html>
  );
}
