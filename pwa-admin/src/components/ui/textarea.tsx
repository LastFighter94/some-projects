import * as React from "react";

import { cn } from "@/lib/utils";

function Textarea({
  className,
  variant = "underline",
  ...props
}: React.ComponentProps<"textarea"> & {
  variant?: "underline" | "outlined";
}) {
  return (
    <textarea
      data-slot="textarea"
      data-variant={variant}
      className={cn(
        "flex w-full text-base transition-[color,border-color] outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive md:text-sm dark:aria-invalid:border-destructive/50",
        variant === "underline" &&
          "field-sizing-content min-h-16 resize-none rounded-none border border-transparent border-b-input bg-transparent px-0 py-3 focus-visible:border-b-ring",
        variant === "outlined" &&
          "min-h-[80px] resize-y rounded-sm border border-input bg-background px-3 py-2 shadow-[0_1px_2px_rgba(0,0,0,0.1)] focus-visible:border-ring",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
