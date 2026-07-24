"use client";

import { useMemo, useState } from "react";

import type { AppServices } from "@/app/bootstrap/createAppServices";
import { createListProperties } from "@/modules/properties/application/list-properties";
import { defaultPropertyCatalogFilters, type PropertyCatalogFilters, type PropertyItem } from "@/modules/properties/domain/property";
import { RouteShell } from "@/modules/navigation";
import { Chip } from "@/shared/ui/chip";
import { Container } from "@/shared/ui/container";
import { Search } from "lucide-react";

import { PropertyCard } from "./property-card";
import { PropertyFilters } from "./property-filters";
import { PropertyModal } from "./property-modal";

type PropertiesCatalogPageProps = {
  shell: AppServices["shell"];
  properties: PropertyItem[];
};

function sortCities(properties: PropertyItem[]) {
  return Array.from(new Set(properties.map((property) => property.city))).sort((a, b) => a.localeCompare(b));
}

export function PropertiesCatalogPage({ shell, properties }: PropertiesCatalogPageProps) {
  const [filters, setFilters] = useState<PropertyCatalogFilters>(defaultPropertyCatalogFilters);
  const [selectedProperty, setSelectedProperty] = useState<PropertyItem | null>(null);

  const listProperties = useMemo(
    () =>
      createListProperties({
        list: () => properties,
      }),
    [properties],
  );

  const availableCities = useMemo(() => sortCities(properties), [properties]);

  const filteredProperties = useMemo(() => listProperties(filters), [filters, listProperties]);
  const heroImage = properties[0]?.imageUrl ?? "/img/mountains.jpg";

  return (
    <RouteShell shell={shell} activeHref="/properties">
      <section className="relative isolate overflow-hidden border-b border-[var(--color-border-subtle)] py-16 lg:py-24">
        <img src={heroImage} alt="" aria-hidden="true" className="absolute inset-0 -z-20 size-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(15,42,32,0.92)_0%,rgba(15,42,32,0.72)_48%,rgba(15,42,32,0.38)_100%)]" />
        <Container>
          <div className="max-w-3xl text-white">
            <Chip>Propiedades en Ecuador</Chip>
            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-white/75">Encontrá tu próximo lugar</p>
            <h1 className="mt-4 max-w-2xl text-5xl font-extrabold leading-[0.98] tracking-[-0.05em] lg:text-7xl">
              Espacios para vivir lo que imaginás.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-white/80">
              Explorá casas, departamentos y proyectos seleccionados en las mejores zonas de Ecuador.
            </p>
            <label className="mt-8 flex max-w-2xl items-center gap-3 rounded-[var(--radius-md)] bg-white p-2 shadow-[var(--shadow-soft)] focus-within:ring-2 focus-within:ring-white">
              <Search aria-hidden="true" size={21} className="ml-2 text-[var(--color-brand-moss)]" />
              <span className="sr-only">Buscar por zona o proyecto</span>
              <input
                value={filters.search}
                onChange={(event) => setFilters({ ...filters, search: event.target.value })}
                placeholder="¿Dónde querés vivir?"
                className="min-h-11 min-w-0 flex-1 bg-transparent px-1 text-sm text-[var(--color-ink-primary)] outline-none placeholder:text-[var(--color-ink-secondary)]"
              />
            </label>
          </div>
        </Container>
      </section>

      <section className="py-12 lg:py-16">
        <Container className="grid gap-8 lg:grid-cols-[300px_minmax(0,1fr)]">
          <PropertyFilters filters={filters} availableCities={availableCities} onChange={setFilters} />

          <div className="-mt-5">

            {filteredProperties.length === 0 ? (
              <div className="mt-6 rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border-subtle)] bg-white p-10 text-center shadow-[var(--shadow-outline)]">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-brand-moss)]">Sin coincidencias</p>
                <h3 className="mt-4 text-3xl font-bold text-[var(--color-brand-forest)]">No encontramos propiedades con esos filtros.</h3>
                <p className="mt-4 text-sm leading-7 text-[var(--color-ink-secondary)]">
                  Ajustá ciudad, tipo, estado o búsqueda para volver al catálogo. El layout se mantiene
                  para seguir navegando sin salir de la experiencia.
                </p>
              </div>
            ) : (
              <div className="mt-6 grid gap-5 md:grid-cols-2 2xl:grid-cols-4">
                {filteredProperties.map((property) => (
                  <PropertyCard key={property.id} property={property} onOpen={setSelectedProperty} />
                ))}
              </div>
            )}
          </div>
        </Container>
      </section>

      {selectedProperty ? (
        <PropertyModal property={selectedProperty} onClose={() => setSelectedProperty(null)} />
      ) : null}
    </RouteShell>
  );
}
