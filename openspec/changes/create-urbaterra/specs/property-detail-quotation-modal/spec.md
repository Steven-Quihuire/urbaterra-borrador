# property-detail-quotation-modal Specification

## Purpose

Define the property modal flow for selected-property review and illustrative quotation on `/properties`.

## Requirements

### Requirement: Locked Property Modal Behavior

The system MUST open property details in a modal tied to the selected property. While the modal is open, the backdrop MUST be gray and non-clickable, background scrolling MUST be disabled, and the modal MUST expose both a details option and a quote-calculator option.

#### Scenario: Open the selected property in the modal

- GIVEN a visitor selects a property card on `/properties`
- WHEN the modal opens
- THEN the selected property is displayed with details and quote-calculator options

#### Scenario: Lock the page behind the modal

- GIVEN the property modal is open
- WHEN the visitor interacts with the backdrop or page scroll
- THEN the gray backdrop does not act as a click target and the background does not scroll

### Requirement: Illustrative Quote Calculator

The system MUST provide a mock quote calculator that MAY estimate entry amount, monthly payment, or financing path. The calculator MUST remain illustrative only and SHALL NOT promise approval, guaranteed returns, or guaranteed financing outcomes.

#### Scenario: Show an illustrative financing estimate

- GIVEN a visitor opens the quote-calculator option
- WHEN estimate inputs are provided
- THEN the modal shows a mock financing estimate without claiming real approval or returns

#### Scenario: Guard against misleading claims

- GIVEN the calculator is visible
- WHEN financing guidance is presented
- THEN the copy explicitly remains illustrative and avoids guaranteed approval or investment-return language
