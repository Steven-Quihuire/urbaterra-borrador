"use client";

import { useState } from "react";

import {
  defaultPropertyCatalogFilters,
  type PropertyCatalogFilters,
  type PropertyStatus,
  type PropertyType,
} from "@/modules/properties/domain/property";
import { Input } from "@/shared/ui/input";
import { Check, ChevronDown, CircleDollarSign, Home, MapPin, Search, SlidersHorizontal, Sparkles } from "lucide-react";

type PropertyFiltersProps = {
  filters: PropertyCatalogFilters;
  availableCities: string[];
  onChange: (filters: PropertyCatalogFilters) => void;
};

type Option<T extends string> = {
  label: string;
  value: T | "all";
};

const statusOptions: Option<PropertyStatus>[] = [
  { label: "Todos los estados", value: "all" },
  { label: "Venta", value: "venta" },
  { label: "Alquiler", value: "renta" },
  { label: "Proyecto", value: "proyecto" },
];

const typeOptions: Option<PropertyType>[] = [
  { label: "Todos los tipos", value: "all" },
  { label: "Departamento", value: "departamento" },
  { label: "Casa", value: "casa" },
  { label: "Suite", value: "suite" },
  { label: "Terreno", value: "terreno" },
  { label: "Oficina", value: "oficina" },
];

