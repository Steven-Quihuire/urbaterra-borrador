# Apply Progress: create-urbaterra

## Scope

- Delivery strategy: auto-chain / force-chained
- Chain strategy: feature-branch-chain
- Current work unit: PR 4 — contact page, route-owned wiring polish, and final verification
- Size exception: No

## Completed Tasks

- [x] 1.1 Scaffold Next.js App Router foundation with TypeScript, Tailwind, Manrope, and baseline scripts.
- [x] 1.2 Add baseline Vitest and Playwright configuration plus initial smoke coverage.
- [x] 1.3 Create the shared Urbaterra token layer and baseline UI primitives.
- [x] 1.4 Create the composition root and screaming-first module placeholders for navigation, home, properties, and contact.
- [x] 2.1 RED: add `src/modules/navigation/presentation/__tests__/route-shell.test.tsx` for only `/`, `/properties`, `/contact`, active nav, semantic links, and keyboard focus.
- [x] 2.2 Implement `app/page.tsx` plus `src/modules/navigation/*` and `src/modules/home/*` for the Plusvalía-style home shell with Spanish copy.
- [x] 2.3 Keep the navbar/hero search visual-only in `src/modules/home/presentation/*`; DO NOT deep-link into `/properties` query params.
- [x] 2.4 Add NEXUS/IDEC banners and ecosystem teasers in `src/modules/home/presentation/*` as promotional cues only.
- [x] 3.1 Create `src/mocks/properties.ts`, domain contracts, `propertyRepository.ts`, `listProperties.ts`, and `quoteCalculator.ts` for 12 Ecuador USD listings.
- [x] 3.2 Implement `app/properties/page.tsx` and `src/modules/properties/presentation/*` with left filters, right cards, and empty-state layout.
- [x] 3.3 RED: add `src/modules/properties/presentation/__tests__/property-modal.test.tsx` for inert gray backdrop, locked body scroll, focus containment, explicit close, and tab switching.
- [x] 3.4 Implement modal/tabs in `src/modules/properties/presentation/*`; render `Detalles`, `Cotizador`, and the illustrative quote disclaimer without approval/return claims.
- [x] 4.1 Implement `app/contact/page.tsx` and `src/modules/contact/presentation/*` with distinct hero, trust, contact form/info, and footer composition.
- [x] 4.2 Wire route-owned variants through `src/modules/*/index.ts` and `src/app/bootstrap/createAppServices.ts`; avoid unchanged shared sections across pages.
- [x] 5.1 Run `npm run lint`, `npm run typecheck`, `npm run test`, and record any scaffold gaps in `openspec/changes/create-urbaterra/tasks.md` notes.
- [x] 5.2 Run focused runtime checks with `npm run dev`: `/`, `/properties`, `/contact`, filter empty state, modal lock, tab switch, and contact CTA smoke.

## Work Unit Evidence

### PR 1 — Scaffold, tokens, baseline tooling, and composition root

| Evidence | Value |
|---|---|
| Focused test command and exact result | `npm run lint && npm run typecheck && npm run test && npm run build` → exit 0. ESLint passed, TypeScript passed, Vitest passed `2/2` tests in `2/2` files, and Next build completed with static routes `/`, `/properties`, `/contact`, and `/_not-found`. |
| Runtime harness command/scenario and exact result | `npm run dev -- --hostname 127.0.0.1 --port 3000` + HTTP smoke for `/`, `/properties`, `/contact` → `HOME=200;PROPERTIES=200;CONTACT=200`. |
| Rollback boundary | `package.json`, `tsconfig.json`, `eslint.config.mjs`, `postcss.config.mjs`, `vitest.config.ts`, `playwright.config.ts`, `src/app/layout.tsx`, `src/app/globals.css`, `src/app/bootstrap/createAppServices.ts`, `src/shared/design-tokens/*`, `src/shared/ui/*`, `src/modules/navigation/*`, `src/modules/home/*`, `src/modules/properties/*`, `src/modules/contact/*`, placeholder route pages. |

### PR 2 — Route shell, home clone structure, visual-only search, and ecosystem teasers

| Evidence | Value |
|---|---|
| Focused test command and exact result | `npm run test -- route-shell` → exit 0. Vitest passed `2/2` tests in `src/modules/navigation/presentation/__tests__/route-shell.test.tsx` covering approved route links, active state, semantic search shell, and keyboard focus. |
| Runtime harness command/scenario and exact result | `npm run dev -- --hostname 127.0.0.1 --port 3001` + HTTP smoke for `/`, `/properties`, `/contact` + homepage text checks → `HOME=200;PROPERTIES=200;CONTACT=200`, `HOME_HAS_URBATERRA=True`, `HOME_HAS_NEXUS=True`, `HOME_HAS_IDEC=True`. |
| Rollback boundary | `src/app/page.tsx`, `src/app/bootstrap/createAppServices.ts`, `src/modules/navigation/index.ts`, `src/modules/navigation/presentation/route-shell.tsx`, `src/modules/navigation/presentation/__tests__/route-shell.test.tsx`, `src/modules/home/index.ts`, `src/modules/home/presentation/home-page.tsx`. |

### PR 3 — Properties catalog, filters, modal, and illustrative quote flow

