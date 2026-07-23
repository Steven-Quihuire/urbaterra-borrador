import { createAppServices } from "@/app/bootstrap/createAppServices";
import { ContactRoutePage } from "@/modules/contact";

export default function ContactPage() {
  const services = createAppServices();

  return (
    <ContactRoutePage shell={services.shell} contact={services.contact} />
  );
}
