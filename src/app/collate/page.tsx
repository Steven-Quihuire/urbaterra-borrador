import { createAppServices } from "@/app/bootstrap/createAppServices";
import { CollateRoutePage } from "@/modules/collate";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Compará propiedades",
  description:
    "Compará propiedades de Ecuador lado a lado para ordenar tu decisión de compra o inversión con mejor contexto.",
  alternates: {
    canonical: "/collate",
  },
};

export default function CollatePage() {
  const services = createAppServices();
  return <CollateRoutePage shell={services.shell} properties={services.properties.listCatalog()} />;
}