| Evidence | Value |
|---|---|
| Focused test command and exact result | `npm run test -- properties` → exit 0. Vitest passed `1/1` test in `src/modules/properties/presentation/__tests__/property-modal.test.tsx`, covering inert gray backdrop, locked body scroll, focus containment, explicit close control, and tab switching. |
| Runtime harness command/scenario and exact result | `npm run dev -- --hostname 127.0.0.1 --port 3002` + HTTP smoke for `/`, `/properties`, `/contact` + properties text checks → `HOME=200;PROPERTIES=200;CONTACT=200`, `HOME_HAS_URBATERRA=True`, `PROPERTIES_HAS_CATALOG=True`, `PROPERTIES_HAS_ECUADOR=True`, `PROPERTIES_HAS_TRIGGER=True`, `CONTACT_HAS_TEXTO=True`. |
| Rollback boundary | `src/app/properties/page.tsx`, `src/app/bootstrap/createAppServices.ts`, `src/mocks/properties.ts`, `src/modules/properties/domain/*`, `src/modules/properties/application/*`, `src/modules/properties/infrastructure/*`, `src/modules/properties/presentation/*`, `src/modules/properties/index.tsx`. |

### PR 3 corrective rerun — Properties layering

| Evidence | Value |
|---|---|
| Focused test command and exact result | `npm run test -- properties` → exit 0. Vitest passed `2/2` tests in `src/modules/properties/presentation/__tests__/property-catalog-page.test.tsx` and `property-modal.test.tsx`, including the corrective assertion that presentation calls `createListProperties` and updates filters through the application flow. |
| Runtime harness command/scenario and exact result | `npm run lint && npm run typecheck && npm run test && npm run build` → exit 0. ESLint passed, TypeScript passed, Vitest passed `6/6` tests in `5/5` files, and Next build completed with static routes `/`, `/properties`, `/contact`, and `/_not-found`. |
| Rollback boundary | `src/app/properties/page.tsx`, `src/modules/properties/presentation/property-catalog-page.tsx`, `src/modules/properties/presentation/__tests__/property-catalog-page.test.tsx`, `src/modules/properties/presentation/__tests__/property-modal.test.tsx`. |

### PR 4 — Contact route, route-owned wiring polish, and final verification

| Evidence | Value |
|---|---|
| Focused test command and exact result | `npm run lint && npm run typecheck && npm run test && npm run build` → exit 0. ESLint passed, TypeScript passed, Vitest passed `6/6` tests in `5/5` files, and Next build completed with static routes `/`, `/properties`, `/contact`, and `/_not-found`. |
| Runtime harness command/scenario and exact result | `npm run dev -- --hostname localhost --port 3003` + HTTP smoke for `/`, `/properties`, `/contact` + key text checks → `HOME=200;PROPERTIES=200;CONTACT=200;HOME_HAS_URBATERRA=True;HOME_HAS_NEXUS=True;PROPERTIES_HAS_CATALOG=True;PROPERTIES_HAS_ECUADOR=True;CONTACT_HAS_CONTACTO=True;CONTACT_HAS_CTA=True`. `npm run test:e2e` → exit 0. Playwright passed `1/1` spec covering public route rendering, properties empty state, modal backdrop visibility, tab switching, and contact CTA/form visibility. |
| Rollback boundary | `src/app/contact/page.tsx`, `src/app/page.tsx`, `src/app/properties/page.tsx`, `src/app/bootstrap/createAppServices.ts`, `src/modules/contact/*`, `src/modules/home/index.ts`, `src/modules/properties/index.tsx`, `src/test/e2e/app-shell.spec.ts`, `next.config.ts`, `openspec/changes/create-urbaterra/tasks.md`. |

## Notes

- Scaffold was recreated manually because `create-next-app` refused to initialize directly in the non-empty workspace containing `.atl/` and `openspec/`.
- Placeholder route surfaces were kept intentionally minimal to protect the PR 1 boundary; no home sections, property catalog flow, modal, quote calculator, or full contact experience were implemented.
- PR 2 keeps `/properties` and `/contact` as working placeholders while upgrading only the shared shell and homepage modules.
- Navbar and hero search remain intentionally visual-only in this slice: they render accessible explanatory text and never deep-link into `/properties` query params.
- PR 3 keeps the properties experience Spanish-first and mock-only: 12 Ecuador listings, local filters, modal details, and an illustrative quote calculator with no approval or return guarantees.
- Corrective rerun for PR 3 removed duplicated presentation filtering. The catalog page now rebuilds a repository-backed `createListProperties` use case from the serialized mock catalog and delegates every filter update to that application flow, keeping UI behavior unchanged while restoring the intended layering.
- PR 4 replaces the `/contact` placeholder with a route-owned lead-capture experience composed from dedicated contact sections. The page keeps product-facing copy in Spanish, frames NEXUS and IDEC as promotional service lanes only, and makes every CTA explicitly visual-only with no CRM or external integrations.
- Route wiring is now consistent across all three public pages: thin App Router entries import route-owned module exports, while `createAppServices` centralizes shared shell data and the contact-route content contract.
- Final verification found no remaining scaffold gaps for the MVP slice. Runtime smoke now covers route HTTP responses, key page text, properties empty state, modal lock visibility, tab switching, and contact CTA/form visibility.
