# Copilot Instructions

## Project Context

This project includes a frontend application that requires reliable end-to-end testing for the Position recruitment workflow.

Copilot should prioritize test quality, maintainability, and minimal changes to existing application behavior.

## General Rules

- Follow the existing project architecture.
- Do not introduce unnecessary refactors.
- Do not change business logic unless strictly required for testability.
- Prefer small, focused changes.
- Keep code readable and maintainable.
- Use existing services, routes, and components whenever possible.
- Avoid inventing new APIs if the project already has existing endpoints.

## Testing Strategy

- Use Cypress for end-to-end testing.
- Use Cucumber/Gherkin only for business-readable scenarios.
- Mock backend responses with `cy.intercept()` when deterministic data is needed.
- Validate relevant backend requests when testing user interactions.
- Keep tests isolated and independent from real backend data.
- Avoid flaky selectors and timing-dependent assertions.

## Selectors

- Prefer stable `data-testid` attributes.
- Do not rely on CSS classes for testing.
- Do not rely on DOM structure when a stable selector can be used.
- Do not rely only on visible text if the text may change.

## Cypress Rules

- Tests should be deterministic.
- Use explicit assertions.
- Avoid arbitrary waits such as `cy.wait(1000)`.
- Prefer waiting for network aliases or visible UI states.
- Reuse mock data and helpers when possible.
- Keep test files focused on user flows.

## Cucumber/Gherkin Rules

- Feature files should describe behavior, not implementation.
- Scenarios should be understandable by non-technical stakeholders.
- Step definitions should use Cypress implementation details.
- Avoid duplicating the same logic across multiple steps.
- Keep Given/When/Then steps clear and reusable.

## Drag and Drop

- Use a stable Cypress-compatible approach for drag and drop.
- Prefer reusable custom commands for complex interactions.
- Validate both the visual result and the backend update request.

## Documentation

When adding or changing E2E tests, update the documentation with:

- setup instructions
- execution commands
- covered scenarios
- relevant assumptions
- prompts or AI-assisted decisions if applicable