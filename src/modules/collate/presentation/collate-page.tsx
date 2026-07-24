"use client";

import Link from "next/link";
import { ArrowLeft, BarChart3, Minus, PieChart, Scale, Table2, X } from "lucide-react";
import { useEffect, useState } from "react";

import type { AppServices } from "@/app/bootstrap/createAppServices";
import type { PropertyItem } from "@/modules/properties/domain/property";
import { useComparison } from "@/modules/properties/presentation/comparison-context";
import { RouteShell } from "@/modules/navigation";
import { Container } from "@/shared/ui/container";

type CollatePageProps = { shell: AppServices["shell"]; properties: PropertyItem[] };
type Metric = { label: string; getValue: (property: PropertyItem) => number | string | undefined; format: (value: number | string) => string; better?: "high" | "low" };
type ViewMode = "table" | "bars" | "pie";

const currency = (value: number | string) => typeof value === "number" ? `USD ${new Intl.NumberFormat("es-EC", { maximumFractionDigits: 0 }).format(value)}` : value;
const number = (value: number | string) => typeof value === "number" ? new Intl.NumberFormat("es-EC").format(value) : value;

const basicMetrics: Metric[] = [
  { label: "Precio", getValue: (p) => p.priceUsd, format: currency },
  { label: "Área", getValue: (p) => p.areaM2, format: (v) => `${number(v)} m²` },
  { label: "Dormitorios", getValue: (p) => p.bedrooms ?? "—", format: String },
  { label: "Baños", getValue: (p) => p.bathrooms ?? "—", format: String },
];
const marketMetrics: Metric[] = [
  { label: "Precio por m²", getValue: (p) => p.pricePerM2, format: currency, better: "low" },
  { label: "Promedio de zona por m²", getValue: (p) => p.zoneAveragePricePerM2, format: currency, better: "low" },
  { label: "Plusvalía estimada · 1 año", getValue: (p) => p.estimatedAppreciation1Y, format: (v) => `${v}%`, better: "high" },
  { label: "Plusvalía estimada · 3 años", getValue: (p) => p.estimatedAppreciation3Y, format: (v) => `${v}%`, better: "high" },
  { label: "Demanda", getValue: (p) => p.demandScore, format: (v) => `${v}/100`, better: "high" },
  { label: "Liquidez", getValue: (p) => p.liquidityScore, format: (v) => `${v}/100`, better: "high" },
];
const financeMetrics: Metric[] = [
  { label: "Renta mensual estimada", getValue: (p) => p.estimatedMonthlyRent, format: currency, better: "high" },
  { label: "Rentabilidad bruta", getValue: (p) => p.grossYield, format: (v) => `${v}%`, better: "high" },
];
const metricGroups = [{ title: "Básicos", metrics: basicMetrics }, { title: "Mercado", metrics: marketMetrics }, { title: "Finanzas", metrics: financeMetrics }];
const pieMetrics = [marketMetrics[0], marketMetrics[2], marketMetrics[4], marketMetrics[5], financeMetrics[0], financeMetrics[1]];

function getBestIds(properties: PropertyItem[], metric: Metric) {
  const values = properties.map((property) => metric.getValue(property)).filter((value): value is number => typeof value === "number");
  if (values.length < 2 || !metric.better) return new Set<string>();
  const best = metric.better === "high" ? Math.max(...values) : Math.min(...values);
  return new Set(properties.filter((property) => metric.getValue(property) === best).map((property) => property.id));
}

