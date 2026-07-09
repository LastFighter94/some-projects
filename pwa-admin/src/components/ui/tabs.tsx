"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Tabs as TabsPrimitive } from "radix-ui";

import { cn } from "@/lib/utils";

function Tabs({
  className,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>) {
  return (
    <TabsPrimitive.Root
      data-slot="tabs"
      data-orientation={orientation}
      className={cn(
        "group/tabs flex gap-2 data-horizontal:flex-col",
        className,
      )}
      {...props}
    />
  );
}

const tabsListVariants = cva(
  "group/tabs-list inline-flex w-fit items-center justify-center p-1 text-muted-foreground group-data-horizontal/tabs:h-10 group-data-vertical/tabs:h-fit group-data-vertical/tabs:flex-col",
  {
    variants: {
      variant: {
        default: "bg-muted",
        line: "gap-1 bg-transparent",
        pills:
          "h-9 rounded-[10px] p-[3px] bg-muted group-data-horizontal/tabs:h-9",
        "type-selector":
          "h-[75px] w-[600px] rounded-[10px] p-[3px] bg-muted group-data-horizontal/tabs:h-[75px]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function TabsList({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> &
  VariantProps<typeof tabsListVariants>) {
  return (
    <TabsPrimitive.List
      data-slot="tabs-list"
      data-variant={variant}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    />
  );
}

function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>) {
  return (
    <TabsPrimitive.Trigger
      data-slot="tabs-trigger"
      className={cn(
        "group/tabs-trigger relative inline-flex h-[calc(100%-1px)] flex-1 cursor-pointer items-center justify-center gap-2 border border-transparent px-4 py-1.5 text-xs font-semibold tracking-wider whitespace-nowrap text-foreground/60 uppercase transition-colors duration-100 group-data-vertical/tabs:w-full group-data-vertical/tabs:justify-start group-data-vertical/tabs:px-4 group-data-vertical/tabs:py-2 hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5 dark:text-muted-foreground dark:hover:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
        "group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-active:bg-transparent dark:group-data-[variant=line]/tabs-list:data-active:border-transparent dark:group-data-[variant=line]/tabs-list:data-active:bg-transparent",
        "group-data-[variant=pills]/tabs-list:h-[29px] group-data-[variant=pills]/tabs-list:rounded-md group-data-[variant=pills]/tabs-list:text-sm group-data-[variant=pills]/tabs-list:font-medium group-data-[variant=pills]/tabs-list:normal-case group-data-[variant=pills]/tabs-list:tracking-normal group-data-[variant=pills]/tabs-list:text-foreground dark:group-data-[variant=pills]/tabs-list:text-foreground group-data-[variant=pills]/tabs-list:data-active:bg-primary group-data-[variant=pills]/tabs-list:data-active:text-primary-foreground group-data-[variant=pills]/tabs-list:data-active:shadow-sm dark:group-data-[variant=pills]/tabs-list:data-active:bg-primary dark:group-data-[variant=pills]/tabs-list:data-active:border-transparent dark:group-data-[variant=pills]/tabs-list:data-active:text-primary-foreground",
        "group-data-[variant=type-selector]/tabs-list:h-[69px] group-data-[variant=type-selector]/tabs-list:rounded-[8px] group-data-[variant=type-selector]/tabs-list:normal-case group-data-[variant=type-selector]/tabs-list:tracking-normal group-data-[variant=type-selector]/tabs-list:px-2 group-data-[variant=type-selector]/tabs-list:py-1 group-data-[variant=type-selector]/tabs-list:text-foreground dark:group-data-[variant=type-selector]/tabs-list:text-foreground group-data-[variant=type-selector]/tabs-list:data-active:bg-primary group-data-[variant=type-selector]/tabs-list:data-active:border-transparent group-data-[variant=type-selector]/tabs-list:data-active:text-primary-foreground dark:group-data-[variant=type-selector]/tabs-list:data-active:bg-primary dark:group-data-[variant=type-selector]/tabs-list:data-active:border-transparent dark:group-data-[variant=type-selector]/tabs-list:data-active:text-primary-foreground",
        "data-active:bg-background data-active:text-foreground dark:data-active:border-input dark:data-active:bg-input/30 dark:data-active:text-foreground",
        "after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-horizontal/tabs:after:inset-x-0 group-data-horizontal/tabs:after:bottom-[-5px] group-data-horizontal/tabs:after:h-0.5 group-data-vertical/tabs:after:inset-y-0 group-data-vertical/tabs:after:-right-1 group-data-vertical/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-active:after:opacity-100",
        className,
      )}
      {...props}
    />
  );
}

function TabsContent({
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>) {
  return (
    <TabsPrimitive.Content
      data-slot="tabs-content"
      className={cn("flex-1 text-sm outline-none", className)}
      {...props}
    />
  );
}

export { Tabs, TabsList, TabsTrigger, TabsContent, tabsListVariants };
