import type { HTMLAttributes, PropsWithChildren } from "react";

import { cn } from "@/shared/lib/cn";

type ModalFrameProps = PropsWithChildren<HTMLAttributes<HTMLDivElement>>;

export function ModalFrame({ className, children, ...props }: ModalFrameProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(27,27,27,0.55)] px-4"
      aria-hidden="true"
    >
      <div
        className={cn(
          "w-full max-w-3xl rounded-[var(--radius-lg)] bg-[var(--color-surface-raised)] p-6 shadow-[var(--shadow-soft)]",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </div>
  );
}
