import type { AppServices } from "@/app/bootstrap/createAppServices";
import { RouteShell } from "@/modules/navigation";

import { ContactCommitmentSection } from "./contact-commitment-section";
import { ContactHeroSection } from "./contact-hero-section";
import { ContactLeadSection } from "./contact-lead-section";
import { ContactTrustSection } from "./contact-trust-section";

type ContactRoutePageProps = {
  shell: AppServices["shell"];
  contact: AppServices["contact"];
};

export function ContactRoutePage({ shell, contact }: ContactRoutePageProps) {
  return (
    <RouteShell shell={shell} activeHref="/contact">
      <ContactHeroSection hero={contact.hero} channels={contact.channels} />
      <ContactTrustSection trust={contact.trust} serviceLanes={contact.serviceLanes} />
      <ContactLeadSection leadForm={contact.leadForm} offices={contact.offices} />
      <ContactCommitmentSection commitment={contact.commitment} />
    </RouteShell>
  );
}
