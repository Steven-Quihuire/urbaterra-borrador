import { expect, test } from "@playwright/test";

test("public routes render the final MVP shell and route-owned experiences", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", {
      name: "Encuentra oportunidades inmobiliarias con una lectura más completa del mercado.",
    }),
  ).toBeVisible();
  await expect(page.getByText("NEXUS créditos", { exact: true })).toBeVisible();

  await page.goto("/properties");
  await expect(
    page.getByRole("heading", {
      name: "Catálogo visual para comparar vivienda, inversión y proyectos en USD.",
    }),
  ).toBeVisible();
  await page.locator('label:has-text("Ciudad") select').selectOption("Quito");
  await page.locator('label:has-text("Buscar por zona o proyecto") input').fill("sin-coincidencias");
  await expect(page.getByRole("heading", { name: /No encontramos propiedades con esos filtros/i })).toBeVisible();

  await page.locator('label:has-text("Ciudad") select').selectOption("all");
  await page.locator('label:has-text("Buscar por zona o proyecto") input').fill("");
  await page.getByRole("button", { name: /Ver detalles y cotizar/i }).first().click();
  await expect(page.getByTestId("property-modal-backdrop")).toBeVisible();
  await page.getByRole("tab", { name: "Cotizador" }).click();
  await expect(page.getByText(/Cotizador ilustrativo/i)).toBeVisible();
  await page.getByRole("button", { name: "Cerrar" }).click();

  await page.goto("/contact");
  await expect(
    page.getByRole("heading", {
      name: "Abramos la ruta correcta para tu compra, proyecto o estrategia comercial.",
    }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: /Quiero que me contacten/i })).toBeVisible();
  await expect(page.getByTestId("contact-lead-form")).toBeVisible();
});
