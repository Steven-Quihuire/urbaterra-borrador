# Tasks: Create Urbaterra MVP

## Review Workload Forecast

| Field | Value |
|-------|-------|
| Estimated changed lines | 700-950 |
| 400-line budget risk | High |
| Chained PRs recommended | Yes |
| Suggested split | PR 1 scaffold/tokens → PR 2 home shell → PR 3 properties/modal → PR 4 contact/polish |
| Delivery strategy | auto-chain |
| Chain strategy | feature-branch-chain |

Decision needed before apply: No
Chained PRs recommended: Yes
Chain strategy: feature-branch-chain
400-line budget risk: High

### Suggested Work Units

| Unit | Goal | Likely PR | Focused test command | Runtime harness | Rollback boundary |
|------|------|-----------|----------------------|-----------------|-------------------|
| 1 | Scaffold app, tokens, primitives, bootstrap | PR 1 | `npm run typecheck` | `npm run dev` → `/` shell loads | `app/layout.tsx`, `src/app/bootstrap`, `src/shared/*`, config files |
| 2 | Ship home shell + NEXUS/IDEC teasers | PR 2 | `npm run test -- navigation home` | `npm run dev` → `/` only | `app/page.tsx`, `src/modules/home`, `src/modules/navigation` |
| 3 | Ship catalog, modal, quote flow | PR 3 | `npm run test -- properties` | `npm run dev` → `/properties` filter + modal flow | `app/properties/page.tsx`, `src/modules/properties`, `src/mocks/properties.ts` |
| 4 | Ship contact page + final verification | PR 4 | `npm run test:e2e -- contact` | `npm run dev` → `/contact` and route smoke | `app/contact/page.tsx`, `src/modules/contact`, final docs/config |

## Phase 1: Foundation

- [x] 1.1 Scaffold `package.json`, `next.config.*`, `tailwind.config.*`, `postcss.config.*`, `tsconfig.json`, `app/layout.tsx`; wire Manrope and scripts for dev/build/lint/typecheck.
- [x] 1.2 Add practical baseline tests in `vitest.config.*`, `playwright.config.*`, `src/test/*`; expose `npm run test`, `test:watch`, `test:e2e` only if scaffold succeeds.
- [x] 1.3 Create `src/shared/design-tokens/urbaterra.css`, `src/shared/design-tokens/index.ts`, and `src/shared/ui/{button,container,input,chip,modal-frame}.tsx`.
- [x] 1.4 Create composition root `src/app/bootstrap/createAppServices.ts` and screaming folders for `src/modules/{navigation,home,properties,contact}`.

## Phase 2: Shell + Home

- [x] 2.1 RED: add `src/modules/navigation/presentation/__tests__/route-shell.test.tsx` for only `/`, `/properties`, `/contact`, active nav, semantic links, and keyboard focus.
- [x] 2.2 Implement `app/page.tsx` plus `src/modules/navigation/*` and `src/modules/home/*` for the Plusvalía-style home shell with Spanish copy.
- [x] 2.3 Keep the navbar/hero search visual-only in `src/modules/home/presentation/*`; DO NOT deep-link into `/properties` query params.
- [x] 2.4 Add NEXUS/IDEC banners and ecosystem teasers in `src/modules/home/presentation/*` as promotional cues only.

## Phase 3: Properties + Modal

- [x] 3.1 Create `src/mocks/properties.ts`, domain contracts, `propertyRepository.ts`, `listProperties.ts`, and `quoteCalculator.ts` for 12 Ecuador USD listings.
- [x] 3.2 Implement `app/properties/page.tsx` and `src/modules/properties/presentation/*` with left filters, right cards, and empty-state layout.
- [x] 3.3 RED: add `src/modules/properties/presentation/__tests__/property-modal.test.tsx` for inert gray backdrop, locked body scroll, focus containment, explicit close, and tab switching.
- [x] 3.4 Implement modal/tabs in `src/modules/properties/presentation/*`; render `Detalles`, `Cotizador`, and the illustrative quote disclaimer without approval/return claims.

## Phase 4: Contact + Wiring

- [x] 4.1 Implement `app/contact/page.tsx` and `src/modules/contact/presentation/*` with distinct hero, trust, contact form/info, and footer composition.
- [x] 4.2 Wire route-owned variants through `src/modules/*/index.ts` and `src/app/bootstrap/createAppServices.ts`; avoid unchanged shared sections across pages.

## Phase 5: Verification

- [x] 5.1 Run `npm run lint`, `npm run typecheck`, `npm run test`, and record any scaffold gaps in `openspec/changes/create-urbaterra/tasks.md` notes.
- [x] 5.2 Run focused runtime checks with `npm run dev`: `/`, `/properties`, `/contact`, filter empty state, modal lock, tab switch, and contact CTA smoke.

## Verification Notes

- 5.1 final verification passed with `npm run lint && npm run typecheck && npm run test && npm run build`; no scaffold gaps remain for this MVP slice.
- 5.2 runtime smoke passed with `npm run dev -- --hostname localhost --port 3003` + HTTP checks for `/`, `/properties`, `/contact`, plus `npm run test:e2e` covering properties empty state, modal lock, tab switch, and contact CTA visibility.
