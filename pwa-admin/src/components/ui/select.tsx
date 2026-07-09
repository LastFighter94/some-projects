import * as React from "react";
import { Select as SelectPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";
import { ChevronDownIcon, CheckIcon, ChevronUpIcon, XIcon } from "lucide-react";

function Select({
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Root>) {
  return <SelectPrimitive.Root data-slot="select" {...props} />;
}

function SelectGroup({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Group>) {
  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      className={cn("scroll-my-1 p-0", className)}
      {...props}
    />
  );
}

function SelectValue({
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Value>) {
  return <SelectPrimitive.Value data-slot="select-value" {...props} />;
}

type ClearableProps =
  | {
      clearable?: false;
      onClear?: never;
    }
  | {
      clearable: true;
      onClear: () => void;
    };

type SelectTriggerProps = React.ComponentProps<typeof SelectPrimitive.Trigger> &
  ClearableProps & {
    size?: "sm" | "default";
    variant?: "underline" | "outlined";
    value?: string;
  };

function SelectTrigger({
  className,
  size = "default",
  variant = "underline",
  children,
  value,
  clearable = false,
  onClear = () => {},
  ...props
}: SelectTriggerProps) {
  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={size}
      data-variant={variant}
      className={cn(
        "flex w-fit items-center justify-between gap-1.5 whitespace-nowrap text-sm transition-[color,border-color] outline-none disabled:cursor-not-allowed disabled:opacity-50 data-placeholder:text-muted-foreground *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 [&_svg:not(.clearable-icon)]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
        // underline variant — only bottom border, transparent bg
        variant === "underline" &&
          "rounded-none border border-transparent border-b-input bg-transparent px-0 py-2 focus-visible:border-b-ring aria-invalid:border-b-destructive data-[size=default]:h-10 data-[size=sm]:h-9 dark:aria-invalid:border-b-destructive/50",
        // outlined variant — full border like Input
        variant === "outlined" &&
          "rounded-md border border-[#E5E5E5] bg-white px-2.5 py-1 text-sm font-medium text-[#0A0A0A] shadow-sm transition-colors hover:bg-[#F9FAFB] focus-visible:border-[#E5E5E5] focus-visible:ring-0 aria-invalid:border-destructive data-placeholder:text-[#737373] data-[size=default]:h-10 data-[size=sm]:h-9 dark:border-[#222636] dark:bg-[#1E293B] dark:text-[#737F8B] dark:shadow-none dark:hover:bg-[#253347] dark:focus-visible:border-[#222636] dark:data-placeholder:text-[#737F8B] dark:aria-invalid:border-destructive/50 dark:[&_svg]:text-[#737F8B]",
        className,
      )}
      {...props}
    >
      {children}

      {clearable && value && (
        <XIcon
          color="currentColor"
          className="ml-auto clearable-icon size-3.5 cursor-pointer text-muted-foreground hover:text-white"
          onPointerDown={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onClear();
          }}
        />
      )}

      <SelectPrimitive.Icon asChild>
        <ChevronDownIcon className="pointer-events-none size-3.5 text-muted-foreground" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
}

function SelectContent({
  className,
  children,
  position = "item-aligned",
  align = "center",
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        data-slot="select-content"
        data-align-trigger={position === "item-aligned"}
        className={cn(
          "relative z-50 max-h-(--radix-select-content-available-height) min-w-36 origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border border-[#E5E5E5] bg-white p-1 text-sm text-[#0A0A0A] shadow-md ring-0 duration-100 data-[align-trigger=true]:animate-none data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95 dark:border-[#222636] dark:bg-[#1E293B] dark:text-[#F8FAFC]",
          position === "popper" &&
            "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
          className,
        )}
        position={position}
        align={align}
        {...props}
      >
        <SelectScrollUpButton />
        <SelectPrimitive.Viewport
          data-position={position}
          className={cn(
            "data-[position=popper]:h-(--radix-select-trigger-height) data-[position=popper]:w-full data-[position=popper]:min-w-(--radix-select-trigger-width)",
            position === "popper" && "",
          )}
        >
          {children}
        </SelectPrimitive.Viewport>
        <SelectScrollDownButton />
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  );
}

function SelectLabel({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Label>) {
  return (
    <SelectPrimitive.Label
      data-slot="select-label"
      className={cn(
        "px-3 py-1.5 text-xs font-normal text-[#737373] dark:text-[#737F8B]",
        className,
      )}
      {...props}
    />
  );
}

function SelectItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      className={cn(
        "relative flex w-full cursor-pointer items-center rounded-[6px] py-2 pr-8 pl-3 text-sm font-normal outline-none select-none data-disabled:pointer-events-none data-disabled:opacity-50 data-highlighted:bg-[#F1F5F9] data-highlighted:text-[#0A0A0A] data-[state=checked]:bg-[#F1F5F9] data-[state=checked]:text-[#0A0A0A] dark:data-highlighted:bg-[#253347] dark:data-highlighted:text-[#F8FAFC] dark:data-[state=checked]:bg-[#253347] dark:data-[state=checked]:text-[#F8FAFC] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      <span className="pointer-events-none absolute right-2 flex size-4 items-center justify-center">
        <SelectPrimitive.ItemIndicator>
          <CheckIcon className="pointer-events-none" />
        </SelectPrimitive.ItemIndicator>
      </span>
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
    </SelectPrimitive.Item>
  );
}

function SelectSeparator({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Separator>) {
  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      className={cn(
        "pointer-events-none -mx-1.5 my-1.5 h-px bg-border/50",
        className,
      )}
      {...props}
    />
  );
}

function SelectScrollUpButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpButton>) {
  return (
    <SelectPrimitive.ScrollUpButton
      data-slot="select-scroll-up-button"
      className={cn(
        "z-10 flex cursor-default items-center justify-center bg-white py-1 dark:bg-[#1E293B] [&_svg:not([class*='size-'])]:size-3.5",
        className,
      )}
      {...props}
    >
      <ChevronUpIcon />
    </SelectPrimitive.ScrollUpButton>
  );
}

function SelectScrollDownButton({
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownButton>) {
  return (
    <SelectPrimitive.ScrollDownButton
      data-slot="select-scroll-down-button"
      className={cn(
        "z-10 flex cursor-default items-center justify-center bg-white py-1 dark:bg-[#1E293B] [&_svg:not([class*='size-'])]:size-3.5",
        className,
      )}
      {...props}
    >
      <ChevronDownIcon />
    </SelectPrimitive.ScrollDownButton>
  );
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
};
