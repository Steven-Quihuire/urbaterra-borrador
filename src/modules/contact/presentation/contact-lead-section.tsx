import type { AppServices } from "@/app/bootstrap/createAppServices";
import { Button } from "@/shared/ui/button";
import { Container } from "@/shared/ui/container";
import { Input } from "@/shared/ui/input";

type ContactLeadSectionProps = {
  leadForm: AppServices["contact"]["leadForm"];
  offices: AppServices["contact"]["offices"];
};

export function ContactLeadSection({ leadForm, offices }: ContactLeadSectionProps) {
  return (
    <section className="py-16 lg:py-20">
      <Container className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-white p-8 shadow-[var(--shadow-soft)] lg:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-brand-moss)]">
            Lead capture visual
          </p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.04em] text-[var(--color-brand-forest)]">
            {leadForm.title}
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--color-ink-secondary)]">
            {leadForm.description}
          </p>

          <form className="mt-8 grid gap-4 md:grid-cols-2" data-testid="contact-lead-form">
            <label className="block text-sm font-medium text-[var(--color-brand-forest)]">
              Nombre completo
              <Input className="mt-2" placeholder="Ej. Andrea Paredes" />
            </label>
            <label className="block text-sm font-medium text-[var(--color-brand-forest)]">
              Correo electrónico
              <Input className="mt-2" type="email" placeholder="nombre@empresa.com" />
            </label>
            <label className="block text-sm font-medium text-[var(--color-brand-forest)]">
              Teléfono
              <Input className="mt-2" type="tel" placeholder="+593 99 000 0000" />
            </label>
            <label className="block text-sm font-medium text-[var(--color-brand-forest)]">
              Necesidad principal
              <Input className="mt-2" placeholder="Compra, venta, crédito, proyecto o construcción" />
            </label>
            <label className="block text-sm font-medium text-[var(--color-brand-forest)] md:col-span-2">
              Cuéntanos el contexto
              <textarea
                className="mt-2 min-h-32 w-full rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-white px-4 py-3 text-sm text-[var(--color-ink-primary)] shadow-[var(--shadow-outline)] outline-none placeholder:text-[var(--color-ink-secondary)] focus:border-[var(--color-brand-moss)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--color-brand-moss)_18%,white)]"
                placeholder="Ej. Busco una propiedad para renta corta en Quito o quiero estructurar la preventa de un proyecto."
              />
            </label>
            <div className="md:col-span-2 flex flex-wrap items-center gap-3">
              <Button type="button">{leadForm.primaryActionLabel}</Button>
              <Button type="button" variant="secondary">
                {leadForm.secondaryActionLabel}
              </Button>
            </div>
          </form>

          <p className="mt-4 text-xs leading-6 text-[var(--color-ink-secondary)]">{leadForm.disclaimer}</p>
        </div>

        <aside className="rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-brand-forest)] p-8 text-white shadow-[var(--shadow-soft)]">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/72">Cobertura comercial</p>
          <div className="mt-6 space-y-5">
            {offices.map((office) => (
              <article key={office.city} className="rounded-[var(--radius-md)] bg-white/10 px-5 py-4">
                <p className="text-lg font-bold">{office.city}</p>
                <p className="mt-2 text-sm text-white/80">{office.scope}</p>
                <p className="mt-3 text-sm font-medium text-white">{office.schedule}</p>
              </article>
            ))}
          </div>
        </aside>
      </Container>
    </section>
  );
}
