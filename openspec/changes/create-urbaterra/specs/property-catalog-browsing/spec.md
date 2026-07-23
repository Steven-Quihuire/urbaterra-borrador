# property-catalog-browsing Specification

## Purpose

Define the ecommerce-style property browsing experience for Ecuador inventory on `/properties`.

## Requirements

### Requirement: Ecuador Mock Inventory Catalog

The system MUST provide exactly 12 mock property products for the first slice. Each product MUST use USD pricing and a realistic Ecuador location.

#### Scenario: Show the full mock catalog

- GIVEN a visitor opens `/properties`
- WHEN the default catalog loads
- THEN 12 mock property products are available with USD prices and Ecuador locations

#### Scenario: Preserve Ecuador-specific inventory framing

- GIVEN the catalog data is mock-only
- WHEN a property card is displayed
- THEN it still presents realistic Ecuador market context rather than generic or non-Ecuador locations

### Requirement: Commerce-Style Listing Layout

The system MUST render `/properties` as a browsing surface with left-side filters and right-side property cards. The route SHALL behave as an ecommerce-style catalog, not as an informational article or brochure page.

#### Scenario: Browse listings with filters and cards

- GIVEN a visitor opens `/properties`
- WHEN the listing page renders
- THEN filters appear on the left and property cards appear on the right

#### Scenario: Show a filter-result empty state

- GIVEN a visitor applies filters that match no properties
- WHEN the result set becomes empty
- THEN the page keeps the left-filter/right-results layout and shows a non-error empty browsing state
