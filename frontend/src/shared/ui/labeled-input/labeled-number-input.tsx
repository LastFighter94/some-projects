import * as React from "react";
import { LabeledInput } from "./labeled-input";

type Props = Omit<React.ComponentProps<typeof LabeledInput>, "value" | "onChange"> & {
  value?: number;
  onValueChange: (next: number | undefined) => void;
};

function toNumberOrUndef(raw: string): number | undefined {
  const t = raw.trim();
  if (!t) return undefined;
  const n = Number(t);
  return Number.isFinite(n) ? n : undefined;
}

export function LabeledNumberInput({ value, onValueChange, ...props }: Props) {
  return (
    <LabeledInput
      {...props}
      inputMode="numeric"
      value={value ?? ""}
      onChange={(e) => onValueChange(toNumberOrUndef(e.target.value))}
    />
  );
}
