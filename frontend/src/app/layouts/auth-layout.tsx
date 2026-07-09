import { Outlet } from "react-router-dom";
import { NotifyAlert } from "@/shared/ui/notify-alert/notify-alert";
import { useRouteTitle } from "@/shared/lib/use-route-title";

export function AuthLayout() {
  useRouteTitle("PBN.BOT");

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <Outlet />
      </div>

      <NotifyAlert />
    </div>
  );
}
