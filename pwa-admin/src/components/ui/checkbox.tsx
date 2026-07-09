import * as React from "react";
import { Checkbox as CheckboxPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";
import { CheckIcon } from "lucide-react";

function Checkbox({
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer relative flex size-4.5 shrink-0 items-center justify-center rounded-none border border-input bg-transparent transition-shadow outline-none group-has-disabled/field:opacity-50 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 aria-invalid:aria-checked:border-primary dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground dark:data-checked:bg-primary",
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-none [&>svg]:size-3.5"
      >
        <CheckIcon />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

type LabelCheckboxProps = React.ComponentProps<
  typeof CheckboxPrimitive.Root
> & {
  label: string;
  containerClassName?: string;
  labelClassName?: string;
};

function LabelCheckbox({
  label,
  containerClassName,
  labelClassName,
  className,
  id,
  ...checkboxProps
}: LabelCheckboxProps) {
  return (
    <div
      className={cn("flex items-center gap-3 select-none", containerClassName)}
    >
      <Checkbox
        id={id}
        className={cn(
          "rounded-sm-6 border-sidebar-border dark:border-muted bg-background shadow-xs",
          className,
        )}
        {...checkboxProps}
      />

      <label
        htmlFor={id}
        className={cn(
          "cursor-pointer text-sm font-medium text-foreground dark:text-1",
          labelClassName,
        )}
      >
        {label}
      </label>
    </div>
  );
}

type CheckboxSelectOption<ValueType extends string = string> = {
  value: ValueType;
  label: string;
};

interface CheckboxSelectProps<ValueType extends string = string> {
  label?: string;
  value: ValueType | null;
  onChange: (value: ValueType | null) => void;
  options: CheckboxSelectOption<ValueType>[];
  className?: string;
}

/** Группа чекбоксов, в которой можно выбрать лишь один */
function CheckboxSelect<ValueType extends string = string>({
  label,
  value,
  onChange,
  options,
  className,
}: CheckboxSelectProps<ValueType>) {
  return (
    <div className={cn("flex items-center gap-5", className)}>
      {label && <div className="font-medium text-sm">{label}</div>}
      {options.map((option) => {
        const checked = value === option.value;

        return (
          <LabelCheckbox
            key={option.value}
            id={option.value}
            checked={checked}
            label={option.label}
            onCheckedChange={() => onChange(checked ? null : option.value)}
          />
        );
      })}
    </div>
  );
}

export { Checkbox, LabelCheckbox, CheckboxSelect, type CheckboxSelectOption };
