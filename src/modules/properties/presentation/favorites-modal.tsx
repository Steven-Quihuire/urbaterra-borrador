"use client";

import Link from "next/link";
import { Heart, Trash2, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { useFavorites } from "./favorites-context";

function formatCurrency(value: number) {
  return new Intl.NumberFormat("es-EC", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

export function FavoritesModal({ onClose }: { onClose: () => void }) {
  const { favorites, removeFavorite, clearFavorites } = useFavorites();
  const closeRef = useRef<HTMLButtonElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    closeRef.current?.focus();
    const frame = requestAnimationFrame(() => setIsVisible(true));
    const handleKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-end bg-slate-950/30 backdrop-blur-[1px] p-3 sm:p-6" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="favorites-title" className={`max-h-[calc(100vh-1.5rem)] w-full max-w-xl overflow-y-auto rounded-[var(--radius-lg)] bg-white shadow-[var(--shadow-soft)] transition-all duration-500 ease-in-out sm:max-h-[calc(100vh-3rem)] ${isVisible ? "scale-100 opacity-100" : "scale-95 opacity-0"}`}>
        <header className="flex items-center gap-3 border-b border-[var(--color-border-subtle)] px-5 py-4 sm:px-7">
          <Heart aria-hidden="true" className="text-[var(--color-brand-moss)]" size={21} />
          <div className="min-w-0 flex-1"><h2 id="favorites-title" className="text-lg font-bold text-[var(--color-brand-forest)]">Mis favoritos</h2><p className="text-xs text-[var(--color-ink-secondary)]">{favorites.length} {favorites.length === 1 ? "propiedad guardada" : "propiedades guardadas"}</p></div>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Cerrar favoritos" className="grid size-9 place-items-center rounded-full text-[var(--color-brand-forest)] hover:bg-[var(--color-surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-moss)]"><X aria-hidden="true" size={19} /></button>
        </header>
        <div className="p-5 sm:p-7">
          {favorites.length === 0 ? <div className="rounded-[var(--radius-md)] bg-[var(--color-surface-muted)] p-8 text-center"><Heart aria-hidden="true" className="mx-auto text-[var(--color-brand-moss)]" size={30} /><h3 className="mt-4 text-lg font-bold text-[var(--color-brand-forest)]">Todavía no guardaste propiedades</h3><p className="mt-2 text-sm leading-6 text-[var(--color-ink-secondary)]">Usá el corazón en cualquier propiedad para volver a encontrarla rápido.</p><Link href="/properties" onClick={onClose} className="mt-5 inline-flex rounded-[var(--radius-sm)] bg-[var(--color-brand-forest)] px-4 py-3 text-sm font-semibold text-white hover:bg-[var(--color-brand-charcoal)]">Explorar propiedades</Link></div> : <><div className="space-y-3">{favorites.map((property) => <article key={property.id} className="flex gap-3 rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] p-3"><img src={property.imageUrl ?? "/img/mountains.jpg"} alt={`Imagen de ${property.title}`} className="size-20 shrink-0 rounded-[var(--radius-sm)] object-cover" /><div className="min-w-0 flex-1"><p className="truncate text-sm font-bold text-[var(--color-brand-forest)]">{property.title}</p><p className="mt-1 truncate text-xs text-[var(--color-ink-secondary)]">{property.sector}, {property.city}</p><p className="mt-2 text-sm font-extrabold text-[var(--color-brand-charcoal)]">{formatCurrency(property.priceUsd)}</p></div><button type="button" onClick={() => removeFavorite(property.id)} aria-label={`Quitar ${property.title} de favoritos`} className="self-start rounded p-2 text-[var(--color-ink-secondary)] hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-brand-forest)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-moss)]"><Trash2 aria-hidden="true" size={17} /></button></article>)}</div><div className="mt-5 flex flex-wrap items-center justify-between gap-3"><button type="button" onClick={clearFavorites} className="text-xs font-semibold text-[var(--color-ink-secondary)] underline-offset-4 hover:text-[var(--color-brand-forest)] hover:underline">Limpiar favoritos</button><Link href="/properties" onClick={onClose} className="rounded-[var(--radius-lg)] bg-[var(--color-brand-forest)] px-8 py-2 text-sm font-semibold text-white hover:bg-[var(--color-brand-charcoal)]">Ver catálogo</Link></div></>}
        </div>
      </section>
    </div>
  );
}
