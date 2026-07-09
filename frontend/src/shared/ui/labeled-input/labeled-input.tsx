import * as React from "react";
import { cn } from "@/shared/lib/utils";
import { Input } from "@/shared/ui/kit/input";

type Props = Omit<React.InputHTMLAttributes<HTMLInputElement>, "value"> & {
  label?: string;
  className?: string;
  inputClassName?: string;
  leftSlot?: React.ReactNode;
  value?: string | number | null | undefined;
};

export function LabeledInput({
  label,
  className,
  inputClassName,
  leftSlot,
  value,
  ...inputProps
}: Props) {
  const strValue = value == null ? "" : String(value);

  return (
    <div className={cn("flex flex-col", className)}>
      {label ? <div className="text-sm mb-2">{label}</div> : null}

      <div className={cn("relative flex items-center", leftSlot && "pl-0")}>
        {leftSlot ? (
          <div className="absolute left-3 top-1/2 -translate-y-1/2">{leftSlot}</div>
        ) : null}

        <Input
          {...inputProps}
          value={strValue}
          className={cn(leftSlot && "pl-9", inputClassName)}
        />
      </div>
    </div>
  );
}
