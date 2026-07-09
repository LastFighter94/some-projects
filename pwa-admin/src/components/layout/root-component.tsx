import { Outlet } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";

export function RootComponent() {
  return (
    <>
      <Outlet />
      <Toaster position="bottom-right" />
      {/*<TanStackRouterDevtools position="bottom-right"/>*/}
    </>
  );
}
