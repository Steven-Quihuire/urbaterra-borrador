import type { PropertyItem } from "@/modules/properties/domain/property";

export interface PropertyRepository {
  list(): PropertyItem[];
}
