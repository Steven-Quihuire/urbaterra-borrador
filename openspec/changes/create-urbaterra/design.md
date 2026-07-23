# Design: Create Urbaterra MVP

## Technical Approach

Build a greenfield Next.js App Router app with Tailwind, `next/font/google` Manrope, and screaming-first modules. The clone target is Plusvalía’s topology, not its business identity: `/` stays search-first and taxonomy-dense, `/properties` becomes the marketplace surface, and `/contact` is a distinct lead-capture page. Specs map to five modules: shell/navigation, catalog browsing, property modal + quote calculator, design tokens, and ecosystem promos.

## Architecture Decisions

| Decision | Options | Choice / Rationale |
|---|---|---|
| App structure | flat `app/` features vs screaming modules | Use `src/modules/*` + thin `app/*` route entries. Keeps App Router as delivery surface and business code in modules. |
| Styling | ad-hoc Tailwind values vs token layer | Use dedicated token layer: `src/shared/design-tokens/urbaterra.css` + `index.ts`. Centralizes palette `#313A1F #7A8760 #C8B273 #D8D2C5 #1B1B1B #E5E5E5 #F8F6F2` plus functional success/warning/error/info tokens; avoids gray typos from the brand doc. |
| Reuse policy | shared page sections vs route variants | Reuse only primitives/contracts (`Button`, `Container`, tokens, card atoms). Every page section is route-owned (`home/*`, `properties/*`, `contact/*`) so no unchanged section appears across routes. |
| State | route-local React state vs module store | Keep catalog filters and selected-property modal state inside `properties/presentation`; quote math stays in `application`. No global store needed for MVP. |

## Data Flow

`app/layout.tsx` → `src/app/bootstrap/createAppServices.ts` → route page → module section components.

`properties` flow:

`mock data` → `properties/infrastructure/propertyRepository.ts` → `application/listProperties.ts` → filter presenter → cards → modal controller → `quoteCalculator.ts`.

```
Route page -> module factory -> use cases -> mock repository
                                   |-> filter state
                                   \-> selected property modal -> quote estimate
```

## File Changes

| File | Action | Description |
|---|---|---|
| `app/layout.tsx`, `app/page.tsx`, `app/properties/page.tsx`, `app/contact/page.tsx` | Create | App Router shell and three public routes. |
| `src/app/bootstrap/createAppServices.ts` | Create | Composition root wiring repositories/use cases for routes. |
| `src/shared/design-tokens/urbaterra.css`, `src/shared/design-tokens/index.ts` | Create | CSS variables + TS token contract for palette, typography, spacing, radius, shadows, functional colors. |
| `src/shared/ui/{button,container,input,chip,modal-frame}.tsx` | Create | Generic primitives only; no page sections. |
| `src/modules/navigation/*` | Create | Route-aware navbar/footer variants with shared primitives and Spanish UX labels. |
| `src/modules/home/*` | Create | Search hero, taxonomy bands, featured promos, NEXUS/IDEC banners, ecosystem teasers. |
| `src/modules/properties/{domain,application,infrastructure,presentation}/*` | Create | Catalog entities, filter contracts, mock repo, cards, sidebar filters, results grid, modal, tabs, quote calculator. |
| `src/modules/contact/*` | Create | Contact hero, trust content, contact form/info sections, route-specific footer variant. |
| `src/mocks/properties.ts` | Create | 12 Ecuador listings in USD with city/sector/type/status metadata. |

## Interfaces / Contracts

```ts
type PropertyStatus = 'venta' | 'renta' | 'proyecto';
type PropertyType = 'departamento' | 'casa' | 'suite' | 'terreno' | 'oficina';

interface PropertyItem {
  id: string; title: string; priceUsd: number; city: string; sector: string;
  type: PropertyType; status: PropertyStatus; bedrooms?: number; bathrooms?: number;
  areaM2: number; image: string; badges: string[];
}

interface QuoteInput { propertyId: string; downPaymentUsd: number; termMonths: number; }
interface QuoteEstimate { financedUsd: number; estimatedMonthlyUsd: number; disclaimer: string; }
```

Mock dataset uses 12 realistic Ecuador entries across Quito, Cumbayá, Tumbaco, Samborondón, Guayaquil, Manta, Cuenca, and Daule. Modal contract: locked gray non-clickable backdrop, explicit close button, `Detalles` and `Cotizador` tabs. Quote calculator outputs illustrative entry amount, financed amount, estimated monthly payment, and `Precalificarme` CTA; it MUST avoid approval or return guarantees.

## Testing Strategy

| Layer | What to Test | Approach |
|---|---|---|
| Unit | token exports, property filters, quote math, route-variant mapping | Vitest after scaffold exists. |
| Integration | route pages compose correct module variants; modal lock/scroll behavior; empty-state results | RTL + user-event + jsdom. |
| E2E | `/`, `/properties`, `/contact`; filter flow; open/close modal; tab switch; contact CTA | Playwright once app scaffold and seed mocks exist. |

## Threat Matrix

| Boundary | Applicability | Safe behavior | Failure/RED test |
|---|---|---|---|
| Route navigation | Applicable | Only `/`, `/properties`, `/contact`; active nav state, keyboard focus, semantic links, 404 for unsupported routes. | RED: wrong route config, missing active state, broken keyboard nav. |
| Modal/accessibility routing state | Applicable | Opening modal traps focus, disables body scroll, backdrop is inert, close control always available. | RED: background scrolls, backdrop closes on click, focus escapes modal. |
| Shell commands / subprocess / VCS / PR automation / executable classification / process integration | N/A | No such boundary in this MVP design. | No task required. |

## Migration / Rollout

No migration required. Rollout should be chained: foundation/tokens, home shell, properties flow, contact/polish to stay within the 800-line review budget.

## Open Questions

- [x] Property search on `/` stays visual-only in slice one; it does not deep-link into prefilled `/properties` query params.
