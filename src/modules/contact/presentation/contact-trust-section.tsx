import type { AppServices } from "@/app/bootstrap/createAppServices";
import { Chip } from "@/shared/ui/chip";
import { Container } from "@/shared/ui/container";

type ContactTrustSectionProps = {
  trust: AppServices["contact"]["trust"];
  serviceLanes: AppServices["contact"]["serviceLanes"];
};

export function ContactTrustSection({ trust, serviceLanes }: ContactTrustSectionProps) {
  return (
    <section className="bg-white py-16 lg:py-20">
      <Container className="grid gap-6 lg:grid-cols-[360px_minmax(0,1fr)]">
        <div className="rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-base)] p-8 shadow-[var(--shadow-outline)]">
          <Chip>{trust.eyebrow}</Chip>
          <h2 className="mt-5 text-3xl font-extrabold tracking-[-0.04em] text-[var(--color-brand-forest)]">
            {trust.title}
          </h2>
          <p className="mt-5 text-sm leading-7 text-[var(--color-ink-secondary)]">{trust.description}</p>

          <ul className="mt-6 space-y-4 text-sm leading-7 text-[var(--color-ink-primary)]">
            {trust.points.map((point) => (
              <li key={point} className="rounded-[var(--radius-md)] bg-white px-4 py-4 shadow-[var(--shadow-outline)]">
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {serviceLanes.map((lane) => (
            <article
              key={lane.title}
              className="rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-white p-8 shadow-[var(--shadow-outline)]"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-brand-moss)]">
                {lane.eyebrow}
              </p>
              <h3 className="mt-4 text-2xl font-bold text-[var(--color-brand-forest)]">{lane.title}</h3>
              <p className="mt-4 text-sm leading-7 text-[var(--color-ink-secondary)]">{lane.description}</p>
              <p className="mt-6 rounded-[var(--radius-md)] bg-[var(--color-surface-muted)] px-4 py-4 text-sm font-medium text-[var(--color-ink-primary)]">
                {lane.outcome}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
