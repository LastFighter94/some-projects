import { Outlet } from "@tanstack/react-router";

import { SidebarProvider } from "@/components/ui/sidebar";

import { AppSidebar } from "./AppSidebar";

export function AppLayout() {
  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar />
      <main className="flex h-full min-w-0 w-full max-w-full flex-1">
        {/*<SidebarTrigger />*/}
        <Outlet />
      </main>
    </SidebarProvider>
    // <SidebarProvider className="min-h-screen gap-3 bg-gray-100 p-3">
    //   <AppSidebar />
    //   <main className="flex-1 overflow-auto rounded-3xl bg-white p-6">
    //     <Outlet />
    //   </main>
    // </SidebarProvider>
  );
}
