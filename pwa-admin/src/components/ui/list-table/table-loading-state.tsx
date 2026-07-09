import { Loader2 } from "lucide-react";
import { TableStatePanel } from "./table-state-panel";

export function TableLoadingState({
  breakpoint = "md",
}: {
  breakpoint?: "md" | "lg";
}) {
  const desktopClass = breakpoint === "md" ? "md:flex" : "lg:flex";
  const mobileClass = breakpoint === "md" ? "md:hidden" : "lg:hidden";

  return (
    <>
      <TableStatePanel className={`hidden h-[320px] ${desktopClass}`}>
        <Loader2 className="size-6 animate-spin text-muted-foreground" />
      </TableStatePanel>
      <TableStatePanel className={`flex h-40 ${mobileClass}`}>
        <Loader2 className="size-6 animate-spin text-muted-foreground" />
      </TableStatePanel>
    </>
  );
}
