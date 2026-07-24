import { createAppServices } from "@/app/bootstrap/createAppServices";
import { CollateRoutePage } from "@/modules/collate";

export default function CollatePage() {
  const services = createAppServices();
  return <CollateRoutePage shell={services.shell} properties={services.properties.listCatalog()} />;
}
