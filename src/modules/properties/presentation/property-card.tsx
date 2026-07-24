"use client";

import type { PropertyItem } from "@/modules/properties/domain/property";
import { BedSingle, Heart, RulerDimensionLine, Scale, Toilet } from "lucide-react";
import { useComparison } from "./comparison-context";
import { ComparisonHint } from "./comparison-hint";
import { useFavorites } from "./favorites-context";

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

const typeLabels: Record<PropertyItem["type"], string> = {
  departamento: "Departamento",
  casa: "Casa",
  suite: "Suite",
  terreno: "Terreno",
  oficina: "Oficina",
};

const statusLabels: Record<PropertyItem["status"], string> = {
  venta: "Venta",
  renta: "Alquiler",
  proyecto: "Proyecto",
};

export function PropertyCard({ property, onOpen }: PropertyCardProps) {
  const { isFavorite, toggleFavorite, isHydrated } = useFavorites();
  const { isCompared, toggleCompare, maxReached } = useComparison();
  const favorite = isHydrated && isFavorite(property.id);
  const compared = isHydrated && isCompared(property.id);
  const compareDisabled = !compared && maxReached;

  return (
    <article
      className="group cursor-pointer overflow-visible rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-white shadow-[var(--shadow-outline)] transition-[box-shadow,transform] hover:-translate-y-0.5 hover:shadow-[var(--shadow-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-moss)]"
      onClick={() => onOpen(property)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(property);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Ver detalles y cotizar: ${property.title}`}
    >
      <div className="relative h-[200px] overflow-visible bg-[var(--color-surface-muted)]">
        <div className="absolute inset-0 overflow-hidden">
          {property.imageUrl ? (
            <img
              src={property.imageUrl}
              alt={`Imagen de ${property.title}`}
              className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : <div className="size-full" aria-hidden="true" />}
        </div>
        <div className="absolute right-3 top-3 z-20 flex items-start gap-2">
          <button
            type="button"
            aria-label={favorite ? `Quitar ${property.title} de favoritos` : `Agregar ${property.title} a favoritos`}
            aria-pressed={favorite}
            onClick={(event) => { event.stopPropagation(); toggleFavorite(property); }}
            className={`grid size-9 shrink-0 place-items-center rounded-full bg-white/95 shadow-sm transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-moss)] ${favorite ? "text-[var(--color-brand-moss)]" : "text-[var(--color-brand-forest)]"}`}
          >
            <Heart aria-hidden="true" size={20} strokeWidth={1.8} fill={favorite ? "currentColor" : "none"} />
          </button>
          <ComparisonHint
            label={compared ? `Quitar ${property.title} de Collate` : compareDisabled ? "Collate está lleno: máximo 3 propiedades" : `Agregar ${property.title} a Collate`}
            disabled={compareDisabled}
            pressed={compared}
            title={compareDisabled ? "Máximo de 3 propiedades en Collate" : undefined}
            onClick={() => toggleCompare(property)}
            placement="card"
            className={`relative size-9 shrink-0 rounded-full bg-white/95 text-[var(--color-brand-forest)] shadow-sm hover:bg-white ${compared ? "text-[var(--color-brand-moss)]" : ""}`}
          >
            <Scale aria-hidden="true" size={20} strokeWidth={1.8} />
          </ComparisonHint>
        </div>
      </div>
      {compareDisabled ? <p className="px-4 pt-3 text-[11px] font-semibold text-[var(--color-ink-secondary)]">Collate lleno · máximo 3</p> : null}

      <div className="p-4">
        <div className="flex items-center justify-between gap-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--color-ink-secondary)]">
          <div className="flex min-w-0 items-center gap-2">
            <span className="truncate">{typeLabels[property.type]}</span>
            <span className="shrink-0 rounded-full bg-[var(--color-brand-forest)] px-2.5 py-1 text-[10px] font-bold tracking-[0.08em] text-white">
              {statusLabels[property.status]}
            </span>
          </div>
          <span className="text-[var(--color-brand-moss)]">Urbaterra</span>
        </div>

        <p className="mt-4 text-xs font-medium text-[var(--color-ink-secondary)]">{property.status === "renta" ? "Desde" : "Precio"}</p>
        <p className="mt-0.5 text-2xl font-extrabold tracking-[-0.04em] text-[var(--color-brand-charcoal)]">
          {formatCurrency(property.priceUsd)}{property.status === "renta" ? <span className="ml-1 text-sm font-medium tracking-normal">/ mes</span> : null}
        </p>
        <h2 className="mt-3 truncate text-base font-bold text-[var(--color-brand-forest)]">{property.title}</h2>
        <p className="mt-1 text-sm text-[var(--color-ink-secondary)]">{property.sector}, {property.city}</p>

        <dl className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-[var(--color-border-subtle)] pt-3 text-xs text-[var(--color-ink-secondary)]">
          <div><dt className="sr-only">Área</dt><dd className="flex items-center gap-1.5"><RulerDimensionLine aria-hidden="true" size={15} strokeWidth={1.8} /><strong className="font-semibold text-[var(--color-ink-primary)]">{property.areaM2} m²</strong></dd></div>
          <div><dt className="sr-only">Dormitorios</dt><dd className="flex items-center gap-1.5"><BedSingle aria-hidden="true" size={15} strokeWidth={1.8} /><strong className="font-semibold text-[var(--color-ink-primary)]">{property.bedrooms ?? "—"}</strong></dd></div>
          <div><dt className="sr-only">Baños</dt><dd className="flex items-center gap-1.5"><Toilet aria-hidden="true" size={15} strokeWidth={1.8} /><strong className="font-semibold text-[var(--color-ink-primary)]">{property.bathrooms ?? "—"}</strong></dd></div>
        </dl>
      </div>
    </article>
  );
}
