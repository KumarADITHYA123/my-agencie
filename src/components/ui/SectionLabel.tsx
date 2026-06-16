import * as React from "react";
import { cn } from "@/lib/utils";

export interface SectionLabelProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "orange" | "gray";
}

export function SectionLabel({
  className,
  variant = "orange",
  ...props
}: SectionLabelProps) {
  return (
    <span
      className={cn(
        "uppercase tracking-[0.18em] text-xs font-semibold",
        variant === "orange" ? "text-brand-orange" : "text-text-muted",
        className,
      )}
      {...props}
    />
  );
}
