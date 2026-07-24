"use client";

import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { FavoritesModal } from "@/modules/properties/presentation/favorites-modal";
import { useFavorites } from "@/modules/properties/presentation/favorites-context";

export function FavoritesTrigger() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const { favorites } = useFavorites();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return <><button type="button" onClick={() => setIsOpen(true)} aria-label={`Favoritos${favorites.length ? `, ${favorites.length} guardados` : ""}`} className="relative flex h-9 w-9 items-center justify-center rounded-full text-[var(--color-brand-forest)] transition-colors hover:bg-[var(--color-surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-moss)]"><Heart aria-hidden="true" className={favorites.length ? "fill-[var(--color-brand-moss)] text-[var(--color-brand-moss)]" : ""} size={22} strokeWidth={1.7} />{favorites.length ? <span aria-hidden="true" className="absolute -right-1 -top-1 min-w-4 rounded-full bg-[var(--color-brand-moss)] px-1 text-[10px] font-bold leading-4 text-white">{favorites.length > 9 ? "9+" : favorites.length}</span> : null}</button>{isOpen && isMounted ? createPortal(<FavoritesModal onClose={() => setIsOpen(false)} />, document.body) : null}</>;
}
