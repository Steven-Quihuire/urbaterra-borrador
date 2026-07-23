# ecosystem-promo-sections Specification

## Purpose

Define first-slice promotional sections that introduce the broader Urbaterra ecosystem without implementing real module functionality.

## Requirements

### Requirement: NEXUS and IDEC Promotional Presence

The system MUST represent NEXUS credits and IDEC construction as banners, teasers, or integration cues in the first slice. These sections MUST use Spanish-first user-facing copy and fit the Urbaterra Ecuador positioning.

#### Scenario: Render ecosystem teaser sections

- GIVEN a visitor browses the public MVP
- WHEN ecosystem promotional content is shown
- THEN NEXUS and IDEC appear as teaser experiences aligned to Urbaterra in Ecuador

#### Scenario: Keep teaser copy product-facing

- GIVEN ecosystem banners are rendered
- WHEN the user reads them
- THEN the copy is primarily Spanish and framed as promotional, not operational

### Requirement: No Real Ecosystem Integration in Slice One

The system SHALL NOT implement live credits, construction workflows, or other long-term ecosystem modules in this slice. Ecosystem references MAY guide users toward contact or discovery flows, but they MUST remain non-functional cues.

#### Scenario: Prevent live module behavior

- GIVEN a visitor interacts with an ecosystem promo section
- WHEN the section is explored
- THEN it behaves as a teaser or handoff cue rather than a real integrated module

#### Scenario: Keep first-slice scope contained

- GIVEN additional ecosystem ideas exist beyond NEXUS and IDEC
- WHEN first-slice content is specified
- THEN those modules remain out of scope except for non-functional banners or cues
