import type { HTMLAttributes, PropsWithChildren } from "react";

import { cn } from "@/shared/lib/cn";

type ChipProps = PropsWithChildren<HTMLAttributes<HTMLSpanElement>>;

export function Chip({ className, children, ...props }: ChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-[var(--color-surface-muted)] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-brand-forest)]",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
