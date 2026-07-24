"use client";

import { useRef, useState } from "react";
import type { AppServices } from "@/app/bootstrap/createAppServices";
import { RouteShell } from "@/modules/navigation";
import { Button } from "@/shared/ui/button";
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
    icon: "home",
  },
  {
    title: "Suelo para proyectos",
    copy: "Detecta lotes, plusvalía potencial y oportunidades mixtas para desarrollo.",
    icon: "map",
  },
  {
    title: "Activos con renta",
    copy: "Compara oficinas, locales y multifamily con foco en flujo mensual en USD.",
    icon: "building",
  },
];
const propertyListings = [
  {
    type: "Departamento",
    status: "Venta",
    price: "$185.000",
    location: "La Carolina, Quito",
    area: "92 m²",
    rooms: "2 hab.",
    imagePosition: "center",
    imageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "Casa",
    status: "Venta",
    price: "$320.000",
    location: "Cumbayá, Quito",
    area: "210 m²",
    rooms: "3 hab.",
    imagePosition: "70% center",
    imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "Suite",
    status: "Alquiler",
    price: "$850 / mes",
    location: "Puerto Santa Ana, Guayaquil",
    area: "58 m²",
    rooms: "1 hab.",
    imagePosition: "30% center",
    imageUrl: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "Proyecto",
    status: "Preventa",
    price: "Desde $145.000",
    location: "Tumbaco, Quito",
    area: "78 m²",
    rooms: "2 hab.",
    imagePosition: "center 35%",
    imageUrl: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "Casa",
    status: "Venta",
    price: "$410.000",
    location: "Samborondón, Guayas",
    area: "245 m²",
    rooms: "4 hab.",
    imagePosition: "center",
    imageUrl: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "Departamento",
    status: "Venta",
    price: "$228.000",
    location: "El Batán, Quito",
    area: "105 m²",
    rooms: "3 hab.",
    imagePosition: "center",
    imageUrl: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
  },
  {
    type: "Terreno",
    status: "Venta",
    price: "$96.000",
    location: "Manta, Manabí",
    area: "480 m²",
    rooms: "",
    imagePosition: "center",
    imageUrl: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80",
  },
];
const benefits = [
  {
    title: "Búsqueda clara y rápida",
    copy: "Pensamos nuestros filtros y mapas para simplificar tu experiencia en nuestro portal.",
    icon: "search",
  },
  {
    title: "Tienes tu propia sección",
    copy: "Accede de forma fácil y segura a los avisos contactados, favoritos, las notas que creaste y más.",
    icon: "user",
  },
  {
    title: "Variedad de anunciantes",
    copy: "Inmobiliarias y dueños directos de todo el país ofrecen las mejores opciones de inmuebles para ti.",
    icon: "buildings",
  },
  {
    title: "¡Somos Plusvalía!",
    copy: "12 años en el mercado y 1.2 millones de avisos publicados nos respaldan en la búsqueda de tu hogar.",
    icon: "badge",
  },
];
const editorialCards = [
  {
    eyebrow: "Radar Urbaterra",
    title: "Ciudades con mayor dinamismo residencial",
    copy: "Seguimiento visual de Quito, Samborondón, Cuenca y Manta para detectar ventanas de entrada.",
    category: "Mercado",
    readTime: "5 min de lectura",
    imageUrl: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Vista urbana de una ciudad con edificios y calles arboladas",
  },
  {
    eyebrow: "Guía práctica",
    title: "Qué revisar antes de separar una propiedad",
    copy: "Checklist corto para validar ubicación, carga documental y forma de pago sin fricción.",
    category: "Guías",
    readTime: "4 min de lectura",
    imageUrl: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Llaves sobre documentos de una propiedad",
  },
  {
    eyebrow: "Constructoras",
    title: "Cómo lanzar un proyecto con mejor señal comercial",
    copy: "Teasers de preventa, narrativa de valor y conexión temprana con demanda calificada.",
    category: "Proyectos",
    readTime: "6 min de lectura",
    imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    imageAlt: "Fachada contemporánea de un edificio de oficinas",
  },
];
const editorialArticles = [
  {
    category: "Mercado inmobiliario",
    readTime: "4 min de lectura",
    title: "Urbaterra: guía para leer mejor el mercado",
    copy: "Aprende a comparar precio, demanda, ubicación y señales de oportunidad para tomar decisiones inmobiliarias con más contexto.",
  },
  {
    category: "Crédito",
    readTime: "8 min de lectura",
    title: "Qué considerar antes de financiar una propiedad",
    copy: "Conoce los requisitos, las tasas y la planificación que necesitas revisar antes de comprometerte con el financiamiento de una propiedad.",
  },
  {
    category: "Actualidad y prensa",
    readTime: "4 min de lectura",
    title: "Cómo se transforma el mercado inmobiliario en Ecuador",
    copy: "Una mirada a los cambios y oportunidades que aparecen en Quito, Guayaquil, Cuenca y las ciudades de la costa.",
  },
  {
    category: "Inversión",
    readTime: "4 min de lectura",
    title: "Ventajas de invertir en zonas con crecimiento",
    copy: "Descubre cómo la seguridad, la demanda, los servicios y la planificación urbana pueden sostener el valor a largo plazo.",
  },
];
const ecosystemTeasers = [
  {
    name: "Atlas",
    context: "Lectura territorial",
    copy: "Lecturas territoriales para decidir dónde abrir inventario o lanzar un proyecto con mejor contexto.",
  },
  {
    name: "Orbit",
    context: "Seguimiento comercial",
    copy: "Seguimiento comercial liviano para no perder contactos entre la visita y el cierre.",
  },
  {
    name: "Habita+",
    context: "Acompañamiento postventa",
    copy: "Experiencias postventa y acompañamiento para ocupación, renta o administración.",
  },
  {
    name: "Red Urbaterra",
    context: "Red de oportunidades",
    copy: "Una red de personas, proyectos y señales que convierte cada decisión en un siguiente paso más claro.",
  },
];

