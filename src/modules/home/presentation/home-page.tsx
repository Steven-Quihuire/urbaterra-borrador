import type { AppServices } from "@/app/bootstrap/createAppServices";
import { RouteShell } from "@/modules/navigation";
import { Button } from "@/shared/ui/button";
import { Chip } from "@/shared/ui/chip";
import { Container } from "@/shared/ui/container";
import { Input } from "@/shared/ui/input";

type HomePageProps = {
  shell: AppServices["shell"];
};

const operationTabs = ["Comprar", "Alquilar", "Proyectos"];
const propertyTypes = [
  "Departamentos",
  "Casas",
  "Suites",
  "Terrenos",
  "Oficinas",
  "Locales",
  "Todos",
];
const cityBands = ["Quito", "Guayaquil", "Cumbayá", "Tumbaco", "Cuenca", "Manta", "Samborondón", "Daule"];
const provinceBands = ["Pichincha", "Guayas", "Azuay", "Manabí", "Santa Elena", "Imbabura"];
const quickActions = [
  {
    title: "Inventario residencial",
    copy: "Explora zonas activas con señales de precio, absorción y ticket promedio en Ecuador.",
  },
  {
    title: "Suelo para proyectos",
    copy: "Detecta lotes, plusvalía potencial y oportunidades mixtas para desarrollo.",
  },
  {
    title: "Activos con renta",
    copy: "Compara oficinas, locales y multifamily con foco en flujo mensual en USD.",
  },
];
const marketCollections = [
  {
    title: "Quito urbano",
    links: ["La Carolina", "Cumbayá", "Tumbaco", "Puembo"],
  },
  {
    title: "Costa estratégica",
    links: ["Samborondón", "Vía a la Costa", "Puerto Santa Ana", "Manta"],
  },
  {
    title: "Inversión regional",
    links: ["Cuenca", "Daule", "Ambato", "Santa Elena"],
  },
];
const trustCards = [
  "Búsqueda guiada por etapas: residencia, inversión o construcción.",
  "Curaduría de oportunidades con señales de demanda y contexto local.",
  "Ecosistema conectado para crédito, obra y acompañamiento comercial.",
  "Operación pensada para corredores, constructoras y compradores finales.",
];
const editorialCards = [
  {
    eyebrow: "Radar Urbaterra",
    title: "Ciudades con mayor dinamismo residencial",
    copy: "Seguimiento visual de Quito, Samborondón, Cuenca y Manta para detectar ventanas de entrada.",
  },
  {
    eyebrow: "Guía práctica",
    title: "Qué revisar antes de separar una propiedad",
    copy: "Checklist corto para validar ubicación, carga documental y forma de pago sin fricción.",
  },
  {
    eyebrow: "Constructoras",
    title: "Cómo lanzar un proyecto con mejor señal comercial",
    copy: "Teasers de preventa, narrativa de valor y conexión temprana con demanda calificada.",
  },
];
const ecosystemTeasers = [
  {
    name: "Atlas",
    copy: "Lecturas territoriales para decidir dónde abrir inventario o lanzar un proyecto.",
  },
  {
    name: "Orbit",
    copy: "Seguimiento comercial liviano para no perder contactos entre visita y cierre.",
  },
  {
    name: "Habita+",
    copy: "Experiencias postventa y acompañamiento para ocupación, renta o administración.",
  },
];

