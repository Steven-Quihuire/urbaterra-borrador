"use client";

import { useMemo, useState } from "react";

import type { AppServices } from "@/app/bootstrap/createAppServices";
import { createListProperties } from "@/modules/properties/application/list-properties";
import { defaultPropertyCatalogFilters, type PropertyCatalogFilters, type PropertyItem } from "@/modules/properties/domain/property";
import { RouteShell } from "@/modules/navigation";
import { Chip } from "@/shared/ui/chip";
import { Container } from "@/shared/ui/container";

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

  return (
    <RouteShell shell={shell} activeHref="/properties">
      <section className="border-b border-[var(--color-border-subtle)] bg-[linear-gradient(180deg,#f8f6f2_0%,#efe7d7_52%,#f8f6f2_100%)] py-14 lg:py-18">
        <Container>
          <Chip>Marketplace inmobiliario · Ecuador</Chip>
          <div className="mt-5 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="max-w-4xl text-5xl font-extrabold tracking-[-0.05em] text-[var(--color-brand-forest)] lg:text-6xl">
                Catálogo visual para comparar vivienda, inversión y proyectos en USD.
              </h1>
              <p className="mt-5 max-w-3xl text-base leading-8 text-[var(--color-ink-secondary)]">
                La ruta replica una lógica ecommerce: filtrás a la izquierda, comparás productos a la
                derecha y abrís un modal para revisar detalles o cotizar de forma ilustrativa.
              </p>
            </div>

            <div className="grid gap-3 rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-white p-5 shadow-[var(--shadow-outline)] sm:grid-cols-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-brand-moss)]">Inventario</p>
                <p className="mt-2 text-2xl font-extrabold text-[var(--color-brand-charcoal)]">12</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-brand-moss)]">Ciudades</p>
                <p className="mt-2 text-2xl font-extrabold text-[var(--color-brand-charcoal)]">8</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-brand-moss)]">Moneda</p>
                <p className="mt-2 text-2xl font-extrabold text-[var(--color-brand-charcoal)]">USD</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-12 lg:py-16">
        <Container className="grid gap-8 lg:grid-cols-[300px_minmax(0,1fr)]">
          <PropertyFilters filters={filters} availableCities={availableCities} onChange={setFilters} />

          <div>
            <div className="flex flex-col gap-3 rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-white p-5 shadow-[var(--shadow-outline)] sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-brand-moss)]">Resultados</p>
                <h2 className="mt-2 text-2xl font-bold text-[var(--color-brand-forest)]">
                  {filteredProperties.length} propiedades para explorar
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-7 text-[var(--color-ink-secondary)]">
                Mock data local con contexto de Quito, Cumbayá, Tumbaco, Guayaquil, Samborondón, Manta,
                Cuenca y Daule.
              </p>
            </div>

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
              <div className="mt-6 grid gap-6 xl:grid-cols-2">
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
