import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi } from "vitest";

import { createAppServices } from "@/app/bootstrap/createAppServices";
import * as listPropertiesModule from "@/modules/properties/application/list-properties";
import { mockProperties } from "@/mocks/properties";
import { PropertiesCatalogPage } from "@/modules/properties/presentation/property-catalog-page";

describe("PropertiesCatalogPage filters", () => {
  it("uses the listProperties application flow for initial and updated catalog results", async () => {
    const user = userEvent.setup();
    const services = createAppServices();
    const originalCreateListProperties = listPropertiesModule.createListProperties;
    const listPropertiesCalls = vi.fn();

    const createListPropertiesSpy = vi
      .spyOn(listPropertiesModule, "createListProperties")
      .mockImplementation((repository) => {
        const listProperties = originalCreateListProperties(repository);

        return (filters) => {
          listPropertiesCalls(filters);

          return listProperties(filters);
        };
      });

    render(<PropertiesCatalogPage shell={services.shell} properties={mockProperties} />);

    expect(createListPropertiesSpy).toHaveBeenCalledWith({
      list: expect.any(Function),
    });
    expect(listPropertiesCalls).toHaveBeenCalledWith({
      city: "all",
      search: "",
      status: "all",
      type: "all",
    });

    await user.selectOptions(screen.getByLabelText(/^Ciudad$/i), "Quito");

    expect(listPropertiesCalls).toHaveBeenLastCalledWith({
      city: "Quito",
      search: "",
      status: "all",
      type: "all",
    });
    expect(screen.getByRole("heading", { level: 2, name: /2 propiedades para explorar/i })).toBeInTheDocument();

    await user.type(screen.getByLabelText(/buscar por zona o proyecto/i), "gonzález");

    expect(listPropertiesCalls).toHaveBeenLastCalledWith({
      city: "Quito",
      search: "gonzález",
      status: "all",
      type: "all",
    });
    expect(screen.getByRole("heading", { level: 2, name: /1 propiedades para explorar/i })).toBeInTheDocument();
    expect(screen.getByText(mockProperties[0].title)).toBeInTheDocument();

    createListPropertiesSpy.mockRestore();
  });
});
