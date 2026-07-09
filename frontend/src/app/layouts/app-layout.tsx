import { Outlet } from "react-router-dom";
import { Navbar } from "@/widgets/navbar/ui/navbar";
import { NotifyAlert } from "@/shared/ui/notify-alert/notify-alert";
import { useRouteTitle } from "@/shared/lib/use-route-title";

export function AppLayout() {
  useRouteTitle("PBN.BOT");

  return (
    <div className="flex h-screen min-h-0 flex-col gap-[12px] overflow-hidden bg-background px-7.5 py-7.5 text-foreground">
      <Navbar />
      <main className="flex min-h-0 flex-1 flex-col overflow-x-hidden overflow-y-auto overscroll-y-contain">
        <Outlet />
      </main>

      <NotifyAlert />
    </div>
  );
}
