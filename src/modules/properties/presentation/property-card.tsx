import type { PropertyItem } from "@/modules/properties/domain/property";
import { Button } from "@/shared/ui/button";
import { Chip } from "@/shared/ui/chip";

type PropertyCardProps = {
  property: PropertyItem;
  onOpen: (property: PropertyItem) => void;
};

function formatCurrency(value: number) {
  return new Intl.NumberFormat("es-EC", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function PropertyCard({ property, onOpen }: PropertyCardProps) {
  return (
    <article className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-white shadow-[var(--shadow-outline)]">
      <div className="bg-[linear-gradient(135deg,#313a1f_0%,#7a8760_45%,#d8d2c5_100%)] p-6 text-white">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/72">{property.image}</p>
        <div className="mt-8 flex flex-wrap gap-2">
          {property.badges.map((badge) => (
            <span key={badge} className="rounded-full border border-white/18 bg-white/12 px-3 py-1 text-xs font-semibold">
              {badge}
            </span>
          ))}
        </div>
      </div>

      <div className="p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Chip>{property.status}</Chip>
          <Chip className="bg-[var(--color-brand-sand)] text-[var(--color-brand-charcoal)]">{property.type}</Chip>
        </div>

        <h2 className="mt-4 text-2xl font-bold text-[var(--color-brand-forest)]">{property.title}</h2>
        <p className="mt-2 text-sm text-[var(--color-ink-secondary)]">
          {property.city} · {property.sector}
        </p>
        <p className="mt-5 text-3xl font-extrabold tracking-[-0.04em] text-[var(--color-brand-charcoal)]">
          {formatCurrency(property.priceUsd)}
        </p>
        <p className="mt-4 text-sm leading-7 text-[var(--color-ink-secondary)]">{property.summary}</p>

        <dl className="mt-6 grid grid-cols-3 gap-3 text-sm">
          <div className="rounded-[var(--radius-md)] bg-[var(--color-surface-muted)] p-3">
            <dt className="text-[var(--color-ink-secondary)]">Dorm.</dt>
            <dd className="mt-1 font-semibold text-[var(--color-ink-primary)]">{property.bedrooms ?? "—"}</dd>
          </div>
          <div className="rounded-[var(--radius-md)] bg-[var(--color-surface-muted)] p-3">
            <dt className="text-[var(--color-ink-secondary)]">Baños</dt>
            <dd className="mt-1 font-semibold text-[var(--color-ink-primary)]">{property.bathrooms ?? "—"}</dd>
          </div>
          <div className="rounded-[var(--radius-md)] bg-[var(--color-surface-muted)] p-3">
            <dt className="text-[var(--color-ink-secondary)]">Área</dt>
            <dd className="mt-1 font-semibold text-[var(--color-ink-primary)]">{property.areaM2} m²</dd>
          </div>
        </dl>

        <Button className="mt-6 w-full" type="button" onClick={() => onOpen(property)}>
          Ver detalles y cotizar
        </Button>
      </div>
    </article>
  );
}
