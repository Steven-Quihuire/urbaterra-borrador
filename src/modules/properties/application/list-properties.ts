import type { PropertyRepository } from "@/modules/properties/domain/property-repository";
import type { PropertyCatalogFilters, PropertyItem } from "@/modules/properties/domain/property";
import { defaultPropertyCatalogFilters } from "@/modules/properties/domain/property";

function normalize(value: string) {
  return value.trim().toLocaleLowerCase();
}

function matchesSearch(property: PropertyItem, search: string) {
  const normalizedSearch = normalize(search);

  if (!normalizedSearch) {
    return true;
  }

  const haystack = [property.title, property.city, property.sector, property.type, property.status, ...property.badges]
    .join(" ")
    .toLocaleLowerCase();

  return haystack.includes(normalizedSearch);
}

export function createListProperties(repository: PropertyRepository) {
  return (filters: Partial<PropertyCatalogFilters> = {}): PropertyItem[] => {
    const resolvedFilters = { ...defaultPropertyCatalogFilters, ...filters };
    const properties = repository.list();

    return properties.filter((property) => {
      if (resolvedFilters.city !== "all" && property.city !== resolvedFilters.city) {
        return false;
      }

      if (resolvedFilters.type !== "all" && property.type !== resolvedFilters.type) {
        return false;
      }

      if (resolvedFilters.status !== "all" && property.status !== resolvedFilters.status) {
        return false;
      }

      return matchesSearch(property, resolvedFilters.search);
    });
  };
}
