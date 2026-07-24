import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import { createAppServices } from "@/app/bootstrap/createAppServices";
import { mockProperties } from "@/mocks/properties";
import { PropertiesCatalogPage } from "@/modules/properties/presentation/property-catalog-page";

describe("PropertiesCatalogPage modal flow", () => {
  it("opens a locked modal with inert backdrop, disabled body scroll, focus containment, explicit close, and tab switching", async () => {
    const user = userEvent.setup();
    const services = createAppServices();

    render(<PropertiesCatalogPage shell={services.shell} properties={mockProperties} />);

    await user.click(screen.getAllByRole("button", { name: /ver detalles y cotizar/i })[0]);

    const dialog = screen.getByRole("dialog", { name: /departamento panorámico en gonzález suárez/i });
    expect(dialog).toBeInTheDocument();
    expect(document.body.style.overflow).toBe("hidden");

    const backdrop = screen.getByTestId("property-modal-backdrop");
    expect(backdrop).toHaveAttribute("aria-hidden", "true");
    expect(backdrop.className).toContain("pointer-events-none");

    await user.click(backdrop);
    expect(dialog).toBeInTheDocument();

    const closeButton = within(dialog).getByRole("button", { name: /cerrar/i });
    closeButton.focus();
    expect(closeButton).toHaveFocus();

    const detailsTab = within(dialog).getByRole("tab", { name: /detalles/i });
    const quoteTab = within(dialog).getByRole("tab", { name: /cotizador/i });

    await user.tab();
    expect(detailsTab).toHaveFocus();

    await user.tab();
    expect(quoteTab).toHaveFocus();

    await user.click(quoteTab);
    expect(within(dialog).getByRole("tabpanel", { name: /cotizador/i })).toBeInTheDocument();
    expect(within(dialog).getByText(/estimación ilustrativa/i)).toBeInTheDocument();

    expect(within(dialog).queryByRole("button", { name: /precalificarme/i })).not.toBeInTheDocument();
    expect(within(dialog).getByRole("tabpanel", { name: /cotizador/i })).toBeInTheDocument();

    await user.tab();
    expect(within(dialog).getByRole("spinbutton", { name: /entrada estimada/i })).toHaveFocus();

    await user.tab();
    expect(within(dialog).getByRole("button", { name: /120 meses/i })).toHaveFocus();

    await user.tab();
    await user.tab();
    await user.tab();
    expect(within(dialog).getByRole("button", { name: /agregar .* a favoritos/i })).toHaveFocus();

    await user.tab();
    expect(within(dialog).getByRole("button", { name: /agregar .* a collate/i })).toHaveFocus();

    await user.tab();
    expect(within(dialog).getByRole("button", { name: /compartir/i })).toHaveFocus();

    await user.tab();
    expect(closeButton).toHaveFocus();

    await user.click(closeButton);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(document.body.style.overflow).toBe("");
  });
});
