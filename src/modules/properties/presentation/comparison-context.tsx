"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

import type { PropertyItem } from "@/modules/properties/domain/property";
import { useToast } from "@/app/toast-provider";

const COMPARISON_STORAGE_KEY = "urbaterra:comparison";
const MAX_COMPARISON_ITEMS = 3;

type ComparisonContextValue = {
  selectedProperties: PropertyItem[];
  isHydrated: boolean;
  isCompared: (id: string) => boolean;
  toggleCompare: (property: PropertyItem) => void;
  removeCompare: (id: string) => void;
  clearCompare: () => void;
  maxReached: boolean;
};

const fallbackValue: ComparisonContextValue = {
  selectedProperties: [],
  isHydrated: false,
  isCompared: () => false,
  toggleCompare: () => undefined,
  removeCompare: () => undefined,
  clearCompare: () => undefined,
  maxReached: false,
};

const ComparisonContext = createContext(fallbackValue);

function isStoredProperty(value: unknown): value is PropertyItem {
  if (!value || typeof value !== "object") return false;
  const property = value as Partial<PropertyItem>;
  return typeof property.id === "string" && typeof property.title === "string" && typeof property.priceUsd === "number" && typeof property.areaM2 === "number";
}

export function ComparisonProvider({ children }: { children: React.ReactNode }) {
  const [selectedProperties, setSelectedProperties] = useState<PropertyItem[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const { showToast } = useToast();

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(COMPARISON_STORAGE_KEY);
      if (stored) {
        const parsed: unknown = JSON.parse(stored);
        if (Array.isArray(parsed)) window.queueMicrotask(() => setSelectedProperties(parsed.filter(isStoredProperty).slice(0, MAX_COMPARISON_ITEMS)));
      }
    } catch {
      window.localStorage.removeItem(COMPARISON_STORAGE_KEY);
    } finally {
      window.queueMicrotask(() => setIsHydrated(true));
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(COMPARISON_STORAGE_KEY, JSON.stringify(selectedProperties));
    } catch {
      // Comparison remains usable when browser storage is unavailable.
    }
  }, [isHydrated, selectedProperties]);

  const value = useMemo<ComparisonContextValue>(() => ({
    selectedProperties,
    isHydrated,
    isCompared: (id) => selectedProperties.some((property) => property.id === id),
    toggleCompare: (property) => {
      const removing = selectedProperties.some((item) => item.id === property.id);
      if (!removing && selectedProperties.length >= MAX_COMPARISON_ITEMS) {
        showToast("Collate permite comparar hasta 3 propiedades.");
        return;
      }
      setSelectedProperties((current) => removing ? current.filter((item) => item.id !== property.id) : [...current, property]);
      showToast(removing ? `${property.title} se quitó de Collate.` : `${property.title} se agregó a Collate.`);
    },
    removeCompare: (id) => {
      const property = selectedProperties.find((item) => item.id === id);
      setSelectedProperties((current) => current.filter((item) => item.id !== id));
      if (property) showToast(`${property.title} se quitó de Collate.`);
    },
    clearCompare: () => {
      if (selectedProperties.length) showToast("Se limpió la selección de Collate.");
      setSelectedProperties([]);
    },
    maxReached: selectedProperties.length >= MAX_COMPARISON_ITEMS,
  }), [isHydrated, selectedProperties, showToast]);

  return <ComparisonContext.Provider value={value}>{children}</ComparisonContext.Provider>;
}

export function useComparison() {
  return useContext(ComparisonContext);
}
