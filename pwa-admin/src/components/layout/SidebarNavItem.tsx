import { Link, useRouterState, type LinkProps } from "@tanstack/react-router";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import {
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

export type SidebarNavItemProps = {
  to: LinkProps["to"];
  label: string;
  icon: LucideIcon;
};

export function SidebarNavItem({ to, label, icon: Icon }: SidebarNavItemProps) {
  const { isMobile, setOpenMobile } = useSidebar();
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  });
  const isActive =
    to === "/"
      ? pathname === "/"
      : typeof to === "string" && pathname.startsWith(to);

  const handleClick = () => {
    if (isMobile) setOpenMobile(false);
  };

  return (
    <SidebarMenuItem className="w-full min-w-0 max-w-full">
      <SidebarMenuButton
        asChild
        className={cn(
          "h-auto w-full max-w-full min-w-0 gap-3 rounded-[8px] px-2 py-2.5 text-sm [&_svg]:size-4",
          isActive
            ? "bg-[#4D70FA] text-white hover:bg-[#4D70FA] hover:text-white active:bg-[#4D70FA] active:text-white"
            : "text-gray-700 dark:text-white hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-sidebar-accent",
        )}
      >
        <Link
          to={to}
          onClick={handleClick}
          aria-current={isActive ? "page" : undefined}
          className="flex w-full max-w-full min-w-0 items-center gap-3"
        >
          <Icon aria-hidden="true" className="shrink-0" />
          <span className="truncate">{label}</span>
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}
