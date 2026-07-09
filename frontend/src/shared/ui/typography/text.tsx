import * as React from "react";
import { cn } from "@/shared/lib/utils";

type TextVariant = "primary" | "secondary" | "muted" | "danger";
type TextSize = "xs" | "sm" | "md" | "lg" | "xl" | "xl2";
type TextWeight = "regular" | "medium" | "semibold";

const variantClass: Record<TextVariant, string> = {
  primary: "text-foreground",
  secondary: "text-muted-foreground",
  muted: "text-muted-foreground/80",
  danger: "text-destructive",
};

const sizeClass: Record<TextSize, string> = {
  xs: "text-xs",
  sm: "text-sm",
  md: "text-sm",
  lg: "text-base",
  xl: "text-xl",
  xl2: "text-2xl",
};

const weightClass: Record<TextWeight, string> = {
  regular: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
};

type TextProps<T extends React.ElementType> = {
  as?: T;
  variant?: TextVariant;
  size?: TextSize;
  weight?: TextWeight;
  className?: string;
  children: React.ReactNode;
} & Omit<React.ComponentPropsWithoutRef<T>, "as" | "className" | "children">;

export function Text<T extends React.ElementType = "p">({
  as,
  variant = "primary",
  size = "md",
  weight = "regular",
  className,
  children,
  ...props
}: TextProps<T>) {
  const Comp = (as ?? "p") as React.ElementType;

  return (
    <Comp
      className={cn(variantClass[variant], sizeClass[size], weightClass[weight], className)}
      {...props}
    >
      {children}
    </Comp>
  );
}
