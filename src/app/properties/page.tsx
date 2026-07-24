import { createAppServices } from "@/app/bootstrap/createAppServices";
import { PropertiesRoutePage } from "@/modules/properties";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Propiedades en Ecuador",
  description:
    "Explorá propiedades residenciales y oportunidades inmobiliarias en Quito, Guayaquil, Cuenca y otras ciudades de Ecuador.",
  alternates: {
    canonical: "/properties",
  },
};

export default function PropertiesPage() {
  const services = createAppServices();
  const properties = services.properties.listCatalog();

  return (
    <PropertiesRoutePage shell={services.shell} properties={properties} />
  );
}
