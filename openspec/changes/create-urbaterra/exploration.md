## Exploration: create-urbaterra

### Current State
The workspace is greenfield. `openspec/config.yaml` explicitly says no application scaffold, `package.json`, tests, or quality tooling are present yet, and `openspec/specs/` is empty. The only verified project assets are OpenSpec folders plus `.atl/skill-registry.md`. Because there is no app code, the main exploration question is not how to modify an existing implementation, but how to create a clone-oriented Next.js + Tailwind baseline that stays close to Plusvalía while still honoring the requested constraints: only three routes, Spanish-first product copy, screaming-first module boundaries, isolated color tokens, ecommerce-style property browsing, and a modal quote flow. A WebFetch pass over `https://www.plusvalia.com/` confirms the reference site relies on a search-led homepage, large navigation taxonomies for buy/rent/services, Ecuador-specific location taxonomy, promotional/support sections, and a dense footer.

### Affected Areas
- `openspec/config.yaml` — already defines the greenfield status, stack intent, architecture target, Spanish UI-copy rule, and review-budget constraints.
- `openspec/changes/create-urbaterra/exploration.md` — this exploration artifact for the named change.
- `app/page.tsx` (planned) — homepage clone surface, including hero/search and unique home-only sections inspired by Plusvalía.
- `app/properties/page.tsx` (planned) — ecommerce-style listing route with left filters, right results, and modal entry points.
- `app/contact/page.tsx` (planned) — contact route that must remain visually distinct rather than reusing another page unchanged.
- `src/app/bootstrap/` (planned) — composition root required by the screaming-clean-react architecture.
- `src/modules/properties/` (planned) — best fit for property catalog, filters, modal state contracts, and quote-calculator application logic.
- `src/modules/navigation/` and `src/modules/contact/` (planned) — separate domains to avoid copy-pasting identical page shells across routes.
- `src/shared/design-tokens/colors.ts` or equivalent token layer (planned) — single source of truth for brand/color changes requested by the user.
- `src/mocks/properties/` (planned) — Ecuador-specific fake inventory for 12 property products and calculator seed data.

### Approaches
1. **Single-route clone with lightweight page variations** — Build a mostly shared marketing shell and differentiate pages with content swaps.
   - Pros: Fastest path to visual parity with Plusvalía; lower initial implementation cost.
   - Cons: Conflicts with the requirement that no component be reused unchanged across 2+ screens; risks turning `/properties` into an informational page instead of a commerce flow; weaker screaming boundaries.
   - Effort: Medium

2. **Route-first clone on screaming-clean modules** — Keep the Plusvalía visual language, but implement each route as a distinct screen composed from domain modules with tailored variants, dedicated search/filter behavior, isolated token files, and a modal-driven property flow.
   - Pros: Best fit for the user constraints, clean architecture, future maintainability, and force-chained delivery; supports a real listing/product experience instead of a brochure clone.
   - Cons: Higher upfront design/system work; requires careful discipline so shared primitives do not become visually identical reused sections.
   - Effort: High

### Recommendation
Use **Route-first clone on screaming-clean modules**. This is the only approach that realistically satisfies ALL hard constraints at once: clone Plusvalía closely, keep only three routes, preserve Spanish-first UX, isolate color tokens, create a commerce-like `/properties` experience, and avoid unchanged cross-screen reuse. The correct implementation direction is a greenfield Next.js App Router project whose composition root wires route-specific modules (`home`, `properties`, `contact`, `navigation`) and a property domain module that owns the 12 Ecuador-focused mock listings, filter definitions, modal state, and quote-calculator behavior. Visually, the homepage should borrow Plusvalía's search-first hierarchy and dense market-navigation cues, while `/properties` should shift closer to OLX/Dubizzle-style left filters plus right cards, still dressed in the Plusvalía-inspired brand system.

### Risks
- Exact parity with Plusvalía will be limited by WebFetch-only reconnaissance; without browser-grade extraction, responsive details, exact spacing, and some interactions will still need explicit design decisions later.
- The requirement to avoid unchanged component reuse across pages can fight normal DRY instincts; without clear variant rules, the team could either over-share components or duplicate too much markup.
- A quote calculator inside the property modal adds a second micro-flow that can bloat the first implementation slice if not isolated behind a simple fake-calculation contract.
- The 800-line review budget and force-chained PR strategy mean the eventual implementation must be sliced carefully: scaffold/foundation, home clone, properties commerce flow, then contact/polish.

### Ready for Proposal
Yes — the request is concrete enough for proposal work. The orchestrator should tell the user that implementation should proceed as a greenfield, route-first Next.js App Router clone with screaming-clean modules, Spanish-first product UI, a dedicated design-token color layer, and a distinct ecommerce-style `/properties` page rather than a generic informational clone.
