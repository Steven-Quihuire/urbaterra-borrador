"use client";

import { useEffect, useMemo, useRef, useState } from "react";

import { calculateIllustrativeQuote } from "@/modules/properties/application/quote-calculator";
import type { PropertyItem } from "@/modules/properties/domain/property";
import { Button } from "@/shared/ui/button";

type PropertyModalProps = {
  property: PropertyItem;
  onClose: () => void;
};

type TabId = "details" | "quote";

const termOptions = [120, 180, 240] as const;

function formatCurrency(value: number) {
  return new Intl.NumberFormat("es-EC", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function getFocusableElements(container: HTMLElement) {
  return Array.from(
    container.querySelectorAll<HTMLElement>(
      'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  ).filter((element) => !element.hasAttribute("aria-hidden"));
}

export function PropertyModal({ property, onClose }: PropertyModalProps) {
  const [activeTab, setActiveTab] = useState<TabId>("details");
  const [downPaymentUsd, setDownPaymentUsd] = useState(Math.round(property.priceUsd * 0.2));
  const [termMonths, setTermMonths] = useState<(typeof termOptions)[number]>(180);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const quote = useMemo(
    () =>
      calculateIllustrativeQuote({
        propertyId: property.id,
        propertyPriceUsd: property.priceUsd,
        downPaymentUsd,
        termMonths,
      }),
    [downPaymentUsd, property.id, property.priceUsd, termMonths],
  );

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousActiveElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    document.body.style.overflow = "hidden";
    const focusHandle = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    return () => {
      window.clearTimeout(focusHandle);
      document.body.style.overflow = previousOverflow;
      previousActiveElement?.focus();
    };
  }, []);

  useEffect(() => {
    const dialogElement = dialogRef.current;

    if (!dialogElement) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const focusableElements = getFocusableElements(dialogElement);

      if (focusableElements.length === 0) {
        return;
      }

      const first = focusableElements[0];
      const last = focusableElements[focusableElements.length - 1];
      const activeElement = document.activeElement;

      if (event.shiftKey && activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    dialogElement.addEventListener("keydown", handleKeyDown);
    return () => dialogElement.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <>
      <div
        data-testid="property-modal-backdrop"
        className="fixed inset-0 z-40 bg-[rgba(107,114,128,0.68)] pointer-events-none"
        aria-hidden="true"
      />

      <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8">
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="property-modal-title"
          className="pointer-events-auto max-h-full w-full max-w-5xl overflow-auto rounded-[var(--radius-lg)] bg-[var(--color-surface-raised)] shadow-[var(--shadow-soft)]"
        >
          <div className="border-b border-[var(--color-border-subtle)] bg-[linear-gradient(135deg,#313a1f_0%,#495636_40%,#c8b273_100%)] p-6 text-white lg:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/72">
                  {property.city} · {property.sector}
                </p>
                <h2 id="property-modal-title" className="mt-3 text-3xl font-extrabold tracking-[-0.04em]">
                  {property.title}
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-white/82">{property.summary}</p>
              </div>

              <button
                ref={closeButtonRef}
                autoFocus
                type="button"
                onClick={onClose}
                className="rounded-full border border-white/24 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/18"
              >
                Cerrar
              </button>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {property.badges.map((badge) => (
                <span key={badge} className="rounded-full border border-white/18 bg-white/12 px-3 py-1 text-xs font-semibold">
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <div className="p-6 lg:p-8">
            <div className="flex flex-wrap gap-3 border-b border-[var(--color-border-subtle)] pb-5">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "details"}
                aria-controls="property-tabpanel-details"
                className={activeTab === "details" ? "rounded-full bg-[var(--color-brand-forest)] px-4 py-2 text-sm font-semibold text-white" : "rounded-full bg-[var(--color-surface-muted)] px-4 py-2 text-sm font-semibold text-[var(--color-brand-forest)]"}
                onClick={() => setActiveTab("details")}
              >
                Detalles
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "quote"}
                aria-controls="property-tabpanel-quote"
                className={activeTab === "quote" ? "rounded-full bg-[var(--color-brand-forest)] px-4 py-2 text-sm font-semibold text-white" : "rounded-full bg-[var(--color-surface-muted)] px-4 py-2 text-sm font-semibold text-[var(--color-brand-forest)]"}
                onClick={() => setActiveTab("quote")}
              >
                Cotizador
              </button>
            </div>

            {activeTab === "details" ? (
              <section id="property-tabpanel-details" role="tabpanel" aria-label="Detalles" className="grid gap-6 pt-6 lg:grid-cols-[minmax(0,1.2fr)_320px]">
                <div>
                  <p className="text-4xl font-extrabold tracking-[-0.04em] text-[var(--color-brand-charcoal)]">
                    {formatCurrency(property.priceUsd)}
                  </p>
                  <p className="mt-4 text-sm leading-8 text-[var(--color-ink-secondary)]">
                    Inventario ilustrativo en Ecuador para simular navegación tipo marketplace. La propiedad
                    seleccionada mantiene contexto local y no representa una oferta publicada en vivo.
                  </p>

                  <dl className="mt-8 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-[var(--radius-md)] bg-[var(--color-surface-muted)] p-4">
                      <dt className="text-sm text-[var(--color-ink-secondary)]">Dormitorios</dt>
                      <dd className="mt-2 text-xl font-bold text-[var(--color-brand-forest)]">{property.bedrooms ?? "No aplica"}</dd>
                    </div>
                    <div className="rounded-[var(--radius-md)] bg-[var(--color-surface-muted)] p-4">
                      <dt className="text-sm text-[var(--color-ink-secondary)]">Baños</dt>
                      <dd className="mt-2 text-xl font-bold text-[var(--color-brand-forest)]">{property.bathrooms ?? "No aplica"}</dd>
                    </div>
                    <div className="rounded-[var(--radius-md)] bg-[var(--color-surface-muted)] p-4">
                      <dt className="text-sm text-[var(--color-ink-secondary)]">Área</dt>
                      <dd className="mt-2 text-xl font-bold text-[var(--color-brand-forest)]">{property.areaM2} m²</dd>
                    </div>
                    <div className="rounded-[var(--radius-md)] bg-[var(--color-surface-muted)] p-4">
                      <dt className="text-sm text-[var(--color-ink-secondary)]">Estado</dt>
                      <dd className="mt-2 text-xl font-bold capitalize text-[var(--color-brand-forest)]">{property.status}</dd>
                    </div>
                  </dl>
                </div>

                <aside className="rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-base)] p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-brand-moss)]">
                    Ruta sugerida
                  </p>
                  <ol className="mt-5 space-y-4 text-sm leading-7 text-[var(--color-ink-secondary)]">
                    <li>1. Revisá ubicación, ticket y encaje del activo.</li>
                    <li>2. Abrí el cotizador para una referencia mensual ilustrativa.</li>
                    <li>3. Si te interesa, usá la precalificación como siguiente paso comercial.</li>
                  </ol>
                </aside>
              </section>
            ) : (
              <section id="property-tabpanel-quote" role="tabpanel" aria-label="Cotizador" className="grid gap-6 pt-6 lg:grid-cols-[minmax(0,1fr)_320px]">
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-[var(--color-brand-forest)]">
                      Entrada estimada (USD)
                      <input
                        aria-label="Entrada estimada"
                        type="number"
                        min={0}
                        max={property.priceUsd}
                        value={downPaymentUsd}
                        onChange={(event) => setDownPaymentUsd(Number(event.target.value) || 0)}
                        className="mt-2 min-h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-white px-4 py-2 text-sm text-[var(--color-ink-primary)] shadow-[var(--shadow-outline)] outline-none"
                      />
                    </label>
                  </div>

                  <div>
                    <p className="text-sm font-medium text-[var(--color-brand-forest)]">Plazo referencial</p>
                    <div className="mt-3 flex flex-wrap gap-3">
                      {termOptions.map((term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => setTermMonths(term)}
                          className={termMonths === term ? "rounded-full bg-[var(--color-brand-forest)] px-4 py-2 text-sm font-semibold text-white" : "rounded-full bg-[var(--color-surface-muted)] px-4 py-2 text-sm font-semibold text-[var(--color-brand-forest)]"}
                        >
                          {term} meses
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="rounded-[var(--radius-md)] bg-[var(--color-surface-muted)] p-4">
                      <p className="text-sm text-[var(--color-ink-secondary)]">Entrada</p>
                      <p className="mt-2 text-xl font-bold text-[var(--color-brand-charcoal)]">{formatCurrency(quote.entryAmountUsd)}</p>
                    </div>
                    <div className="rounded-[var(--radius-md)] bg-[var(--color-surface-muted)] p-4">
                      <p className="text-sm text-[var(--color-ink-secondary)]">Monto financiado</p>
                      <p className="mt-2 text-xl font-bold text-[var(--color-brand-charcoal)]">{formatCurrency(quote.financedUsd)}</p>
                    </div>
                    <div className="rounded-[var(--radius-md)] bg-[var(--color-surface-muted)] p-4">
                      <p className="text-sm text-[var(--color-ink-secondary)]">Pago mensual estimado</p>
                      <p className="mt-2 text-xl font-bold text-[var(--color-brand-charcoal)]">{formatCurrency(quote.estimatedMonthlyUsd)}</p>
                    </div>
                  </div>
                </div>

                <aside className="rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-base)] p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-brand-moss)]">
                    Cotizador ilustrativo
                  </p>
                  <p className="mt-4 text-sm leading-7 text-[var(--color-ink-secondary)]">{quote.disclaimer}</p>
                  <Button className="mt-6 w-full" type="button">
                    {quote.prequalificationCtaLabel}
                  </Button>
                </aside>
              </section>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
