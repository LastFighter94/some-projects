import { cn } from "@/lib/utils";

/** SelectTrigger на шаге 4 — те же токены, что у `Input` (светлая и тёмная тема). */
export const step4SelectTriggerClass = cn(
  "h-9 w-full min-w-0 rounded-[8px] border-input bg-background px-3 py-1 text-base font-normal text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.1)] md:text-sm",
  "hover:bg-background focus-visible:border-ring focus-visible:ring-0",
  "data-placeholder:text-muted-foreground",
  "dark:border-input dark:bg-background dark:text-foreground dark:shadow-none dark:hover:bg-background",
  "dark:data-placeholder:text-muted-foreground dark:focus-visible:border-ring",
  "[&_svg]:text-muted-foreground",
);