function ComparisonSection({ title, metrics, properties }: { title: string; metrics: Metric[]; properties: PropertyItem[] }) {
  return <section aria-labelledby={`collate-${title}`} className="mt-8 overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-white shadow-[var(--shadow-outline)]"><h2 id={`collate-${title}`} className="border-b border-[var(--color-border-subtle)] bg-[var(--color-surface-muted)] px-5 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-brand-forest)]">{title}</h2><div className="overflow-x-auto"><div className="min-w-[760px]"><div className="grid grid-cols-[220px_repeat(3,minmax(180px,1fr))] border-b border-[var(--color-border-subtle)] px-5 py-3 text-xs font-semibold text-[var(--color-ink-secondary)]"><span>Métrica</span>{properties.map((property) => <span key={property.id} className="min-w-0 truncate">{property.title}</span>)}</div>{metrics.map((metric) => { const bestIds = getBestIds(properties, metric); return <div key={metric.label} className="grid grid-cols-[220px_repeat(3,minmax(180px,1fr))] items-center border-b border-[var(--color-border-subtle)] px-5 py-4 last:border-0"><span className="min-w-0 truncate text-sm text-[var(--color-ink-secondary)]">{metric.label}</span>{properties.map((property) => { const value = metric.getValue(property); const available = value !== undefined; const isBest = available && bestIds.has(property.id); return <span key={property.id} className={`inline-flex min-w-0 max-w-full justify-self-start truncate text-sm font-bold text-[var(--color-brand-charcoal)] ${isBest ? "w-fit items-center rounded-full bg-[var(--color-brand-sand)] px-2.5 py-1 text-[var(--color-brand-forest)]" : ""}`}>{available ? metric.format(value) : <span className="inline-flex min-w-0 items-center gap-1 truncate font-normal text-[var(--color-ink-secondary)]"><Minus aria-hidden="true" size={14} /> No aplica</span>}</span>; })}</div>; })}</div></div></section>;
}

function BarSection({ title, metrics, properties }: { title: string; metrics: Metric[]; properties: PropertyItem[] }) {
  const [selectedLabel, setSelectedLabel] = useState(metrics[0]?.label ?? "");
  const [isAnimated, setIsAnimated] = useState(false);
  const metric = metrics.find((item) => item.label === selectedLabel) ?? metrics[0];

  useEffect(() => {
    setIsAnimated(false);
    const frame = requestAnimationFrame(() => setIsAnimated(true));
    return () => cancelAnimationFrame(frame);
  }, [selectedLabel]);

  if (!metric) return null;

  const values = properties.map((property) => metric.getValue(property)).filter((value): value is number => typeof value === "number");
  const min = values.length ? Math.min(...values) : 0;
  const max = values.length ? Math.max(...values) : 0;
  const bestIds = getBestIds(properties, metric);
  const chartDescription = properties.map((property) => `${property.title}: ${metric.format(metric.getValue(property) ?? "No aplica")}`).join(", ");

  return <section aria-labelledby={`bars-${title}`} className="mt-8 rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-white p-5 shadow-[var(--shadow-outline)]"><div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center"><div><h2 id={`bars-${title}`} className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-brand-forest)]">{title}</h2><p className="mt-2 text-sm text-[var(--color-ink-secondary)]">Elegí una métrica para comparar tu shortlist.</p></div><label className="text-sm font-semibold text-[var(--color-brand-forest)]">Métrica<select value={selectedLabel} onChange={(event) => setSelectedLabel(event.target.value)} className="ml-2 rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-white px-3 py-2 text-sm font-normal outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-moss)]">{metrics.map((item) => <option key={item.label}>{item.label}</option>)}</select></label></div><article className="mt-5 rounded-[var(--radius-md)] border border-[var(--color-border-subtle)] bg-[var(--color-surface-raised)] p-4" aria-label={`${metric.label}. ${chartDescription}`}>
    <div className="flex items-baseline justify-between gap-3"><h3 className="text-sm font-semibold text-[var(--color-ink-secondary)]">{metric.label}</h3>{metric.better ? <span className="text-[11px] text-[var(--color-ink-secondary)]">{metric.better === "high" ? "Mayor es mejor" : "Menor es mejor"}</span> : null}</div>
    {values.length ? <div className="mt-4 overflow-x-auto" role="img" aria-label={`Gráfico de barras de ${metric.label}. ${chartDescription}`}><div className="relative min-w-[32rem] px-3 pb-1 pt-2"><div className="pointer-events-none absolute inset-x-3 bottom-9 top-2 flex flex-col justify-between" aria-hidden="true">{[0, 1, 2, 3].map((line) => <span key={line} className="border-t border-dashed border-[var(--color-border-subtle)]" />)}</div><div className="relative grid h-52 grid-cols-3 items-end gap-5 border-b border-[var(--color-brand-forest)]/25 px-2">{properties.map((property, index) => { const value = metric.getValue(property); const normalizedHeight = typeof value === "number" ? max === min ? 100 : ((value - min) / (max - min)) * 72 + 28 : 0; const isBest = bestIds.has(property.id); return <div key={property.id} className="flex h-full min-w-0 flex-col items-center justify-end gap-2" aria-label={`${property.title}: ${typeof value === "number" ? metric.format(value) : "No aplica"}${isBest ? ", mejor valor" : ""}`}><span className="min-h-5 text-center text-xs font-bold text-[var(--color-brand-charcoal)]">{typeof value === "number" ? metric.format(value) : "No aplica"}</span><span className={`w-full max-w-16 rounded-t-[0.35rem] transition-[height] duration-700 ease-out ${isBest ? "bg-[var(--color-brand-forest)]" : index === 1 ? "bg-[var(--color-brand-moss)]" : "bg-[var(--color-brand-accent)]"}`} style={{ height: `${isAnimated ? normalizedHeight : 0}%` }} aria-hidden="true" /><span className="w-full truncate text-center text-[11px] font-semibold text-[var(--color-brand-forest)]" title={property.title}>{property.title}</span></div>; })}</div></div></div> : <p className="mt-4 text-sm text-[var(--color-ink-secondary)]">No hay datos numéricos para esta métrica.</p>}
  </article></section>;
}

