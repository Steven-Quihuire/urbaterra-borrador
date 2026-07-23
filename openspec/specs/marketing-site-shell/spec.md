# marketing-site-shell Specification

## Purpose

Define the public Urbaterra shell for the first slice: a Spanish-first, Plusvalía-inspired marketing/catalog experience limited to three public routes.

## Requirements

### Requirement: Public Route Surface

The system MUST expose only `/`, `/properties`, and `/contact` as public routes in this slice. Each route MUST use a distinct page composition, and no component MAY appear unchanged across two or more pages. The shell MUST include a navbar search and footer on every public route.

#### Scenario: Render the allowed public routes

- GIVEN a visitor opens a public Urbaterra page
- WHEN the route is `/`, `/properties`, or `/contact`
- THEN the page renders a route-specific composition with navbar search and footer

#### Scenario: Exclude extra public routes

- GIVEN the first-slice MVP scope
- WHEN a route outside `/`, `/properties`, or `/contact` is requested as a public marketing page
- THEN that route is out of scope and SHALL NOT be specified as part of this MVP

### Requirement: Spanish-First Brand Framing

The system MUST present product-facing copy primarily in Spanish. The homepage and contact route SHALL follow Plusvalía as the primary visual and layout reference while using Urbaterra branding and Ecuador market framing instead of copied business identity or non-Ecuador inventory context.

#### Scenario: Render the Spanish-first homepage

- GIVEN a visitor lands on `/`
- WHEN the hero and supporting sections are displayed
- THEN the user-facing copy is primarily Spanish and the page reflects Urbaterra in Ecuador

#### Scenario: Keep route identity distinct from the reference site

- GIVEN Plusvalía is the visual/layout reference
- WHEN Urbaterra content is composed for `/` or `/contact`
- THEN the brand, data framing, and market cues remain Urbaterra/Ecuador rather than a direct business copy