function FilterOptions<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T | "all";
  options: Option<T>[];
  onChange: (value: T | "all") => void;
}) {
  return (
    <fieldset className="space-y-2">
      <legend className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-ink-secondary)]">{label}</legend>
      <div role="radiogroup" aria-label={label} className="grid gap-2 sm:grid-cols-2">
        {options.map((option) => {
          const isSelected = option.value === value;

          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              className={`flex min-h-10 items-center justify-between rounded-[var(--radius-sm)] border px-3 py-2 text-left text-sm font-medium outline-none transition focus-visible:ring-2 focus-visible:ring-[var(--color-brand-moss)] focus-visible:ring-offset-1 ${
                isSelected
                  ? "border-[var(--color-brand-forest)] bg-[var(--color-brand-forest)] text-white shadow-sm"
                  : "border-[var(--color-border-subtle)] bg-white text-[var(--color-ink-primary)] hover:border-[var(--color-brand-moss)] hover:bg-[var(--color-surface-muted)]"
              }`}
              onClick={() => onChange(option.value)}
            >
              <span>{option.label}</span>
              {isSelected ? <Check aria-hidden="true" size={16} strokeWidth={2.4} /> : null}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function AccordionRow({
  id,
  label,
  value,
  icon: Icon,
  isOpen,
  onToggle,
  children,
}: {
  id: string;
  label: string;
  value?: string;
  icon: typeof Search;
  isOpen: boolean;
  onToggle: (id: string) => void;
  children: React.ReactNode;
}) {
  const contentId = `property-filter-${id}`;

  return (
    <div className="border-t border-[var(--color-border-subtle)] first:border-t-0">
      <button
        type="button"
        className="flex min-h-12 w-full items-center gap-3 text-left text-[var(--color-brand-forest)] outline-none transition hover:bg-[var(--color-surface-muted)] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--color-brand-moss)]"
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={() => onToggle(id)}
      >
        <Icon aria-hidden="true" size={18} strokeWidth={1.8} className="text-[var(--color-brand-moss)]" />
        <span className="min-w-0 flex-1 text-sm font-semibold">{label}</span>
        {value ? <span className="max-w-[42%] truncate text-xs text-[var(--color-ink-secondary)]">{value}</span> : null}
        <ChevronDown aria-hidden="true" size={18} className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>
      {isOpen ? <div id={contentId} className="pb-4">{children}</div> : null}
    </div>
  );
}

export function PropertyFilters({ filters, availableCities, onChange }: PropertyFiltersProps) {
  const [openSections, setOpenSections] = useState<string[]>(["search"]);
  const [visualPreferences, setVisualPreferences] = useState({ highlighted: false, projectsOnly: false });

  function toggleSection(section: string) {
    setOpenSections((current) =>
      current.includes(section) ? current.filter((item) => item !== section) : [...current, section],
    );
  }

  const selectedStatus = statusOptions.find((option) => option.value === filters.status)?.label ?? "Todos los estados";
  const selectedType = typeOptions.find((option) => option.value === filters.type)?.label ?? "Todos los tipos";
  const selectedCity = filters.city === "all" ? "Todas las ciudades" : filters.city;
  const activeFilterCount = [
    filters.search,
    filters.city !== defaultPropertyCatalogFilters.city,
    filters.type !== defaultPropertyCatalogFilters.type,
    filters.status !== defaultPropertyCatalogFilters.status,
  ].filter(Boolean).length;
  const hasActiveFilters = activeFilterCount > 0;

  return (
    <aside className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-white shadow-[var(--shadow-outline)] lg:sticky lg:top-28 lg:self-start">
      <div className="flex items-center gap-3 border-b border-[var(--color-border-subtle)] px-5 py-4">
        <SlidersHorizontal aria-hidden="true" size={19} className="text-[var(--color-brand-moss)]" />
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-brand-moss)]">Explorar</p>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-bold text-[var(--color-brand-forest)]">Filtrar propiedades</h2>
            {hasActiveFilters ? (
              <span className="rounded-full bg-[var(--color-surface-muted)] px-2 py-0.5 text-[11px] font-semibold text-[var(--color-brand-forest)]">
                {activeFilterCount} {activeFilterCount === 1 ? "activo" : "activos"}
              </span>
            ) : null}
          </div>
        </div>
        {hasActiveFilters ? (
          <button
            type="button"
            className="shrink-0 rounded-md px-2 py-1 text-xs font-semibold text-[var(--color-brand-forest)] underline-offset-4 outline-none transition hover:bg-[var(--color-surface-muted)] hover:underline focus-visible:ring-2 focus-visible:ring-[var(--color-brand-moss)]"
            onClick={() => onChange({ ...defaultPropertyCatalogFilters })}
          >
            Limpiar filtros
          </button>
        ) : null}
      </div>

      <div className="px-5">
        <AccordionRow id="search" label="Zona o proyecto" value={filters.search || "Sin especificar"} icon={Search} isOpen={openSections.includes("search")} onToggle={toggleSection}>
          <label className="block space-y-2">
            <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-ink-secondary)]">Buscá por ciudad, zona o proyecto</span>
            <Input
              value={filters.search}
              onChange={(event) => onChange({ ...filters, search: event.target.value })}
              placeholder="Ej. Quito, Samborondón o Puertas del Sol"
              aria-label="Buscar por ciudad, zona o proyecto"
            />
            <span className="text-xs text-[var(--color-ink-secondary)]">Usá una palabra clave para encontrar opciones más rápido.</span>
          </label>
        </AccordionRow>

        <AccordionRow id="status" label="Estado" value={selectedStatus} icon={CircleDollarSign} isOpen={openSections.includes("status")} onToggle={toggleSection}>
          <FilterOptions label="Estado" value={filters.status} options={statusOptions} onChange={(status) => onChange({ ...filters, status })} />
        </AccordionRow>

        <AccordionRow id="type" label="Tipo de propiedad" value={selectedType} icon={Home} isOpen={openSections.includes("type")} onToggle={toggleSection}>
          <FilterOptions label="Tipo de propiedad" value={filters.type} options={typeOptions} onChange={(type) => onChange({ ...filters, type })} />
        </AccordionRow>

        <AccordionRow id="city" label="Ciudad" value={selectedCity} icon={MapPin} isOpen={openSections.includes("city")} onToggle={toggleSection}>
          <FilterOptions
            label="Ciudad"
            value={filters.city}
            options={[{ label: "Todas las ciudades", value: "all" }, ...availableCities.map((city) => ({ label: city, value: city }))]}
            onChange={(city) => onChange({ ...filters, city })}
          />
        </AccordionRow>

        <AccordionRow id="preferences" label="Preferencias visuales" value="Demo" icon={Sparkles} isOpen={openSections.includes("preferences")} onToggle={toggleSection}>
          <div className="space-y-2" aria-describedby="visual-preferences-note">
            {[{ key: "highlighted", label: "Oportunidades destacadas" }, { key: "projectsOnly", label: "Solo proyectos" }].map((option) => {
              const checked = visualPreferences[option.key as keyof typeof visualPreferences];
              return <button key={option.key} type="button" role="switch" aria-checked={checked} onClick={() => setVisualPreferences((current) => ({ ...current, [option.key]: !checked }))} className="flex min-h-10 w-full items-center justify-between rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] px-3 text-left text-sm font-medium text-[var(--color-ink-primary)] outline-none transition hover:border-[var(--color-brand-moss)] focus-visible:ring-2 focus-visible:ring-[var(--color-brand-moss)]"><span>{option.label}</span><span aria-hidden="true" className={`relative h-5 w-9 rounded-full transition ${checked ? "bg-[var(--color-brand-moss)]" : "bg-[var(--color-border-subtle)]"}`}><span className={`absolute top-0.5 size-4 rounded-full bg-white shadow-sm transition ${checked ? "left-[18px]" : "left-0.5"}`} /></span></button>;
            })}
            <p id="visual-preferences-note" className="pt-1 text-xs leading-5 text-[var(--color-ink-secondary)]">Vista de referencia: estas preferencias son demo y no cambian los resultados todavía.</p>
          </div>
        </AccordionRow>

        <AccordionRow id="ranges" label="Precio y superficie" value="Próximamente" icon={CircleDollarSign} isOpen={openSections.includes("ranges")} onToggle={toggleSection}>
          <div className="grid gap-2 sm:grid-cols-2">
            <div className="rounded-[var(--radius-sm)] border border-dashed border-[var(--color-border-subtle)] p-3"><p className="text-xs font-semibold text-[var(--color-brand-forest)]">Precio</p><p className="mt-1 text-xs text-[var(--color-ink-secondary)]">Rango próximamente</p></div>
            <div className="rounded-[var(--radius-sm)] border border-dashed border-[var(--color-border-subtle)] p-3"><p className="text-xs font-semibold text-[var(--color-brand-forest)]">Superficie</p><p className="mt-1 text-xs text-[var(--color-ink-secondary)]">Rango próximamente</p></div>
          </div>
        </AccordionRow>
      </div>
    </aside>
  );
}
