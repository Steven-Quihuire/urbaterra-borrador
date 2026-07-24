export const propertyStatuses = ["venta", "renta", "proyecto"] as const;
export const propertyTypes = ["departamento", "casa", "suite", "terreno", "oficina"] as const;

export type PropertyStatus = (typeof propertyStatuses)[number];
export type PropertyType = (typeof propertyTypes)[number];

export interface PropertyItem {
  id: string;
  title: string;
  priceUsd: number;
  city: string;
  sector: string;
  type: PropertyType;
  status: PropertyStatus;
  bedrooms?: number;
  bathrooms?: number;
  areaM2: number;
  image: string;
  imageUrl?: string;
  badges: string[];
  summary: string;
  /** Illustrative MVP signals, not official market data. */
  pricePerM2?: number;
  zoneAveragePricePerM2?: number;
  estimatedAppreciation1Y?: number;
  estimatedAppreciation3Y?: number;
  estimatedMonthlyRent?: number;
  grossYield?: number;
  demandScore?: number;
  liquidityScore?: number;
  confidence?: number;
  sourceLabel?: string;
}

export type PropertyCatalogFilters = {
  search: string;
  city: string;
  type: PropertyType | "all";
  status: PropertyStatus | "all";
};

export interface QuoteInput {
  propertyId: string;
  propertyPriceUsd: number;
  downPaymentUsd: number;
  termMonths: number;
}

export interface QuoteEstimate {
  entryAmountUsd: number;
  financedUsd: number;
  estimatedMonthlyUsd: number;
  disclaimer: string;
  prequalificationCtaLabel: string;
}

export const defaultPropertyCatalogFilters: PropertyCatalogFilters = {
  search: "",
  city: "all",
  type: "all",
  status: "all",
};
