import { Outlet } from "@tanstack/react-router";
import { Card } from "@/components/ui/card.tsx";
import LogoIcon from "@/components/icons/LogoIcon.tsx";

export function AuthLayout() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30 p-8">
      <Card className="w-[383px] gap-5 rounded-[14px] border border-[#E5E5E5] bg-white shadow-none ring-0 dark:border-muted dark:bg-background">
        <div className="flex items-center gap-2 self-center text-center">
          <LogoIcon />
          <span className="h-5 text-center font-semibold">PWA Constructor</span>
        </div>
        <div className="px-8">
          <Outlet />
        </div>
      </Card>
    </div>
  );
}
