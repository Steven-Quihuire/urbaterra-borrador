# Proposal: Create Urbaterra MVP

## Intent
Launch a greenfield 3-page marketing/catalog MVP for UrbaTerra that visually clones Plusvalía's search-led real-estate experience while reframing the brand as a Spanish-first PropTech ecosystem. The first slice must prove market positioning, Ecuador-specific inventory browsing, and ecosystem cross-sell cues without pretending the full platform already exists.

## Scope
### In Scope
- Routes `/`, `/properties`, `/contact` with distinct page compositions.
- Plusvalía-inspired home, navbar search, footer, and ecosystem sections/banners for NEXUS and IDEC.
- `/properties` listing with Ecuador filters, 12 fake USD properties, cards, modal details, locked gray backdrop, no background scroll, and mock quote calculator.
- Centralized design tokens for brand colors/typography and mode-ready token structure.

### Out of Scope
- Auth, payments, DB, CRM, APIs, maps, real AI, real financing, tokenization, legal/appraisal engines.
- Full 14-module ecosystem implementation, dashboard/premium mode delivery, or guaranteed-return investment copy.

## Capabilities
### New Capabilities
- `marketing-site-shell`: Home/contact shell, navigation, footer, and Spanish-first ecosystem positioning.
- `property-catalog-browsing`: Search/filter/listing experience for Ecuador inventory on `/properties`.
- `property-detail-quotation-modal`: Property detail modal with mock financing/prequalification estimator and locked backdrop behavior.
- `brand-design-token-system`: Central token definitions for colors, typography, and future mode extensibility.
- `ecosystem-promo-sections`: MVP banners/sections introducing credits (NEXUS) and construction (IDEC) without real integrations.

### Modified Capabilities
None.

## Approach
Use a greenfield Next.js App Router baseline with screaming-first modules and a Plusvalía-style visual system. Keep routes distinct, place business logic outside presentation, store Ecuador mock data centrally, and isolate product-facing Spanish copy from implementation artifacts. Ecosystem modules beyond the MVP appear only as promotional sections, not functional products.

## Affected Areas
| Area | Impact | Description |
|------|--------|-------------|
| `openspec/changes/create-urbaterra/proposal.md` | New | MVP change definition |
| `openspec/changes/create-urbaterra/specs/` | New | Delta specs for new capabilities |
| `app/` or `src/app/` | New | Three-route App Router surface |
| `src/modules/` | New | Screaming-first modules for navigation, properties, contact |
| `src/shared/design-tokens/` | New | Color/type token source |
| `src/mocks/` | New | Ecuador property and calculator seed data |

## Risks
| Risk | Likelihood | Mitigation |
|------|------------|------------|
| Clone drift from Plusvalía details | Med | Spec visual landmarks before implementation |
| MVP scope expands toward full platform | High | Limit modules to banners/sections only |
| Misleading finance/investment claims | Med | Keep calculator illustrative; avoid guarantees |

## Rollback Plan
If implementation drifts, revert to the last greenfield scaffold commit/PR slice and retain only approved token, mock-data, and route foundations.

## Dependencies
- Visual/reference validation against Plusvalía and approved Urbaterra brand inputs.
- Greenfield app scaffold creation in a later phase.

## Success Criteria
- [ ] Proposal constrains the first release to a 3-page Plusvalía-inspired MVP, not a full platform.
- [ ] Specs can be created directly from the five new capabilities above.
- [ ] Scope preserves Spanish-first UX, Ecuador data, NEXUS/IDEC cues, and compliant non-guaranteed finance/investment messaging.
