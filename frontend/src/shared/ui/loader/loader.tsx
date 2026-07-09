import { Loader2 } from "lucide-react";
import { cn } from "@/shared/lib/utils";

type Props = {
  className?: string;
  size?: number; // px
  "aria-label"?: string;
};

export function Loader({ className, size = 18, "aria-label": ariaLabel = "Loading" }: Props) {
  return (
    <Loader2
      className={cn("animate-spin text-muted-foreground", className)}
      width={size}
      height={size}
      aria-label={ariaLabel}
      role="status"
    />
  );
}
