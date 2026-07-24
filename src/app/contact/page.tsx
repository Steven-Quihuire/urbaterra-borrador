import { createAppServices } from "@/app/bootstrap/createAppServices";
import { ContactRoutePage } from "@/modules/contact";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contacto inmobiliario en Ecuador",
  description:
    "Conectá con Urbaterra para explorar una compra, inversión, preventa, crédito o proyecto de construcción en Ecuador.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  const services = createAppServices();

  return (
    <ContactRoutePage shell={services.shell} contact={services.contact} />
  );
}
