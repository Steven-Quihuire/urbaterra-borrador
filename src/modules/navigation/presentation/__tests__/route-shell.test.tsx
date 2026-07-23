import { render, screen } from "@testing-library/react";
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

    expect(routeLinks).toEqual(["/", "/properties", "/contact"]);
    expect(screen.getByRole("link", { name: "Propiedades" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("search")).toBeInTheDocument();
  });

  it("supports keyboard focus across the public shell links", async () => {
    const user = userEvent.setup();
    const services = createAppServices();

    render(
      <RouteShell shell={services.shell} activeHref="/">
        <div>Contenido</div>
      </RouteShell>,
    );

    await user.tab();
    expect(screen.getByRole("link", { name: "Urbaterra" })).toHaveFocus();

    await user.tab();
    expect(screen.getByRole("link", { name: "Inicio" })).toHaveFocus();

    await user.tab();
    expect(screen.getByRole("link", { name: "Propiedades" })).toHaveFocus();

    await user.tab();
    expect(screen.getByRole("link", { name: "Contacto" })).toHaveFocus();
  });
});
