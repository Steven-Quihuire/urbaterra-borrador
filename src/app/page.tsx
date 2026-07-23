import { createAppServices } from "@/app/bootstrap/createAppServices";
import { HomeRoutePage } from "@/modules/home";

export default function HomePage() {
  const services = createAppServices();

  return <HomeRoutePage shell={services.shell} />;
}
