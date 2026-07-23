import { createAppServices } from "@/app/bootstrap/createAppServices";
import { PropertiesRoutePage } from "@/modules/properties";

export default function PropertiesPage() {
  const services = createAppServices();
  const properties = services.properties.listCatalog();

  return (
    <PropertiesRoutePage shell={services.shell} properties={properties} />
  );
}
