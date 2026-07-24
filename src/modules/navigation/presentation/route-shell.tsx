"use client";

import Link from "next/link";

import type { AppServices, PublicRoute } from "@/app/bootstrap/createAppServices";
import { Container } from "@/shared/ui/container";
import { FavoritesTrigger } from "./favorites-trigger";
import { Scale } from "lucide-react";
import { useComparison } from "@/modules/properties/presentation/comparison-context";

type RouteShellProps = {
  shell: AppServices["shell"];
  activeHref: PublicRoute["href"];
  children: React.ReactNode;
};

export function RouteShell({ shell, activeHref, children }: RouteShellProps) {
  const { selectedProperties } = useComparison();
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-surface-base)]">
      <header className="sticky top-0 z-30 border-b border-[var(--color-border-subtle)] bg-white/95 backdrop-blur-sm">
        <Container className="grid grid-cols-[1fr_auto_1fr] items-center gap-4 py-3">
          <Link href="/" className="justify-self-start text-xl font-extrabold tracking-[-0.04em] text-[var(--color-brand-forest)]">
            Urbaterra
          </Link>

          <nav aria-label="Navegación principal" className="flex items-center justify-center gap-5">
            {[
              { href: "/", label: "Home" },
              { href: "/properties", label: "Propiedades" },
            ].map((route) => {
              const isActive = route.href === activeHref;

              return (
                <Link
                  key={route.href}
                  href={route.href}
                  aria-current={isActive ? "page" : undefined}
                  className={isActive ? "border-b-2 border-[var(--color-brand-forest)] pb-1 text-sm font-semibold text-[var(--color-brand-forest)]" : "pb-1 text-sm font-medium text-[var(--color-ink-secondary)] transition-colors hover:text-[var(--color-brand-forest)]"}
                >
                  {route.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center justify-self-end gap-1">
            <FavoritesTrigger />
            <Link
              href="/collate"
              aria-label={`Comparar propiedades${selectedProperties.length ? `, ${selectedProperties.length} seleccionadas` : ""}`}
              title="Comparar propiedades"
              className="relative flex h-9 w-9 items-center justify-center rounded-full text-[var(--color-brand-forest)] transition-colors hover:bg-[var(--color-surface-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-moss)]"
            >
              <Scale aria-hidden="true" size={22} strokeWidth={1.7} />
              {selectedProperties.length ? <span aria-hidden="true" className="absolute -right-1 -top-1 min-w-4 rounded-full bg-[var(--color-brand-moss)] px-1 text-[10px] font-bold leading-4 text-white">{selectedProperties.length}</span> : null}
            </Link>
            <Link
              href="/contact"
              aria-label="Contacto"
              className="flex h-9 w-9 items-center justify-center rounded-full text-[var(--color-brand-forest)] transition-colors hover:bg-[var(--color-surface-muted)]"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
              </svg>
            </Link>
          </div>
        </Container>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-[var(--color-border-subtle)] bg-white text-[var(--color-ink-primary)]">
        <Container className="py-14 sm:py-16">
          <div className="grid gap-12 xl:grid-cols-[minmax(15rem,1.2fr)_repeat(3,minmax(8rem,1fr))_minmax(13rem,1fr)] xl:gap-8">
            <div>
              <Link href="/" className="inline-flex items-center gap-3 text-2xl font-extrabold tracking-[-0.04em] text-[var(--color-brand-forest)]">
                <svg aria-hidden="true" viewBox="0 0 40 40" className="h-10 w-10 rounded-full bg-[var(--color-brand-forest)] p-2 text-white">
                  <path fill="currentColor" d="M20 5c-7.2 0-13 5.8-13 13 0 9.8 13 17 13 17s13-7.2 13-17C33 10.8 27.2 5 20 5Zm0 19a6 6 0 1 1 0-12 6 6 0 0 1 0 12Z" />
                </svg>
                <span>Urbaterra</span>
              </Link>
              <p className="mt-5 max-w-xs text-sm leading-7 text-[var(--color-ink-secondary)]">{shell.footerMessage}</p>
            </div>

            {shell.footerColumns.map((column) => (
              <section key={column.title} aria-label={column.title}>
                <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-brand-forest)]">{column.title}</h2>
                <ul className="mt-5 space-y-3 text-sm text-[var(--color-ink-secondary)]">
                  {column.items.map((item) => {
                    const route = shell.publicRoutes.find((publicRoute) => publicRoute.label === item);

                    return (
                      <li key={item}>
                        {route ? (
                          <Link href={route.href} className="transition-colors hover:text-[var(--color-brand-forest)] hover:underline">
                            {item}
                          </Link>
                        ) : (
                          <span>{item}</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}

            <div className="space-y-8">
              <section aria-label="Síguenos">
                <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-brand-forest)]">Síguenos</h2>
                <div className="mt-5 flex gap-3">
                  <a href="https://www.facebook.com" aria-label="Facebook" className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border-subtle)] text-[var(--color-brand-forest)] transition-colors hover:bg-[var(--color-surface-muted)]">
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current"><path d="M13.7 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V4a22 22 0 0 0-2.4-.1c-2.4 0-4 1.5-4 4.1V10H8v3h2.6v8h3.1Z" /></svg>
                  </a>
                  <a href="https://www.instagram.com" aria-label="Instagram" className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border-subtle)] text-[var(--color-brand-forest)] transition-colors hover:bg-[var(--color-surface-muted)]">
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.8"><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.7" r=".8" fill="currentColor" stroke="none" /></svg>
                  </a>
                  <a href="https://www.youtube.com" aria-label="YouTube" className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border-subtle)] text-[var(--color-brand-forest)] transition-colors hover:bg-[var(--color-surface-muted)]">
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 fill-current"><path d="M21 8.1a2.9 2.9 0 0 0-2-2C17.2 5.6 12 5.6 12 5.6s-5.2 0-7 .5a2.9 2.9 0 0 0-2 2A30 30 0 0 0 2.5 12 30 30 0 0 0 3 15.9a2.9 2.9 0 0 0 2 2c1.8.5 7 .5 7 .5s5.2 0 7-.5a2.9 2.9 0 0 0 2-2 30 30 0 0 0 .5-3.9 30 30 0 0 0-.5-3.9ZM10 15.2V8.8l5.5 3.2-5.5 3.2Z" /></svg>
                  </a>
                </div>
              </section>

              <section aria-label="Apps">
                <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-brand-forest)]">Energizado por:</h2>
                <img src="/img/logo.png" alt="Vimcore" className="mt-4 h-20 ml-10 w-auto object-contain" />
              </section>
            </div>
          </div>
        </Container>

        <div className="border-t border-[var(--color-border-subtle)] bg-[var(--color-surface-muted)]">
          <Container className="flex flex-col gap-3 py-5 text-xs text-[var(--color-ink-secondary)] sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Grupo Urbaterra</p>
            <div className="flex gap-5">
              <a href="#terminos" className="transition-colors hover:text-[var(--color-brand-forest)]">Términos y condiciones</a>
              <a href="#privacidad" className="transition-colors hover:text-[var(--color-brand-forest)]">Privacidad</a>
            </div>
          </Container>
        </div>
      </footer>
    </div>
  );
}
