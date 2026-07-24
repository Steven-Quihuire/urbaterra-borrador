import type { AppServices } from "@/app/bootstrap/createAppServices";
import { Button } from "@/shared/ui/button";
import { Chip } from "@/shared/ui/chip";
import { Container } from "@/shared/ui/container";
import { ArrowRight, Mail, MessageCircle, Users } from "lucide-react";

type ContactHeroSectionProps = {
  hero: AppServices["contact"]["hero"];
  channels: AppServices["contact"]["channels"];
};

export function ContactHeroSection({ hero, channels }: ContactHeroSectionProps) {
  return (
    <section className="overflow-hidden border-b border-[var(--color-border-subtle)] bg-[var(--color-surface-base)] py-8 lg:py-12">
      <Container className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(300px,0.72fr)] lg:items-stretch">
        <div className="relative isolate overflow-hidden rounded-[calc(var(--radius-lg)*1.1)] px-7 py-10 text-white shadow-[var(--shadow-soft)] sm:px-10 lg:min-h-[500px] lg:px-12 lg:py-14">
          <img src="/img/mountains.jpg" alt="Paisaje de montaña en Ecuador" className="absolute inset-0 -z-20 size-full object-cover" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(110deg,rgba(15,42,32,0.96),rgba(15,42,32,0.68)_58%,rgba(15,42,32,0.28))]" />
          <Chip>{hero.eyebrow}</Chip>
          <h1 className="mt-6 max-w-3xl text-5xl font-extrabold tracking-[-0.05em] lg:text-6xl">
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
            <Button type="button" className="bg-white text-[var(--color-brand-forest)] hover:bg-[var(--color-brand-sand)]">{hero.primaryActionLabel}<ArrowRight aria-hidden="true" size={17} /></Button>
            <Button type="button" variant="ghost" className="text-white hover:bg-white/10">
              {hero.secondaryActionLabel}
            </Button>
          </div>

          <p className="mt-4 max-w-xl text-sm leading-7 text-white/75">{hero.helperText}</p>
        </div>

        <aside className="rounded-[calc(var(--radius-lg)*1.1)] border border-[var(--color-border-subtle)] bg-white p-7 shadow-[var(--shadow-soft)] lg:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-brand-moss)]">
            Canales de atención
          </p>
          <div className="mt-6 space-y-4">
            {channels.map((channel, index) => (
              <article
                key={channel.title}
                className="rounded-[var(--radius-md)] bg-[var(--color-surface-muted)] px-5 py-4"
              >
                <div className="flex items-center gap-2 text-sm font-semibold text-[var(--color-brand-forest)]">{index === 0 ? <MessageCircle aria-hidden="true" size={17} /> : index === 1 ? <Mail aria-hidden="true" size={17} /> : <Users aria-hidden="true" size={17} />}<span>{channel.title}</span></div>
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
