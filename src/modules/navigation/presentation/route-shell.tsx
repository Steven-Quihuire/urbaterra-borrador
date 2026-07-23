import Link from "next/link";

import type { AppServices, PublicRoute } from "@/app/bootstrap/createAppServices";
import { Button } from "@/shared/ui/button";
import { Container } from "@/shared/ui/container";
import { Input } from "@/shared/ui/input";

type RouteShellProps = {
  shell: AppServices["shell"];
  activeHref: PublicRoute["href"];
  children: React.ReactNode;
};

export function RouteShell({ shell, activeHref, children }: RouteShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-surface-base)]">
      <header className="sticky top-0 z-30 border-b border-[var(--color-border-subtle)] bg-white/95 backdrop-blur-sm">
        <Container className="flex flex-col gap-5 py-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-col gap-1">
            <Link href="/" className="text-2xl font-extrabold tracking-[-0.04em] text-[var(--color-brand-forest)]">
              Urbaterra
            </Link>
            <p className="text-sm text-[var(--color-ink-secondary)]">{shell.tagline}</p>
          </div>

          <nav aria-label="Navegación principal" className="flex flex-wrap items-center gap-2">
            {shell.publicRoutes.map((route) => {
              const isActive = route.href === activeHref;

              return (
                <Link
                  key={route.href}
                  href={route.href}
                  aria-current={isActive ? "page" : undefined}
                  className={isActive ? "rounded-full bg-[var(--color-brand-forest)] px-4 py-2 text-sm font-semibold text-white shadow-[var(--shadow-outline)]" : "rounded-full px-4 py-2 text-sm font-semibold text-[var(--color-brand-forest)] transition-colors hover:bg-[var(--color-surface-muted)]"}
                >
                  {route.label}
                </Link>
              );
            })}
          </nav>

          <div className="w-full max-w-3xl rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-base)] p-3 shadow-[var(--shadow-outline)]">
            <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_220px_180px]" role="search" aria-label="Búsqueda global decorativa">
              <Input aria-label="Buscar por ciudad, sector o proyecto" placeholder={shell.searchPlaceholder} />
              <Input aria-label="Tipo de propiedad" placeholder={shell.searchTypePlaceholder} />
              <Button type="button" aria-describedby="navbar-search-help" disabled>
                {shell.searchActionLabel}
              </Button>
            </div>
            <p id="navbar-search-help" className="mt-2 text-xs text-[var(--color-ink-secondary)]">
              {shell.searchHelperText}
            </p>
          </div>
        </Container>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-[var(--color-border-subtle)] bg-[var(--color-brand-forest)] text-white">
        <Container className="grid gap-10 py-14 lg:grid-cols-[1.4fr_repeat(3,minmax(0,1fr))]">
          <div>
            <p className="text-2xl font-extrabold tracking-[-0.04em]">Urbaterra</p>
            <p className="mt-4 max-w-sm text-sm leading-7 text-white/72">{shell.footerMessage}</p>
          </div>

          {shell.footerColumns.map((column) => (
            <section key={column.title} aria-label={column.title}>
              <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-white/72">{column.title}</h2>
              <ul className="mt-4 space-y-3 text-sm text-white/88">
                {column.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ))}
        </Container>
      </footer>
    </div>
  );
}