export function HomePage({ shell }: HomePageProps) {
  const propertyCarouselRef = useRef<HTMLDivElement>(null);
  const [showPreviousProperty, setShowPreviousProperty] = useState(false);
  const [selectedEcosystem, setSelectedEcosystem] = useState(0);

  function scrollPropertyCarousel(offset: number) {
    propertyCarouselRef.current?.scrollBy({ left: offset, behavior: "smooth" });
  }

  return (
    <RouteShell shell={shell} activeHref="/">
      <section className="overflow-hidden border-b border-[var(--color-border-subtle)] bg-[linear-gradient(180deg,#f8f6f2_0%,#efe7d7_52%,#f8f6f2_100%)]">
        <Container className="grid gap-12 relative py-14 lg:py-20">

          <div className="z-10">
            <h1 className="mt-6 text-5xl font-extrabold tracking-[-0.05em] text-[var(--color-brand-forest)] lg:text-7xl">
              Encuentra oportunidades inmobiliarias con una lectura más completa del mercado.
            </h1>
            <div
              className="mt-8 rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-white p-4 shadow-[var(--shadow-soft)]"
              role="search"
              aria-label="Búsqueda visual del hero"
            >
              <div className="flex gap-3 lg:grid-cols-[minmax(0,1.2fr)_220px_220px_170px]">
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
        </Container>
      </section>

      <section className="border-b border-[var(--color-border-subtle)] bg-white py-8">
        <Container className="space-y-5">

          <div className="marquee-track">
            <div className="marquee-content gap-3">
              {[...provinceBands, ...provinceBands, ...provinceBands, ...provinceBands].map((province, i) => (
                <span key={`${province}-${i}`} className="shrink-0 rounded-full bg-[var(--color-surface-muted)] px-4 py-2 text-sm text-[var(--color-ink-secondary)]">
                  {province}
                </span>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-12 lg:py-16">
        <Container className="grid gap-4 lg:grid-cols-3">
          {quickActions.map((action) => (
            <article key={action.title} className="flex items-start gap-4 rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-white p-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-[var(--color-surface-muted)] text-[var(--color-brand-forest)]" aria-hidden="true">
                {action.icon === "home" && (
                  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m3.5 10.5 8.5-7 8.5 7v9a1 1 0 0 1-1 1h-5v-5h-5v5h-5a1 1 0 0 1-1-1v-9Z" />
                  </svg>
                )}
                {action.icon === "map" && (
                  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m9 18-6 3V6l6-3 6 3 6-3v15l-6 3-6-3Z" />
                    <path strokeLinecap="round" d="M9 3v15m6-12v15" />
                  </svg>
                )}
                {action.icon === "building" && (
                  <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 21V5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v16M2 21h20M8 8h2m2 0h2M8 12h2m2 0h2M8 16h2m2 0h2" />
                  </svg>
                )}
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-brand-moss)]">Explorar</p>
                <h2 className="mt-1 text-lg font-bold leading-tight text-[var(--color-brand-forest)]">{action.title}</h2>
                <p className="mt-2 text-sm leading-6 text-[var(--color-ink-secondary)]">{action.copy}</p>
              </div>
            </article>
          ))}
        </Container>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <Container>
          <div className="flex items-end justify-between gap-5">
            <div>
              <h2 className="mt-5 max-w-2xl text-4xl font-extrabold tracking-[-0.04em] text-[var(--color-brand-forest)]">
                Más inmuebles similares a los que viste
              </h2>
            </div>

          </div>

          <div className="relative mt-10 -mx-4 sm:-mx-6 lg:-mx-8">
            <div
              ref={propertyCarouselRef}
              onScroll={(event) => setShowPreviousProperty(event.currentTarget.scrollLeft > 4)}
              className="overflow-x-auto px-4 pb-4 sm:px-6 lg:overflow-hidden lg:px-12"
            >
              <div className="flex w-max gap-5 pr-4 lg:w-full lg:pr-0">
                {propertyListings.map((property) => (
                  <article
                    key={`${property.type}-${property.location}`}
                    className="w-[min(78vw,290px)] shrink-0 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-white shadow-[var(--shadow-outline)] sm:w-[290px] lg:w-[calc((100%-60px)/3)]"
                  >
                    <div className="relative h-48 overflow-hidden bg-[var(--color-surface-muted)]">
                      <img
                        src={property.imageUrl}
                        alt={`Vista de referencia para inmueble en ${property.location}`}
                        className="size-full object-cover transition-transform duration-500 hover:scale-105"
                        style={{ objectPosition: property.imagePosition }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/5" />
                      <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--color-brand-forest)]">
                        {property.status}
                      </span>
                      <button
                        type="button"
                        aria-label={`Guardar inmueble en ${property.location}`}
                        className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full bg-white/90 text-[var(--color-brand-forest)] shadow-sm transition-colors hover:bg-white"
                      >
                        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M20.8 8.8c0 5.4-8.8 10.2-8.8 10.2S3.2 14.2 3.2 8.8A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8.8 2.4Z" />
                        </svg>
                      </button>
                      <p className="absolute bottom-4 left-4 text-lg font-extrabold text-white">{property.price}</p>
                    </div>
                    <div className="p-5">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-brand-moss)]">{property.type}</p>
                      <h3 className="mt-2 truncate text-base font-bold text-[var(--color-brand-forest)]">{property.location}</h3>
                      <div className="mt-4 flex items-center gap-3 text-xs text-[var(--color-ink-secondary)]">
                        {property.area && <span>{property.area}</span>}
                        {property.rooms && (
                          <span className="inline-flex items-center gap-1.5">
                            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.7">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M4 18v-5.5A2.5 2.5 0 0 1 6.5 10h11a2.5 2.5 0 0 1 2.5 2.5V18M4 16h16M7 10V7.5A1.5 1.5 0 0 1 8.5 6h7A1.5 1.5 0 0 1 17 7.5V10M3 18v2m18-2v2" />
                            </svg>
                            {property.rooms}
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <button
              type="button"
              aria-label="Ver inmuebles anteriores"
              onClick={() => scrollPropertyCarousel(-320)}
              className={`${showPreviousProperty ? "flex" : "hidden"} absolute left-4 top-1/2 z-10 size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border-subtle)] bg-white text-[var(--color-brand-forest)] shadow-[var(--shadow-soft)] sm:left-6 lg:left-0 lg:flex`}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path strokeLinecap="round" strokeLinejoin="round" d="m14.5 5-7 7 7 7M8 12h10" /></svg>
            </button>
            <button
              type="button"
              aria-label="Ver más inmuebles"
              onClick={() => scrollPropertyCarousel(320)}
              className="absolute right-4 top-1/2 z-10 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[var(--color-brand-forest)] text-white shadow-[var(--shadow-soft)] sm:right-6 lg:right-0"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8"><path strokeLinecap="round" strokeLinejoin="round" d="m9.5 5 7 7-7 7M6 12h10" /></svg>
            </button>
          </div>
        </Container>
      </section>

      <section className="bg-[var(--color-surface-muted)] py-16 lg:py-20">
        <Container>
          <h2 className="text-center text-4xl font-extrabold tracking-[-0.04em] text-[var(--color-brand-forest)]">
            Te acompañamos en cada paso
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <article key={benefit.title} className="flex h-full items-start gap-4 rounded-[var(--radius-lg)] bg-white p-5 shadow-[var(--shadow-outline)] sm:p-6">
                <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[var(--color-surface-muted)] text-[var(--color-brand-moss)]" aria-hidden="true">
                  {benefit.icon === "search" && <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="10.8" cy="10.8" r="6.3" /><path strokeLinecap="round" d="m15.5 15.5 5 5M7.8 10.8h6M10.8 7.8v6" /></svg>}
                  {benefit.icon === "user" && <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="12" cy="8" r="3.2" /><path strokeLinecap="round" strokeLinejoin="round" d="M5.5 20c.7-3.2 3-5 6.5-5s5.8 1.8 6.5 5M4 4h16v16H4z" /></svg>}
                  {benefit.icon === "buildings" && <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="1.6"><path strokeLinecap="round" strokeLinejoin="round" d="M4 20V6a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v14M14 20V9a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v11M2 20h20M8 9h2m-2 4h2m-2 4h2" /></svg>}
                  {benefit.icon === "badge" && <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="1.6"><path strokeLinecap="round" strokeLinejoin="round" d="m12 3 2.1 2.1 3-.1.9 2.9 2.5 1.6-1.4 2.7.9 2.9-2.8 1.2-1.1 2.8-3-.4L12 21l-2.1-2.3-3 .4-1.1-2.8L3 15.1l.9-2.9-1.4-2.7L5 7.9l.9-2.9 3 .1L12 3Z" /><path strokeLinecap="round" strokeLinejoin="round" d="m8.8 12 2.1 2.1 4.5-4.5" /></svg>}
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg font-bold leading-tight text-[var(--color-brand-forest)]">{benefit.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--color-ink-secondary)]">{benefit.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-[var(--color-border-subtle)] bg-[var(--color-surface-base)] py-16 lg:py-20">
        <Container>
          <div className="flex flex-col gap-3 border-b border-[var(--color-border-subtle)] pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-brand-moss)]">Ideas para decidir mejor</p>
              <h2 className="mt-3 max-w-2xl text-4xl font-extrabold tracking-[-0.04em] text-[var(--color-brand-forest)]">Radar Urbaterra</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-[var(--color-ink-secondary)]">Lecturas breves para entender el mercado, cuidar tu inversión y avanzar con más contexto.</p>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(360px,0.9fr)]">
            <article className="group relative min-h-[420px] overflow-hidden rounded-[var(--radius-lg)] bg-[var(--color-brand-forest)] shadow-[var(--shadow-soft)]">
              <img src={editorialCards[0].imageUrl} alt={editorialCards[0].imageAlt} className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/5" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-white lg:p-9">
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-white/75">
                  <span>{editorialCards[0].category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{editorialCards[0].readTime}</span>
                </div>
                <h3 className="mt-4 max-w-2xl text-3xl font-extrabold leading-tight tracking-[-0.03em] lg:text-4xl">{editorialCards[0].title}</h3>
                <p className="mt-3 max-w-xl text-sm leading-6 text-white/80">{editorialCards[0].copy}</p>
              </div>
            </article>

            <div className="grid gap-4">
              {editorialCards.slice(1).map((card) => (
                <article key={card.title} className="group grid grid-cols-[132px_minmax(0,1fr)] gap-4 rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-white p-3 shadow-[var(--shadow-outline)] sm:grid-cols-[156px_minmax(0,1fr)]">
                  <div className="overflow-hidden rounded-[var(--radius-md)] bg-[var(--color-surface-muted)]">
                    <img src={card.imageUrl} alt={card.imageAlt} className="size-full min-h-32 object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="py-1">
                    <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.13em] text-[var(--color-brand-moss)]">
                      <span>{card.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{card.readTime}</span>
                    </div>
                    <h3 className="mt-3 text-xl font-bold leading-tight text-[var(--color-brand-forest)]">{card.title}</h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-[var(--color-ink-secondary)]">{card.copy}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-[var(--color-border-subtle)] bg-white py-16 lg:py-20">
        <Container>
          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {editorialArticles.map((article) => (
              <article key={article.title}>
                <div className="flex items-center gap-2 whitespace-nowrap text-xs">
                  <span className="font-semibold text-[var(--color-brand-moss)]">{article.category}</span>
                  <span aria-hidden="true" className="text-[var(--color-border-strong)]">·</span>
                  <span className="text-[var(--color-ink-secondary)]">{article.readTime}</span>
                </div>
                <h2 className="mt-4 text-2xl font-bold leading-tight tracking-[-0.03em] text-[var(--color-brand-forest)]">
                  {article.title}
                </h2>
                <p className="mt-4 text-sm leading-7 text-[var(--color-ink-secondary)]">{article.copy}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-[var(--color-border-subtle)] bg-[var(--color-surface-muted)] py-16 lg:py-20">
        <Container>
          <div className="grid overflow-hidden border border-[var(--color-border-subtle)] bg-white lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--color-brand-moss)]">El ecosistema Urbaterra</p>
              <h2 className="mt-4 max-w-xl text-4xl font-extrabold leading-[0.98] tracking-[-0.055em] text-[var(--color-brand-forest)] sm:text-5xl">
                Un ecosistema pensado para avanzar
              </h2>
              <p className="mt-5 max-w-lg text-base leading-7 text-[var(--color-ink-secondary)]">
                Conectamos descubrimiento, inversión, construcción y seguimiento para que cada decisión inmobiliaria tenga un siguiente paso claro.
              </p>
              <div className="mt-8 border-t border-[var(--color-border-subtle)]" role="group" aria-label="Nodos del ecosistema Urbaterra">
                {ecosystemTeasers.map((teaser, index) => {
                  const isSelected = selectedEcosystem === index;

                  return (
                    <button
                      key={teaser.name}
                      type="button"
                      aria-pressed={isSelected}
                      aria-label={`${teaser.name}: ${teaser.context}`}
                      onClick={() => setSelectedEcosystem(index)}
                      className={`group relative flex w-full gap-4 border-b border-[var(--color-border-subtle)] py-5 pl-4 text-left transition-colors hover:bg-[var(--color-surface-muted)] focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--color-brand-moss)] sm:gap-5 sm:py-6 ${isSelected ? "bg-[var(--color-surface-muted)]" : ""}`}
                    >
                      <span className={`absolute inset-y-0 left-0 w-1 transition-colors ${isSelected ? "bg-[var(--color-brand-moss)]" : "bg-transparent group-hover:bg-[var(--color-border-strong)]"}`} aria-hidden="true" />
                      <span className={`flex size-10 shrink-0 items-center justify-center border text-xs font-bold tracking-[0.12em] transition-colors sm:size-11 ${isSelected ? "border-[var(--color-brand-forest)] bg-[var(--color-brand-forest)] text-white" : "border-[var(--color-border-strong)] text-[var(--color-brand-forest)] group-hover:border-[var(--color-brand-forest)]"}`}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 pt-1">
                        <span className={`block text-lg font-bold leading-tight transition-colors sm:text-xl ${isSelected ? "text-[var(--color-brand-forest)]" : "text-[var(--color-ink-secondary)] group-hover:text-[var(--color-brand-forest)]"}`}>
                          {teaser.name}
                        </span>
                        <span className="mt-1 block text-xs font-semibold uppercase tracking-[0.13em] text-[var(--color-brand-moss)]">{teaser.context}</span>
                      </span>
                      <svg aria-hidden="true" viewBox="0 0 24 24" className={`ml-auto mt-1 size-5 shrink-0 transition-transform ${isSelected ? "translate-x-0 text-[var(--color-brand-forest)]" : "-translate-x-1 text-[var(--color-ink-secondary)] group-hover:translate-x-0"}`} fill="none" stroke="currentColor" strokeWidth="1.8"><path strokeLinecap="round" strokeLinejoin="round" d="m9 5 7 7-7 7" /></svg>
                    </button>
                  );
                })}
              </div>
              <a href="/properties" className="mt-8 inline-flex w-fit items-center gap-2 text-sm font-bold text-[var(--color-brand-forest)] underline decoration-[var(--color-brand-moss)] decoration-2 underline-offset-4 transition-colors hover:text-[var(--color-brand-moss)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-moss)] focus-visible:ring-offset-4">
                Explorar oportunidades
                <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.9"><path strokeLinecap="round" strokeLinejoin="round" d="M5 12h13m-5-5 5 5-5 5" /></svg>
              </a>
            </div>

            <div className="relative min-h-[420px] overflow-hidden bg-[var(--color-brand-forest)] lg:min-h-[620px]" aria-live="polite" aria-atomic="true">
              <img
                src="/img/mountains.jpg"
                alt="Montañas y paisaje natural que representan el territorio que conecta Urbaterra"
                className="absolute inset-0 size-full object-cover transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(24,38,28,0.08)_0%,rgba(24,38,28,0.18)_32%,rgba(24,38,28,0.88)_100%)]" />
              <div className="absolute inset-x-0 top-0 flex items-center justify-between p-7 text-[10px] font-bold uppercase tracking-[0.18em] text-white/80 sm:p-10">
                <span>Urbaterra / {String(selectedEcosystem + 1).padStart(2, "0")}</span>
                <span>En movimiento</span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/70">{ecosystemTeasers[selectedEcosystem].context}</p>
                <h3 className="mt-3 text-4xl font-extrabold tracking-[-0.04em] sm:text-5xl">{ecosystemTeasers[selectedEcosystem].name}</h3>
                <p className="mt-4 max-w-md text-sm leading-6 text-white/85" aria-live="off">{ecosystemTeasers[selectedEcosystem].copy}</p>
                <p className="mt-7 max-w-sm border-l border-white/45 pl-4 text-xs font-medium leading-5 text-white/75">
                  Decisiones más claras para habitar, invertir y transformar el territorio.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </RouteShell>
  );
}
