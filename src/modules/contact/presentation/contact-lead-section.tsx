"use client";

import { type FormEvent, useState } from "react";
import type { AppServices } from "@/app/bootstrap/createAppServices";
import { Button } from "@/shared/ui/button";
import { Container } from "@/shared/ui/container";
import { Input } from "@/shared/ui/input";
import { Mail, MessageCircle, Phone, Users } from "lucide-react";

type ContactLeadSectionProps = {
  hero: AppServices["contact"]["hero"];
  leadForm: AppServices["contact"]["leadForm"];
  channels: AppServices["contact"]["channels"];
  offices: AppServices["contact"]["offices"];
};

type FieldName = "firstName" | "lastName" | "email" | "phone" | "need" | "city" | "context";
type FormValues = Record<FieldName, string>;
type FormErrors = Partial<Record<FieldName, string>>;
type TouchedFields = Record<FieldName, boolean>;

const initialValues: FormValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  need: "",
  city: "",
  context: "",
};

const initialTouched: TouchedFields = {
  firstName: false,
  lastName: false,
  email: false,
  phone: false,
  need: false,
  city: false,
  context: false,
};

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneDigits = values.phone.replace(/\D/g, "");

  if (!values.firstName.trim()) errors.firstName = "Ingresá tu nombre.";
  if (!values.email.trim()) errors.email = "Ingresá tu correo electrónico.";
  else if (!emailPattern.test(values.email.trim())) errors.email = "Ingresá un correo electrónico válido.";
  if (values.phone.trim() && (phoneDigits.length < 7 || phoneDigits.length > 15)) errors.phone = "Ingresá un teléfono válido.";
  if (!values.need.trim()) errors.need = "Contanos cómo podemos ayudarte.";
  if (!values.context.trim()) errors.context = "Contanos un poco más sobre tu contexto.";

  return errors;
}

function errorId(field: FieldName) {
  return `contact-${field}-error`;
}

