import type { AppServices } from "@/app/bootstrap/createAppServices";
import { RouteShell } from "@/modules/navigation";

import { ContactLeadSection } from "./contact-lead-section";

type ContactRoutePageProps = {
  shell: AppServices["shell"];
  contact: AppServices["contact"];
};

export function ContactRoutePage({ shell, contact }: ContactRoutePageProps) {
  return (
    <RouteShell shell={shell} activeHref="/contact">
      <ContactLeadSection
        hero={contact.hero}
        leadForm={contact.leadForm}
        channels={contact.channels}
        offices={contact.offices}
      />
    </RouteShell>
  );
}
