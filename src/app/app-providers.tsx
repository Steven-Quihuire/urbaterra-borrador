"use client";

import { FavoritesProvider } from "@/modules/properties/presentation/favorites-context";
import { ComparisonProvider } from "@/modules/properties/presentation/comparison-context";
import { ToastProvider } from "./toast-provider";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return <ToastProvider><ComparisonProvider><FavoritesProvider>{children}</FavoritesProvider></ComparisonProvider></ToastProvider>;
}
