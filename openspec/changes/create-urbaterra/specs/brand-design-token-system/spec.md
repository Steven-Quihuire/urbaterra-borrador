# brand-design-token-system Specification

## Purpose

Define the editable brand token layer for Urbaterra visual theming.

## Requirements

### Requirement: Central Token Source

The system MUST keep brand colors and typography in a dedicated token file or token layer. Brand colors SHALL be editable from that central source instead of requiring per-page manual updates.

#### Scenario: Update colors from the token layer

- GIVEN a maintainer changes a brand color token
- WHEN public routes consume that token set
- THEN the updated color becomes available without changing route-specific page contracts

#### Scenario: Update typography from the token layer

- GIVEN a maintainer changes a typography token
- WHEN public UI renders with the shared token set
- THEN the typography change is sourced from the same dedicated token layer

### Requirement: Future Mode Extensibility

The token system SHOULD support future visual modes or theme expansion without redefining the public-route requirements. Route-specific variants MAY exist, but hard-coded brand colors outside the token layer SHALL NOT be required for normal theming.

#### Scenario: Support route-specific variants

- GIVEN two routes need distinct visual treatment
- WHEN they use route-specific variants
- THEN those variants still inherit editable brand tokens from the shared token layer

#### Scenario: Avoid hard-coded color dependence

- GIVEN a future theme adjustment
- WHEN maintainers review the visual system
- THEN normal brand-color changes do not depend on scattered hard-coded page values
