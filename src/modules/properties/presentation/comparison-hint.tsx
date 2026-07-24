"use client";

import { X } from "lucide-react";
import { useState, type ReactNode } from "react";

type ComparisonHintProps = {
  children: ReactNode;
  label: string;
  disabled?: boolean;
  pressed?: boolean;
  title?: string;
  onClick: () => void;
  className?: string;
  dark?: boolean;
  placement?: "card" | "modal";
};

const hintText = "Agregá esta propiedad a Collate para comparar precio, plusvalía, demanda y rentabilidad.";

export function ComparisonHint({ children, label, disabled, pressed, title, onClick, className = "", dark = false, placement = "card" }: ComparisonHintProps) {
  const [isVisible, setIsVisible] = useState(false);
  const hintId = `comparison-hint-${label.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`;

  return (
    <div
      className={`group/compare relative ${className}`}
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
      onFocus={() => setIsVisible(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsVisible(false);
      }}
    >
      <button
        type="button"
        disabled={disabled}
        aria-label={label}
        aria-pressed={pressed}
        aria-describedby={hintId}
        title={title}
        onClick={(event) => {
          event.stopPropagation();
          onClick();
        }}
        className="grid size-full place-items-center rounded-full transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-moss)] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {children}
      </button>
      {isVisible ? (
        <div
          id={hintId}
          role="tooltip"
          className={`pointer-events-none absolute z-30 rounded-xl border p-3 text-left text-xs leading-5 shadow-lg opacity-0 transition-opacity group-hover/compare:pointer-events-auto group-hover/compare:opacity-100 group-focus-within/compare:pointer-events-auto group-focus-within/compare:opacity-100 ${placement === "modal" ? "left-[calc(100%+0.5rem)] top-12 w-64" : "right-0 top-12 w-56"} ${dark ? "border-white/20 bg-[var(--color-brand-charcoal)] text-white" : "border-[var(--color-border-subtle)] bg-white text-[var(--color-ink-secondary)]"}`}
        >
          <span className="block pr-5">{hintText}</span>
          <button
            type="button"
            tabIndex={-1}
            aria-label="Cerrar ayuda de comparación"
            onClick={(event) => {
              event.stopPropagation();
              setIsVisible(false);
            }}
            className={`pointer-events-auto absolute right-2 top-2 grid size-6 place-items-center rounded-full transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-moss)] ${dark ? "text-white/75 hover:bg-white/15 hover:text-white" : "text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-brand-forest)]"}`}
          >
          </button>
        </div>
      ) : null}
    </div>
  );
}
