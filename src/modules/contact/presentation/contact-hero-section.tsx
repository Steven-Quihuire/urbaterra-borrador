import type { AppServices } from "@/app/bootstrap/createAppServices";
import { Button } from "@/shared/ui/button";
import { Chip } from "@/shared/ui/chip";
import { Container } from "@/shared/ui/container";

type ContactHeroSectionProps = {
  hero: AppServices["contact"]["hero"];
  channels: AppServices["contact"]["channels"];
};

export function ContactHeroSection({ hero, channels }: ContactHeroSectionProps) {
  return (
    <section className="overflow-hidden border-b border-[var(--color-border-subtle)] bg-[linear-gradient(180deg,#f8f6f2_0%,#ede4d3_48%,#f8f6f2_100%)] py-14 lg:py-20">
      <Container className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_360px] lg:items-start">
        <div>
          <Chip>{hero.eyebrow}</Chip>
          <h1 className="mt-6 max-w-4xl text-5xl font-extrabold tracking-[-0.05em] text-[var(--color-brand-forest)] lg:text-6xl">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[var(--color-ink-secondary)]">
            {hero.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {hero.highlights.map((highlight) => (
              <span
                key={highlight}
                className="rounded-full bg-white px-4 py-3 text-sm font-semibold text-[var(--color-brand-forest)] shadow-[var(--shadow-outline)]"
              >
                {highlight}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button type="button">{hero.primaryActionLabel}</Button>
            <Button type="button" variant="ghost">
              {hero.secondaryActionLabel}
            </Button>
          </div>

          <p className="mt-4 text-sm leading-7 text-[var(--color-ink-secondary)]">{hero.helperText}</p>
        </div>

        <aside className="rounded-[calc(var(--radius-lg)*1.1)] border border-[var(--color-border-subtle)] bg-white p-7 shadow-[var(--shadow-soft)] lg:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-brand-moss)]">
            Canales de atención
          </p>
          <div className="mt-6 space-y-4">
            {channels.map((channel) => (
              <article
                key={channel.title}
                className="rounded-[var(--radius-md)] bg-[var(--color-surface-muted)] px-5 py-4"
              >
                <p className="text-sm font-semibold text-[var(--color-brand-forest)]">{channel.title}</p>
                <p className="mt-2 text-base font-bold text-[var(--color-brand-charcoal)]">{channel.value}</p>
                <p className="mt-2 text-sm leading-7 text-[var(--color-ink-secondary)]">{channel.note}</p>
              </article>
            ))}
          </div>
        </aside>
      </Container>
    </section>
  );
}
