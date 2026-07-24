import { createAppServices } from "@/app/bootstrap/createAppServices";

describe("createAppServices", () => {
  it("returns only the approved public routes", () => {
    const services = createAppServices();

    expect(services.shell.publicRoutes).toEqual([
      { href: "/", label: "Inicio", searchLabel: "Buscar en inicio" },
      { href: "/properties", label: "Propiedades", searchLabel: "Buscar propiedades" },
      { href: "/collate", label: "Collate", searchLabel: "Comparar propiedades" },
      { href: "/contact", label: "Contacto", searchLabel: "Ir a contacto" },
    ]);
  });
});
