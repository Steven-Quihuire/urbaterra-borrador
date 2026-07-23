import type { PropertyCatalogFilters, PropertyStatus, PropertyType } from "@/modules/properties/domain/property";
import { Input } from "@/shared/ui/input";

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
  { label: "Renta", value: "renta" },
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

function FilterSelect<T extends string>({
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
    <label className="block space-y-2 text-sm font-medium text-[var(--color-brand-forest)]">
      <span>{label}</span>
      <select
        className="min-h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-white px-4 py-2 text-sm text-[var(--color-ink-primary)] shadow-[var(--shadow-outline)] outline-none focus:border-[var(--color-brand-moss)]"
        value={value}
        onChange={(event) => onChange(event.target.value as T | "all")}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function PropertyFilters({ filters, availableCities, onChange }: PropertyFiltersProps) {
  return (
    <aside className="rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-white p-6 shadow-[var(--shadow-outline)] lg:sticky lg:top-28 lg:self-start">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-brand-moss)]">
        Filtros Ecuador
      </p>
      <h1 className="mt-3 text-2xl font-bold text-[var(--color-brand-forest)]">Explorá inventario en USD</h1>
      <p className="mt-3 text-sm leading-7 text-[var(--color-ink-secondary)]">
        Navegá por ciudad, tipo y estado. Esta búsqueda es mock, pensada para simular un catálogo real.
      </p>

      <div className="mt-6 space-y-4">
        <label className="block space-y-2 text-sm font-medium text-[var(--color-brand-forest)]">
          <span>Buscar por zona o proyecto</span>
          <Input
            value={filters.search}
            onChange={(event) => onChange({ ...filters, search: event.target.value })}
            placeholder="Quito, Samborondón, Puertas del Sol..."
          />
        </label>

        <FilterSelect
          label="Ciudad"
          value={filters.city}
          options={[{ label: "Todas las ciudades", value: "all" }, ...availableCities.map((city) => ({ label: city, value: city }))]}
          onChange={(city) => onChange({ ...filters, city })}
        />

        <FilterSelect
          label="Tipo"
          value={filters.type}
          options={typeOptions}
          onChange={(type) => onChange({ ...filters, type })}
        />

        <FilterSelect
          label="Estado"
          value={filters.status}
          options={statusOptions}
          onChange={(status) => onChange({ ...filters, status })}
        />
      </div>
    </aside>
  );
}