export function HomePage({ shell }: HomePageProps) {
  return (
    <RouteShell shell={shell} activeHref="/">
      <section className="overflow-hidden border-b border-[var(--color-border-subtle)] bg-[linear-gradient(180deg,#f8f6f2_0%,#efe7d7_52%,#f8f6f2_100%)]">
        <Container className="grid gap-12 py-14 lg:grid-cols-[minmax(0,1.1fr)_420px] lg:items-center lg:py-20">
          <div>
            <Chip>PropTech para Ecuador</Chip>
            <h1 className="mt-6 max-w-3xl text-5xl font-extrabold tracking-[-0.05em] text-[var(--color-brand-forest)] lg:text-7xl">
              Encuentra oportunidades inmobiliarias con una lectura más completa del mercado.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--color-ink-secondary)]">
              Urbaterra toma la lógica visual de un portal líder y la convierte en una puerta de entrada
              para compra, renta, proyectos, crédito y construcción en Ecuador.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {operationTabs.map((tab, index) => (
                <button
                  key={tab}
                  type="button"
                  aria-pressed={index === 0}
                  className={index === 0 ? "rounded-full bg-[var(--color-brand-forest)] px-5 py-3 text-sm font-semibold text-white" : "rounded-full border border-[var(--color-border-subtle)] bg-white px-5 py-3 text-sm font-semibold text-[var(--color-brand-forest)]"}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div
              className="mt-8 rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-white p-4 shadow-[var(--shadow-soft)]"
              role="search"
              aria-label="Búsqueda visual del hero"
            >
              <div className="grid gap-3 lg:grid-cols-[minmax(0,1.2fr)_220px_220px_170px]">
                <Input aria-label="Buscar por zona o proyecto" placeholder="Busca por ciudad, sector, proyecto o inversión" />
                <Input aria-label="Operación" placeholder="Operación" defaultValue="Comprar" readOnly />
                <Input aria-label="Tipo de inmueble" placeholder="Tipo de inmueble" defaultValue="Departamento" readOnly />
                <Button type="button" aria-describedby="hero-search-help" disabled>
                  {shell.searchActionLabel}
                </Button>
              </div>
              <p id="hero-search-help" className="mt-3 text-xs text-[var(--color-ink-secondary)]">
                La búsqueda del hero es visual en esta slice: todavía no aplica filtros ni navega a
                resultados.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {propertyTypes.map((type) => (
                  <span
                    key={type}
                    className="rounded-full bg-[var(--color-surface-muted)] px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-brand-forest)]"
                  >
                    {type}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <aside className="rounded-[calc(var(--radius-lg)*1.2)] border border-[var(--color-border-subtle)] bg-[var(--color-brand-forest)] p-8 text-white shadow-[var(--shadow-soft)]">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/70">Lectura rápida del mercado</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <article className="rounded-[var(--radius-md)] bg-white/10 p-5">
                <p className="text-3xl font-extrabold">+240</p>
                <p className="mt-2 text-sm text-white/74">zonas observadas entre vivienda, suelo y activos comerciales.</p>
              </article>
              <article className="rounded-[var(--radius-md)] bg-white/10 p-5">
                <p className="text-3xl font-extrabold">USD</p>
                <p className="mt-2 text-sm text-white/74">referencias pensadas para inversión y compra local.</p>
              </article>
              <article className="rounded-[var(--radius-md)] bg-white/10 p-5 sm:col-span-2">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/70">Rutas activas</p>
                <p className="mt-3 text-lg font-semibold">Residencial, desarrollos y activos que preparan crédito o construcción.</p>
              </article>
            </div>
          </aside>
        </Container>
      </section>

      <section className="border-b border-[var(--color-border-subtle)] bg-white py-8">
        <Container className="space-y-5">
          <div className="flex flex-wrap gap-3">
            {cityBands.map((city) => (
              <span key={city} className="rounded-full border border-[var(--color-border-subtle)] px-4 py-2 text-sm font-semibold text-[var(--color-brand-forest)]">
                {city}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            {provinceBands.map((province) => (
              <span key={province} className="rounded-full bg-[var(--color-surface-muted)] px-4 py-2 text-sm text-[var(--color-ink-secondary)]">
                {province}
              </span>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-20">
        <Container className="grid gap-6 lg:grid-cols-3">
          {quickActions.map((action) => (
            <article key={action.title} className="rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-white p-8 shadow-[var(--shadow-outline)]">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-brand-moss)]">Explorar</p>
              <h2 className="mt-4 text-2xl font-bold text-[var(--color-brand-forest)]">{action.title}</h2>
              <p className="mt-4 text-sm leading-7 text-[var(--color-ink-secondary)]">{action.copy}</p>
            </article>
          ))}
        </Container>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <Container>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Chip>Topologías del mercado</Chip>
              <h2 className="mt-5 text-4xl font-extrabold tracking-[-0.04em] text-[var(--color-brand-forest)]">
                Colecciones para entrar por ciudad, corredor o tipo de oportunidad.
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-[var(--color-ink-secondary)]">
              La estructura sigue la lógica de exploración de un gran portal, pero la narrativa cambia:
              Urbaterra conecta inventario con financiamiento, obra y acompañamiento comercial.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {marketCollections.map((collection) => (
              <article key={collection.title} className="rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-base)] p-8 shadow-[var(--shadow-outline)]">
                <h3 className="text-2xl font-bold text-[var(--color-brand-forest)]">{collection.title}</h3>
                <ul className="mt-6 space-y-3 text-sm text-[var(--color-ink-primary)]">
                  {collection.links.map((link) => (
                    <li key={link} className="rounded-[var(--radius-sm)] bg-white px-4 py-3">{link}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-20">
        <Container className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_420px]">
          <div className="rounded-[var(--radius-lg)] bg-[var(--color-brand-forest)] p-8 text-white shadow-[var(--shadow-soft)] lg:p-10">
            <Chip className="bg-white/12 text-white">NEXUS créditos</Chip>
            <h2 className="mt-5 text-4xl font-extrabold tracking-[-0.04em]">Prepara tu compra con una ruta financiera más clara.</h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-white/78">
              NEXUS aparece como teaser para precalificación, simulación y acompañamiento. En esta slice
              no hay integración real: solo mostramos cómo Urbaterra conectará hallazgo de propiedad con
              una conversación financiera mejor guiada.
            </p>
            <Button className="mt-8" variant="secondary" type="button">
              Próximamente: ruta de crédito NEXUS
            </Button>
          </div>

          <div className="rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-white p-8 shadow-[var(--shadow-outline)]">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-brand-moss)]">Te acompañamos</p>
            <ul className="mt-6 space-y-4 text-sm leading-7 text-[var(--color-ink-secondary)]">
              {trustCards.map((card) => (
                <li key={card} className="rounded-[var(--radius-md)] bg-[var(--color-surface-muted)] px-4 py-4 text-[var(--color-ink-primary)]">
                  {card}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <Container className="grid gap-6 lg:grid-cols-[360px_minmax(0,1fr)]">
          <div className="rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-base)] p-8 shadow-[var(--shadow-outline)]">
            <Chip>IDEC construcción</Chip>
            <h2 className="mt-5 text-3xl font-extrabold tracking-[-0.04em] text-[var(--color-brand-forest)]">
              Desde el lote hasta la obra, con señal comercial desde el día uno.
            </h2>
            <p className="mt-5 text-sm leading-7 text-[var(--color-ink-secondary)]">
              IDEC se presenta como el brazo constructor del ecosistema. Por ahora es un módulo teaser:
              marca cómo Urbaterra podrá enlazar tierra, preventa y ejecución sin prometer una operación
              activa en esta versión.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {editorialCards.map((card) => (
              <article key={card.title} className="rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-white p-8 shadow-[var(--shadow-outline)]">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-brand-moss)]">{card.eyebrow}</p>
                <h3 className="mt-4 text-2xl font-bold text-[var(--color-brand-forest)]">{card.title}</h3>
                <p className="mt-4 text-sm leading-7 text-[var(--color-ink-secondary)]">{card.copy}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 lg:py-20">
        <Container>
          <div className="rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[linear-gradient(135deg,#313a1f_0%,#495636_48%,#c8b273_100%)] p-8 text-white shadow-[var(--shadow-soft)] lg:p-10">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-white/70">Otros nodos del ecosistema</p>
                <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.04em]">Promesas visuales, no integraciones reales.</h2>
              </div>
              <p className="max-w-2xl text-sm leading-7 text-white/78">
                Atlas, Orbit y Habita+ aparecen como marketing modules para anticipar la visión completa de
                Urbaterra sin simular herramientas ya disponibles.
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {ecosystemTeasers.map((teaser) => (
                <article key={teaser.name} className="rounded-[var(--radius-lg)] border border-white/18 bg-white/10 p-6 backdrop-blur-sm">
                  <p className="text-lg font-bold">{teaser.name}</p>
                  <p className="mt-3 text-sm leading-7 text-white/78">{teaser.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </RouteShell>
  );
}