function PieView({ properties }: { properties: PropertyItem[] }) {
  const [selectedLabel, setSelectedLabel] = useState(pieMetrics[0].label);
  const metric = pieMetrics.find((item) => item.label === selectedLabel) ?? pieMetrics[0];
  const values = properties.map((property) => ({ property, value: metric.getValue(property) })).filter((item): item is { property: PropertyItem; value: number } => typeof item.value === "number");
  const total = values.reduce((sum, item) => sum + item.value, 0);
  const stops = values.reduce<{ stops: string[]; cursor: number }>(({ stops: currentStops, cursor }, { value }, index) => {
    const start = cursor;
    const nextCursor = cursor + (total ? (value / total) * 100 : 0);
    return { stops: [...currentStops, `${["#365943", "#8b9a67", "#c6a969"][index % 3]} ${start}% ${nextCursor}%`], cursor: nextCursor };
  }, { stops: [], cursor: 0 }).stops.join(", ");
  return <section aria-labelledby="collate-pie" className="mt-8 rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-white p-5 shadow-[var(--shadow-outline)]"><div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center"><div><h2 id="collate-pie" className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-brand-forest)]">Distribución por métrica</h2><p className="mt-2 text-sm text-[var(--color-ink-secondary)]">Elegí una señal para ver cómo se reparte entre tu shortlist.</p></div><label className="text-sm font-semibold text-[var(--color-brand-forest)]">Métrica<select value={selectedLabel} onChange={(event) => setSelectedLabel(event.target.value)} className="ml-2 rounded-[var(--radius-sm)] border border-[var(--color-border-subtle)] bg-white px-3 py-2 text-sm font-normal outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-moss)]">{pieMetrics.map((item) => <option key={item.label}>{item.label}</option>)}</select></label></div><div className="mt-8 flex flex-col items-center gap-8 sm:flex-row sm:justify-center"><div className="grid size-48 shrink-0 place-items-center rounded-full" style={{ background: stops ? `conic-gradient(${stops})` : "var(--color-surface-muted)" }}><div className="grid size-28 place-items-center rounded-full bg-white text-center"><span className="text-xs text-[var(--color-ink-secondary)]">{metric.label}</span></div></div><div className="w-full max-w-sm space-y-3">{values.map(({ property, value }, index) => <div key={property.id} className="flex items-center justify-between gap-4 text-sm"><span className="flex min-w-0 items-center gap-2"><span className="size-3 shrink-0 rounded-full" style={{ background: ["#365943", "#8b9a67", "#c6a969"][index % 3] }} /><span className="truncate text-[var(--color-ink-secondary)]">{property.title}</span></span><strong className="whitespace-nowrap text-[var(--color-brand-charcoal)]">{metric.format(value)}</strong></div>)}</div></div></section>;
}

