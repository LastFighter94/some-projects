import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  BarChart2,
  GitFork,
  LayoutGrid,
  LineChart,
  Mail,
  Radio,
  Smartphone,
  User,
} from "lucide-react";

import { SidebarNavItem, type SidebarNavItemProps } from "./SidebarNavItem";
import { SidebarUserCard } from "./SidebarUserCard";
import LogoIcon from "@/components/icons/LogoIcon.tsx";
import { cn } from "@/lib/utils";

const PRIMARY_NAV: readonly SidebarNavItemProps[] = [
  { to: "/", label: "Главная", icon: LayoutGrid },
  { to: "/pwa", label: "PWA", icon: Smartphone },
  { to: "/push", label: "Push-рассылки", icon: Mail },
  { to: "/domains", label: "Домены", icon: Radio },
  { to: "/stats", label: "Статистика", icon: LineChart },
] as const;

const SECONDARY_NAV: readonly SidebarNavItemProps[] = [
  { to: "/integrations", label: "Интеграции", icon: GitFork },
  { to: "/users", label: "Пользователи", icon: User },
  { to: "/analytics", label: "Аналитика", icon: BarChart2 },
] as const;

export function AppSidebar() {
  const { isMobile } = useSidebar();

  return (
    <Sidebar className="data-[side=left]:border-r-0 [&_[data-sidebar=sidebar]]:bg-transparent">
      <div
        className={cn(
          "flex min-w-0 flex-col overflow-hidden bg-sidebar",
          isMobile
            ? "h-full w-full max-w-full rounded-xl"
            : "mb-[10px] ml-[10px] mt-[10px] flex-1 rounded-xl",
        )}
      >
        <SidebarHeader>
          <div className="flex items-center max-h-8 m-2 gap-2 px-1 py-1">
            <LogoIcon />
            <span className="text-sm font-semibold">PWA Constructor</span>
          </div>
        </SidebarHeader>
        <SidebarContent className="min-w-0 w-full max-w-full overflow-x-hidden">
          <SidebarGroup className="w-full max-w-full">
            <SidebarGroupLabel className="font-normal text-[#0A0A0A] dark:text-[#F8FAFC]">
              Меню
            </SidebarGroupLabel>
            <SidebarGroupContent className="w-full max-w-full">
              <SidebarMenu className="w-full max-w-full">
                {PRIMARY_NAV.map((item) => (
                  <SidebarNavItem key={item.to} {...item} />
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
          <div className={"px-4 w-full"}>
            <div className={"w-full h-[1px] bg-[#E5E5E5] dark:bg-[#222636]"} />
          </div>
          <SidebarGroup className="w-full max-w-full">
            <SidebarGroupContent className="w-full max-w-full">
              <SidebarMenu className="w-full max-w-full">
                {SECONDARY_NAV.map((item) => (
                  <SidebarNavItem key={item.to} {...item} />
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarFooter>
          <SidebarUserCard />
        </SidebarFooter>
      </div>
    </Sidebar>
  );
}
