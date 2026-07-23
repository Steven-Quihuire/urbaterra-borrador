export const urbaterraTokens = {
  color: {
    brandForest: "var(--color-brand-forest)",
    brandMoss: "var(--color-brand-moss)",
    brandAccent: "var(--color-brand-accent)",
    brandSand: "var(--color-brand-sand)",
    brandCharcoal: "var(--color-brand-charcoal)",
    brandCloud: "var(--color-brand-cloud)",
    brandIvory: "var(--color-brand-ivory)",
    surfaceBase: "var(--color-surface-base)",
    surfaceRaised: "var(--color-surface-raised)",
    surfaceMuted: "var(--color-surface-muted)",
    inkPrimary: "var(--color-ink-primary)",
    inkSecondary: "var(--color-ink-secondary)",
    borderSubtle: "var(--color-border-subtle)",
    success: "var(--color-success)",
    warning: "var(--color-warning)",
    error: "var(--color-error)",
    info: "var(--color-info)",
  },
  font: {
    sans: "var(--font-family-sans)",
  },
  radius: {
    sm: "var(--radius-sm)",
    md: "var(--radius-md)",
    lg: "var(--radius-lg)",
  },
  shadow: {
    soft: "var(--shadow-soft)",
    outline: "var(--shadow-outline)",
  },
} as const;

export type UrbaterraTokens = typeof urbaterraTokens;
