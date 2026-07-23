import type { InputHTMLAttributes } from "react";

import { cn } from "@/shared/lib/cn";

type InputProps = InputHTMLAttributes<HTMLInputElement>;

export function Input({ className, ...props }: InputProps) {
  return (
    <input
      className={cn(
        "min-h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-white px-4 py-2 text-sm text-[var(--color-ink-primary)] shadow-[var(--shadow-outline)] outline-none placeholder:text-[var(--color-ink-secondary)] focus:border-[var(--color-brand-moss)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--color-brand-moss)_18%,white)]",
        className,
      )}
      {...props}
    />
  );
}
