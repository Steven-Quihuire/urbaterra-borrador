"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { BedSingle, ChevronLeft, ChevronRight, Heart, RulerDimensionLine, Scale, Share2, Toilet, X } from "lucide-react";

import { calculateIllustrativeQuote } from "@/modules/properties/application/quote-calculator";
import type { PropertyItem } from "@/modules/properties/domain/property";
import { useFavorites } from "./favorites-context";
import { useComparison } from "./comparison-context";
import { ComparisonHint } from "./comparison-hint";

type PropertyModalProps = { property: PropertyItem; onClose: () => void };
type TabId = "details" | "quote";

const termOptions = [120, 180, 240] as const;
const fallbackGalleryImages = [
  "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85",
  "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1600&q=85",
] as const;

function formatCurrency(value: number) {
  return new Intl.NumberFormat("es-EC", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

function getFocusableElements(container: HTMLElement) {
  return Array.from(container.querySelectorAll<HTMLElement>(
    'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
  )).filter((element) => element.tabIndex >= 0 && !element.hasAttribute("aria-hidden"));
}

function IconButton({ label, children, onClick, disabled, title }: { label: string; children: React.ReactNode; onClick?: () => void; disabled?: boolean; title?: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      title={title}
      className="grid size-10 place-items-center rounded-full border border-white/30 bg-black/25 text-white backdrop-blur-sm transition hover:bg-black/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
    >
      {children}
    </button>
  );
}

export function PropertyModal({ property, onClose }: PropertyModalProps) {
  const { isFavorite, toggleFavorite, isHydrated } = useFavorites();
  const { isCompared, toggleCompare, maxReached } = useComparison();
  const favorite = isHydrated && isFavorite(property.id);
  const compared = isHydrated && isCompared(property.id);
  const compareDisabled = !compared && maxReached;
  const [activeTab, setActiveTab] = useState<TabId>("details");
  const [downPaymentUsd, setDownPaymentUsd] = useState(Math.round(property.priceUsd * 0.2));
  const [termMonths, setTermMonths] = useState<(typeof termOptions)[number]>(180);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isGalleryHovered, setIsGalleryHovered] = useState(false);
  const [isGalleryInteracting, setIsGalleryInteracting] = useState(false);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const galleryImages = [property.imageUrl ?? fallbackGalleryImages[0], ...fallbackGalleryImages.slice(1, 5)];

  const quote = useMemo(() => calculateIllustrativeQuote({
    propertyId: property.id,
    propertyPriceUsd: property.priceUsd,
    downPaymentUsd,
    termMonths,
  }), [downPaymentUsd, property.id, property.priceUsd, termMonths]);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [property.id]);

  useEffect(() => {
    if (isGalleryHovered || isGalleryInteracting) return;

    const galleryInterval = window.setInterval(() => {
      setActiveImageIndex((currentIndex) => (currentIndex + 1) % galleryImages.length);
    }, 5000);

    return () => window.clearInterval(galleryInterval);
  }, [galleryImages.length, isGalleryHovered, isGalleryInteracting, property.id]);

  const selectImage = (imageIndex: number) => {
    setActiveImageIndex(imageIndex);
    setIsGalleryInteracting(false);
  };

  const handleDialogKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key !== "Tab") return;

    const dialogElement = dialogRef.current;
    if (!dialogElement) return;
    const focusableElements = getFocusableElements(dialogElement);
    if (focusableElements.length === 0) return;
    const first = focusableElements[0];
    const last = focusableElements[focusableElements.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    const previousActiveElement = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";
    const focusHandle = window.setTimeout(() => closeButtonRef.current?.focus(), 0);

    return () => {
      window.clearTimeout(focusHandle);
      document.body.style.overflow = previousOverflow;
      previousActiveElement?.focus();
    };
  }, []);

  useEffect(() => {
    const dialogElement = dialogRef.current;
    if (!dialogElement) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const focusableElements = getFocusableElements(dialogElement);
      if (focusableElements.length === 0) return;
      const first = focusableElements[0];
      const last = focusableElements[focusableElements.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    dialogElement.addEventListener("keydown", handleKeyDown);
    return () => dialogElement.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <>
      <div data-testid="property-modal-backdrop" className="fixed inset-0 z-40 bg-[rgba(71,76,81,0.62)] backdrop-blur-[2px] pointer-events-none" aria-hidden="true" />

      <div className="fixed inset-0 z-50 flex items-center justify-center px-2 py-3 sm:px-5 sm:py-6">
        <div
          ref={dialogRef}
          onKeyDown={handleDialogKeyDown}
          role="dialog"
          aria-modal="true"
          aria-labelledby="property-modal-title"
          className="no-scrollbar grid max-h-full w-full max-w-7xl overflow-auto rounded-[var(--radius-lg)] bg-white shadow-[var(--shadow-soft)] lg:grid-cols-[minmax(0,1.62fr)_minmax(340px,1fr)] lg:overflow-hidden"
        >
          <div
            className="group relative min-h-[380px] bg-[var(--color-brand-charcoal)] lg:min-h-[680px]"
            onPointerEnter={() => setIsGalleryHovered(true)}
            onPointerLeave={() => {
              setIsGalleryHovered(false);
              setIsGalleryInteracting(false);
            }}
            onPointerDown={() => setIsGalleryInteracting(true)}
            onPointerUp={() => setIsGalleryInteracting(false)}
            onPointerCancel={() => setIsGalleryInteracting(false)}
          >
            <img
              src={galleryImages[activeImageIndex]}
              alt={`Vista ${activeImageIndex + 1} de ${property.title}`}
              className="absolute inset-x-0 top-0 bottom-[7rem] w-full object-cover"
            />
            <div className="absolute inset-x-0 top-0 bottom-[7rem] from-black/45 via-transparent to-black/55" />

            <button
              type="button"
              aria-label="Ver imagen anterior"
              disabled={activeImageIndex === 0}
              onClick={() => selectImage(activeImageIndex - 1)}
              className="absolute left-3 top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-black/35 text-white shadow-sm backdrop-blur-sm transition hover:bg-black/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:pointer-events-none disabled:opacity-0 sm:left-5 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
            >
              <ChevronLeft aria-hidden="true" size={22} strokeWidth={2} />
            </button>
            <button
              type="button"
              aria-label="Ver imagen siguiente"
              disabled={activeImageIndex === galleryImages.length - 1}
              onClick={() => selectImage(activeImageIndex + 1)}
              className="absolute right-3 top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-black/35 text-white shadow-sm backdrop-blur-sm transition hover:bg-black/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:pointer-events-none disabled:opacity-0 sm:right-5 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
            >
              <ChevronRight aria-hidden="true" size={22} strokeWidth={2} />
            </button>

            <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-4 sm:p-6">
              <div className="flex gap-2">
                <IconButton onClick={() => toggleFavorite(property)} label={favorite ? `Quitar ${property.title} de favoritos` : `Agregar ${property.title} a favoritos`}>
                  <Heart aria-hidden="true" size={20} strokeWidth={1.8} fill={favorite ? "currentColor" : "none"} />
                </IconButton>
                <ComparisonHint
                  label={compared ? `Quitar ${property.title} de Collate` : compareDisabled ? "Collate está lleno: máximo 3 propiedades" : `Agregar ${property.title} a Collate`}
                  disabled={compareDisabled}
                  pressed={compared}
                  title={compareDisabled ? "Máximo de 3 propiedades en Collate" : undefined}
                  onClick={() => toggleCompare(property)}
                  dark
                  placement="modal"
                  className="size-10 rounded-full border border-white/30 bg-black/25 text-white backdrop-blur-sm hover:bg-black/40"
                >
                  <Scale aria-hidden="true" size={20} strokeWidth={1.8} />
                </ComparisonHint>
                <IconButton label={`Compartir ${property.title}`}>
                  <Share2 aria-hidden="true" size={20} strokeWidth={1.8} />
                </IconButton>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                autoFocus
                onClick={onClose}
                className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-[var(--color-brand-forest)] shadow-sm transition hover:bg-[var(--color-brand-sand)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span className="sr-only">Cerrar</span>
                <X aria-hidden="true" size={20} strokeWidth={2} />
              </button>
            </div>

            <div className="absolute inset-x-0 bottom-[8rem] flex items-end justify-between gap-4 p-4 text-white sm:p-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/75">{property.city} · {property.sector}</p>
                <p className="mt-2 text-sm text-white/85">Imagen  <span className="text-xs font-semibold"> {activeImageIndex + 1} / {galleryImages.length} </span> del inventario</p>
              </div>
            </div>

            <div className="absolute inset-x-0 bottom-0 bg-black/70 h-[9rem] px-4 sm:px-6">

              <div className="no-scrollbar flex h-full items-center gap-2 overflow-x-auto pb-0.5" aria-label="Seleccionar imagen de la propiedad">
                {galleryImages.map((image, imageIndex) => (
                  <button
                    key={`${image}-${imageIndex}`}
                    type="button"
                    aria-label={`Ver imagen ${imageIndex + 1} de ${property.title}`}
                    aria-current={activeImageIndex === imageIndex ? "true" : undefined}
                    aria-pressed={activeImageIndex === imageIndex}
                    onClick={() => selectImage(imageIndex)}
                    className={`relative aspect-[16/10] lg:-mt-10 w-[8.5rem] shrink-0 overflow-hidden rounded-[var(--radius-sm)] border-2 bg-black/20 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-[8.9rem] ${activeImageIndex === imageIndex ? "border-white opacity-100" : "border-transparent opacity-60 hover:opacity-100"}`}
                  >
                    <img src={image} alt={`Miniatura ${imageIndex + 1} de ${property.title}`} className="block size-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="no-scrollbar min-w-0 overflow-y-auto p-5 sm:p-7 lg:p-8">
            <div className="mt-7 flex gap-1 border-b border-[var(--color-border-subtle)]" role="tablist" aria-label="Información de la propiedad">
              <button type="button" role="tab" aria-selected={activeTab === "details"} aria-controls="property-tabpanel-details" onClick={() => setActiveTab("details")} className={activeTab === "details" ? "border-b-2 border-[var(--color-brand-forest)] px-3 pb-3 text-sm font-semibold text-[var(--color-brand-forest)]" : "border-b-2 border-transparent px-3 pb-3 text-sm font-semibold text-[var(--color-ink-secondary)]"}>Detalles</button>
              <button type="button" role="tab" aria-selected={activeTab === "quote"} aria-controls="property-tabpanel-quote" onClick={() => setActiveTab("quote")} className={activeTab === "quote" ? "border-b-2 border-[var(--color-brand-forest)] px-3 pb-3 text-sm font-semibold text-[var(--color-brand-forest)]" : "border-b-2 border-transparent px-3 pb-3 text-sm font-semibold text-[var(--color-ink-secondary)]"}>Cotizador</button>
            </div>

            {activeTab === "details" ? (
              <section id="property-tabpanel-details" role="tabpanel" aria-label="Detalles" className="pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-brand-moss)]">{property.type} · {property.status}</p>
                <h2 id="property-modal-title" className="mt-3 text-2xl font-extrabold tracking-[-0.04em] text-[var(--color-brand-forest)] sm:text-3xl">{property.title}</h2>
                <p className="mt-2 text-sm text-[var(--color-ink-secondary)]">{property.sector}, {property.city}</p>
                <p className="mt-7 text-xs font-medium text-[var(--color-ink-secondary)]">{property.status === "renta" ? "Desde" : "Precio de oportunidad"}</p>
                <p className="mt-1 text-3xl font-extrabold tracking-[-0.05em] text-[var(--color-brand-charcoal)]">{formatCurrency(property.priceUsd)}{property.status === "renta" ? <span className="ml-1 text-sm font-medium tracking-normal">/ mes</span> : null}</p>
                <dl className="mt-6 grid grid-cols-3 gap-2 border-y border-[var(--color-border-subtle)] py-4 text-center">
                  <div><dt className="sr-only">Área</dt><dd className="flex items-center justify-center gap-1.5 text-sm font-bold text-[var(--color-brand-forest)]"><RulerDimensionLine aria-hidden="true" size={17} strokeWidth={1.8} />{property.areaM2} m²</dd></div>
                  <div><dt className="sr-only">Dormitorios</dt><dd className="flex items-center justify-center gap-1.5 text-sm font-bold text-[var(--color-brand-forest)]"><BedSingle aria-hidden="true" size={17} strokeWidth={1.8} />{property.bedrooms ?? "—"}</dd></div>
                  <div><dt className="sr-only">Baños</dt><dd className="flex items-center justify-center gap-1.5 text-sm font-bold text-[var(--color-brand-forest)]"><Toilet aria-hidden="true" size={17} strokeWidth={1.8} />{property.bathrooms ?? "—"}</dd></div>
                </dl>
                <div className="mt-5 flex flex-wrap gap-2">
                  {property.badges.map((badge) => <span key={badge} className="rounded-full bg-[var(--color-brand-sand)] px-3 py-1 text-xs font-semibold text-[var(--color-brand-charcoal)]">{badge}</span>)}
                </div>
                <p className="text-sm leading-7 text-[var(--color-ink-secondary)]">{property.summary}</p>
                <button type="button" tabIndex={-1} onClick={onClose} className="mt-20 block w-full text-center text-sm font-semibold text-[var(--color-brand-forest)] underline-offset-4 hover:underline">Volver al catálogo</button>
              </section>
            ) : (
              <section id="property-tabpanel-quote" role="tabpanel" aria-label="Cotizador" className="pt-5">
                <h2 id="property-modal-title" className="text-2xl font-extrabold tracking-[-0.04em] text-[var(--color-brand-forest)] sm:text-3xl">Cotizador</h2>
                <p className="mt-2 text-sm leading-6 text-[var(--color-ink-secondary)]">Calculá una cuota referencial para esta propiedad y conocé una opción de financiamiento.</p>
                <div className="space-y-5">
                  <label className="block text-sm font-medium text-[var(--color-brand-forest)]">Entrada estimada (USD)
                    <input aria-label="Entrada estimada" type="number" min={0} max={property.priceUsd} value={downPaymentUsd} onChange={(event) => setDownPaymentUsd(Number(event.target.value) || 0)} className="mt-2 min-h-11 w-full rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-white px-4 py-2 text-sm text-[var(--color-ink-primary)] shadow-[var(--shadow-outline)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-moss)]" />
                  </label>
                  <div><p className="text-sm font-medium text-[var(--color-brand-forest)]">Plazo referencial</p><div className="mt-3 flex flex-wrap gap-2">{termOptions.map((term) => <button key={term} type="button" onClick={() => setTermMonths(term)} className={termMonths === term ? "rounded-full bg-[var(--color-brand-forest)] px-3 py-2 text-xs font-semibold text-white" : "rounded-full bg-[var(--color-surface-muted)] px-3 py-2 text-xs font-semibold text-[var(--color-brand-forest)]"}>{term} meses</button>)}</div></div>
                  <div className="grid gap-2 sm:grid-cols-3">
                    <div className="rounded-[var(--radius-sm)] bg-[var(--color-surface-muted)] p-3"><p className="text-xs text-[var(--color-ink-secondary)]">Entrada</p><p className="mt-1 text-sm font-bold text-[var(--color-brand-charcoal)]">{formatCurrency(quote.entryAmountUsd)}</p></div>
                    <div className="rounded-[var(--radius-sm)] bg-[var(--color-surface-muted)] p-3"><p className="text-xs text-[var(--color-ink-secondary)]">Financiado</p><p className="mt-1 text-sm font-bold text-[var(--color-brand-charcoal)]">{formatCurrency(quote.financedUsd)}</p></div>
                    <div className="rounded-[var(--radius-sm)] bg-[var(--color-surface-muted)] p-3"><p className="text-xs text-[var(--color-ink-secondary)]">Pago mensual</p><p className="mt-1 text-sm font-bold text-[var(--color-brand-charcoal)]">{formatCurrency(quote.estimatedMonthlyUsd)}</p></div>
                  </div>
                </div>
                <p className="mt-5 text-xs leading-5 text-[var(--color-ink-secondary)]">{quote.disclaimer}</p>
                <button type="button" tabIndex={-1} onClick={onClose} className="mt-16 block w-full text-center text-sm font-semibold text-[var(--color-brand-forest)] underline-offset-4 hover:underline">Volver al catálogo</button>
              </section>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
