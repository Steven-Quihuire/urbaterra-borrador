import type { ButtonHTMLAttributes, PropsWithChildren } from "react";

import { cn } from "@/shared/lib/cn";

type ButtonVariant = "primary" | "secondary" | "ghost";

type ButtonProps = PropsWithChildren<ButtonHTMLAttributes<HTMLButtonElement>> & {
  variant?: ButtonVariant;
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--color-brand-forest)] text-white shadow-[var(--shadow-outline)] hover:bg-[var(--color-brand-moss)]",
  secondary:
    "bg-[var(--color-brand-sand)] text-[var(--color-brand-charcoal)] hover:bg-[var(--color-brand-accent)]",
  ghost:
    "bg-transparent text-[var(--color-brand-forest)] hover:bg-[color-mix(in_srgb,var(--color-brand-moss)_12%,white)]",
};

export function Button({ className, children, variant = "primary", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-[var(--radius-lg)] px-10 py-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-accent)] focus-visible:ring-offset-2",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