export function CollatePage({ shell, properties }: CollatePageProps) {
  const { selectedProperties, removeCompare, clearCompare } = useComparison();
  const selected = selectedProperties.map((selectedProperty) => properties.find((property) => property.id === selectedProperty.id) ?? selectedProperty);
  const [viewMode, setViewMode] = useState<ViewMode>("table");

  return <RouteShell shell={shell} activeHref="/collate"><Container className="py-12 lg:py-16"><Link href="/properties" className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-brand-forest)] hover:underline"><ArrowLeft aria-hidden="true" size={17} /> Volver a propiedades</Link><div className="mt-10 flex flex-col justify-between gap-6 border-b border-[var(--color-border-subtle)] pb-8 md:flex-row md:items-end"><div><div className="flex items-center gap-3 text-[var(--color-brand-moss)]"><Scale aria-hidden="true" size={24} /><p className="text-xs font-bold uppercase tracking-[0.2em]">Collate · decisión inmobiliaria</p></div><h1 className="mt-4 text-4xl font-extrabold tracking-[-0.05em] text-[var(--color-brand-forest)] lg:text-6xl">Compará con contexto.</h1><p className="mt-4 max-w-2xl text-base leading-7 text-[var(--color-ink-secondary)]">Poné lado a lado precio, plusvalía estimada y señales financieras para ordenar tu shortlist en Ecuador.</p></div>{selected.length ? <button type="button" onClick={clearCompare} className="text-sm font-semibold text-[var(--color-ink-secondary)] underline-offset-4 hover:text-[var(--color-brand-forest)] hover:underline">Limpiar selección</button> : null}</div>{selected.length === 0 ? <div className="mx-auto mt-12 max-w-2xl rounded-[var(--radius-lg)] border border-dashed border-[var(--color-border-subtle)] bg-white p-10 text-center shadow-[var(--shadow-outline)]"><Scale aria-hidden="true" className="mx-auto text-[var(--color-brand-moss)]" size={42} strokeWidth={1.5} /><h2 className="mt-5 text-2xl font-bold text-[var(--color-brand-forest)]">Tu mesa de comparación está vacía</h2><p className="mt-3 text-sm leading-7 text-[var(--color-ink-secondary)]">Elegí hasta 3 propiedades desde el ícono Scale en cada tarjeta o en su detalle para comparar sus señales.</p><Link href="/properties" className="mt-7 inline-flex rounded-[var(--radius-sm)] bg-[var(--color-brand-forest)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--color-brand-charcoal)]">Explorar propiedades</Link></div> : <><div className="mt-8 rounded-[var(--radius-md)] border border-[var(--color-brand-sand)] bg-[var(--color-brand-sand)]/35 px-4 py-3 text-sm leading-6 text-[var(--color-brand-forest)]"><strong>Benchmark Ecuador ilustrativo:</strong> todos los datos financieros y de mercado son referenciales y no constituyen una cotización oficial.</div><div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Modo de visualización"><button type="button" role="tab" aria-selected={viewMode === "table"} onClick={() => setViewMode("table")} className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${viewMode === "table" ? "bg-[var(--color-brand-forest)] text-white" : "bg-[var(--color-surface-muted)] text-[var(--color-brand-forest)]"}`}><Table2 size={16} aria-hidden="true" /> Tabla</button><button type="button" role="tab" aria-selected={viewMode === "bars"} onClick={() => setViewMode("bars")} className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${viewMode === "bars" ? "bg-[var(--color-brand-forest)] text-white" : "bg-[var(--color-surface-muted)] text-[var(--color-brand-forest)]"}`}><BarChart3 size={16} aria-hidden="true" /> Barras</button><button type="button" role="tab" aria-selected={viewMode === "pie"} onClick={() => setViewMode("pie")} className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${viewMode === "pie" ? "bg-[var(--color-brand-forest)] text-white" : "bg-[var(--color-surface-muted)] text-[var(--color-brand-forest)]"}`}><PieChart size={16} aria-hidden="true" /> Pastel</button></div>{viewMode === "table" ? metricGroups.map((group) => <ComparisonSection key={group.title} {...group} properties={selected} />) : viewMode === "bars" ? metricGroups.map((group) => <BarSection key={group.title} {...group} properties={selected} />) : <PieView properties={selected} />}<section className="mt-8 rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-white p-5 shadow-[var(--shadow-outline)]"><h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--color-brand-forest)]">Propiedades seleccionadas</h2><div className="mt-4 grid gap-3 md:grid-cols-3">{selected.map((property) => <div key={property.id} className="flex items-center justify-between gap-3 rounded-[var(--radius-sm)] bg-[var(--color-surface-muted)] px-4 py-3"><span className="truncate text-sm font-semibold text-[var(--color-brand-forest)]">{property.title}</span><button type="button" aria-label={`Quitar ${property.title} de Collate`} onClick={() => removeCompare(property.id)} className="grid size-8 shrink-0 place-items-center rounded-full text-[var(--color-ink-secondary)] hover:bg-white hover:text-[var(--color-brand-forest)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-moss)]"><X aria-hidden="true" size={16} /></button></div>)}</div></section></>}</Container></RouteShell>;
}
