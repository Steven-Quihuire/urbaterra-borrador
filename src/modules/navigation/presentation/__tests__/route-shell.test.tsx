import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { createAppServices } from "@/app/bootstrap/createAppServices";
import { RouteShell } from "@/modules/navigation";

describe("RouteShell", () => {
  it("renders only the approved public routes as semantic navigation links", () => {
    const services = createAppServices();

    render(
      <RouteShell shell={services.shell} activeHref="/properties">
        <div>Contenido</div>
      </RouteShell>,
    );

    const navigation = screen.getByRole("navigation", { name: /navegación principal/i });
    const routeLinks = Array.from(navigation.querySelectorAll('a[href]')).map((link) =>
      link.getAttribute("href"),
    );

    expect(routeLinks).toEqual(["/", "/properties", "/collate"]);
    expect(within(navigation).getByRole("link", { name: "Propiedades" })).toHaveAttribute("aria-current", "page");
  });

  it("supports keyboard focus across the public shell links", async () => {
    const user = userEvent.setup();
    const services = createAppServices();

    render(
      <RouteShell shell={services.shell} activeHref="/">
        <div>Contenido</div>
      </RouteShell>,
    );
    const navigation = screen.getByRole("navigation", { name: /navegación principal/i });

    await user.tab();
    expect(screen.getAllByRole("link", { name: "Urbaterra" })[0]).toHaveFocus();

    await user.tab();
    expect(screen.getByRole("link", { name: "Home" })).toHaveFocus();

    await user.tab();
    expect(within(navigation).getByRole("link", { name: "Propiedades" })).toHaveFocus();

    await user.tab();
    expect(within(navigation).getByRole("link", { name: "Collate" })).toHaveFocus();

    await user.tab();
    expect(screen.getByRole("button", { name: "Favoritos" })).toHaveFocus();

    await user.tab();
    expect(screen.getAllByRole("link", { name: "Contacto" })[0]).toHaveFocus();
  });
});
