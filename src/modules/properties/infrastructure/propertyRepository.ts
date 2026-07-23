import { mockProperties } from "@/mocks/properties";
import type { PropertyRepository } from "@/modules/properties/domain/property-repository";

export class MockPropertyRepository implements PropertyRepository {
  list() {
    return mockProperties;
  }
}