export function ContactLeadSection({ hero, leadForm, channels, offices }: ContactLeadSectionProps) {
  const [submitted, setSubmitted] = useState(false);
  const [values, setValues] = useState<FormValues>(initialValues);
  const [touched, setTouched] = useState<TouchedFields>(initialTouched);
  const errors = validate(values);
  const isValid = Object.keys(errors).length === 0;

  function updateField(field: FieldName, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setTouched((current) => ({ ...current, [field]: true }));
  }

  function fieldProps(field: FieldName) {
    const hasError = touched[field] && Boolean(errors[field]);
    return {
      "aria-invalid": hasError,
      "aria-describedby": hasError ? errorId(field) : undefined,
      onBlur: () => setTouched((current) => ({ ...current, [field]: true })),
    };
  }

  function renderError(field: FieldName) {
    if (!touched[field] || !errors[field]) return null;
    return <p id={errorId(field)} role="alert" className="mt-2 text-xs font-medium text-red-700">{errors[field]}</p>;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTouched({ firstName: true, lastName: true, email: true, phone: true, need: true, city: true, context: true });
    if (isValid) setSubmitted(true);
  }

  return (
    <section className="bg-white py-14 sm:py-20 lg:py-28">
      <Container className="grid gap-16 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-24">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-brand-moss)]">CONTACTO</p>
          <h1 className="mt-5 max-w-3xl text-4xl font-extrabold tracking-[-0.05em] text-[var(--color-brand-forest)] sm:text-5xl lg:text-6xl">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--color-ink-secondary)]">{hero.description}</p>

          {submitted ? (
            <div role="status" className="mt-12 border-l-2 border-[var(--color-brand-moss)] bg-[var(--color-surface-muted)] p-6">
              <h2 className="text-xl font-bold text-[var(--color-brand-forest)]">Recibimos tu solicitud.</h2>
              <p className="mt-2 text-sm leading-6 text-[var(--color-ink-secondary)]">Un asesor revisará tu contexto y te contactará dentro de un día hábil. Esta confirmación es parte de la demo y no envía datos fuera de tu navegador.</p>
              <button type="button" onClick={() => setSubmitted(false)} className="mt-4 text-sm font-semibold text-[var(--color-brand-forest)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-moss)]">Enviar otro contexto</button>
            </div>
          ) : (
            <form className="mt-12 grid gap-x-5 gap-y-6 md:grid-cols-2" data-testid="contact-lead-form" onSubmit={handleSubmit} noValidate>
              <label htmlFor="contact-first-name" className="block text-sm font-medium text-[var(--color-brand-forest)]">Nombre<Input id="contact-first-name" className="mt-2" placeholder="Andrea" value={values.firstName} onChange={(event) => updateField("firstName", event.target.value)} required {...fieldProps("firstName")} />{renderError("firstName")}</label>
              <label htmlFor="contact-last-name" className="block text-sm font-medium text-[var(--color-brand-forest)]">Apellido<Input id="contact-last-name" className="mt-2" placeholder="Paredes" value={values.lastName} onChange={(event) => updateField("lastName", event.target.value)} {...fieldProps("lastName")} /></label>
              <label htmlFor="contact-email" className="block text-sm font-medium text-[var(--color-brand-forest)]">Correo electrónico<Input id="contact-email" className="mt-2" type="email" placeholder="nombre@empresa.com" value={values.email} onChange={(event) => updateField("email", event.target.value)} required {...fieldProps("email")} />{renderError("email")}</label>
              <label htmlFor="contact-phone" className="block text-sm font-medium text-[var(--color-brand-forest)]">Teléfono<Input id="contact-phone" className="mt-2" type="tel" placeholder="+593 99 000 0000" value={values.phone} onChange={(event) => updateField("phone", event.target.value)} {...fieldProps("phone")} />{renderError("phone")}</label>
              <label htmlFor="contact-need" className="block text-sm font-medium text-[var(--color-brand-forest)]">¿Cómo podemos ayudarte?<Input id="contact-need" className="mt-2" placeholder="Compra, crédito, proyecto..." value={values.need} onChange={(event) => updateField("need", event.target.value)} required {...fieldProps("need")} />{renderError("need")}</label>
              <label htmlFor="contact-city" className="block text-sm font-medium text-[var(--color-brand-forest)]">Ciudad o región<Input id="contact-city" className="mt-2" placeholder="Quito, Guayaquil..." value={values.city} onChange={(event) => updateField("city", event.target.value)} {...fieldProps("city")} /></label>
               <label htmlFor="contact-context" className="block text-sm font-medium text-[var(--color-brand-forest)] md:col-span-2">Cuéntanos el contexto<textarea id="contact-context" required className="mt-2 min-h-32 w-full resize-none rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-white px-4 py-3 text-sm text-[var(--color-ink-primary)] shadow-[var(--shadow-outline)] outline-none placeholder:text-[var(--color-ink-secondary)] focus:border-[var(--color-brand-moss)] focus:ring-2 focus:ring-[color-mix(in_srgb,var(--color-brand-moss)_18%,white)]" placeholder="Comparte brevemente qué estás buscando o qué proyecto quieres conversar." value={values.context} onChange={(event) => updateField("context", event.target.value)} {...fieldProps("context")} />{renderError("context")}</label>
              <div className="md:col-span-2"><Button type="submit" aria-disabled={!isValid} className={!isValid ? "cursor-not-allowed opacity-60" : undefined}>{leadForm.primaryActionLabel}</Button><p className="mt-4 text-xs leading-6 text-[var(--color-ink-secondary)]">{leadForm.disclaimer}</p></div>
            </form>
          )}
        </div>

        <aside className="self-start border-t border-[var(--color-border-subtle)] pt-6 lg:border-t-0 lg:border-l lg:pl-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-brand-moss)]">Habla con nosotros</p>
          <p className="mt-4 text-sm leading-6 text-[var(--color-ink-secondary)]">Elegí el canal que te resulte más cómodo. Respondemos normalmente dentro de un día hábil.</p>
          <div className="mt-8 space-y-7">
            {channels.map((channel, index) => {
              const Icon = index === 0 ? MessageCircle : index === 1 ? Mail : Users;
              return <div key={channel.title}><div className="flex items-center gap-2 text-sm font-semibold text-[var(--color-brand-forest)]"><Icon aria-hidden="true" size={17} /><span>{channel.title}</span></div><p className="mt-2 text-sm font-bold text-[var(--color-brand-charcoal)]">{channel.value}</p><p className="mt-1 text-sm leading-6 text-[var(--color-ink-secondary)]">{channel.note}</p></div>;
            })}
          </div>
          <div className="mt-10 border-t border-[var(--color-border-subtle)] pt-7">
            <div className="flex items-center gap-2 text-sm font-semibold text-[var(--color-brand-forest)]"><Phone aria-hidden="true" size={17} /><span>Atención comercial</span></div>
            <div className="mt-4 space-y-4">{offices.map((office) => <div key={office.city}><p className="text-sm font-semibold text-[var(--color-brand-charcoal)]">{office.city}</p><p className="mt-1 text-xs leading-5 text-[var(--color-ink-secondary)]">{office.schedule}</p></div>)}</div>
          </div>
        </aside>
      </Container>
    </section>
  );
}
