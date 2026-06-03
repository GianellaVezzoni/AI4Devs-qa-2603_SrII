## Prompt 1 - Analizar proyecto
Analyze the frontend project structure and identify how the `position` page is implemented, including:

- routes
- components involved
- API/services used
- state management
- drag and drop implementation
- existing selectors or missing selectors needed for E2E testing

Before answering, review and follow the guidance from:

- .github/copilot-instructions.md
- .github/agents/qa-automation-agent.md
- .github/rules/cypress-testing-rules.md
- .github/rules/cucumber-gherkin-rules.md

Do not modify any files yet.

At the end, provide:

1. Architecture summary
2. Files involved in the Position workflow
3. Testing risks or challenges
4. Files that should be updated to add Cypress E2E tests for the Position feature

## Prompt 2 - Configurar cypress
Configure Cypress for end-to-end testing in the frontend project.

Before making changes, review and follow the guidance from:

- .github/copilot-instructions.md
- .github/agents/qa-automation-agent.md
- .github/rules/cypress-testing-rules.md
- .github/rules/cucumber-gherkin-rules.md

Requirements:

- Install and configure Cypress if it is not already present.
- Create or update the Cypress configuration.
- Use the local frontend URL as the base URL.
- Store E2E tests under `cypress/integration`.
- Add useful npm scripts to package.json for opening and running Cypress.
- Keep the setup compatible with future Cucumber/Gherkin integration.
- Do not create tests yet.
- Do not change any application logic.

At the end, provide:

1. Files created or modified
2. Commands to install dependencies
3. Commands to open and run Cypress
4. Any assumptions made

## Prompt 3 - Agregar test id a los componentes
Review the Position workflow implementation and add stable data-testid attributes where necessary.

Before making changes, review and follow the guidance from:

- .github/copilot-instructions.md
- .github/agents/qa-automation-agent.md
- .github/rules/cypress-testing-rules.md
- .github/rules/cucumber-gherkin-rules.md

Selectors should be available for:

- Position page container
- Position title
- Recruitment phase columns
- Droppable areas
- Candidate cards
- Candidate names
- Loading states if applicable
- Error states if applicable

Rules:

- Do not rely on CSS classes.
- Do not rely on DOM hierarchy.
- Do not change business behavior.
- Do not refactor unrelated code.
- Keep selector names readable and consistent.

At the end, provide:

1. Files modified
2. List of data-testid attributes added
3. Reason for each selector
4. Any assumptions made

## Prompt 4 - Agregar cucumber en escritura gherkin
Add Cucumber/Gherkin support to the Cypress E2E setup.

Before making changes, review and follow the guidance from:

- .github/copilot-instructions.md
- .github/agents/qa-automation-agent.md
- .github/rules/cypress-testing-rules.md
- .github/rules/cucumber-gherkin-rules.md

Requirements:

- Install the required Cypress Cucumber preprocessor dependencies.
- Configure Cypress to support `.feature` files.
- Keep compatibility with existing `.spec.js` Cypress tests.
- Store feature files in a clear and maintainable folder structure.
- Store step definitions separately from feature files.
- Do not create feature files yet.
- Do not create step definitions yet.
- Do not change application logic.

At the end, provide:

1. Files created or modified
2. Dependencies added
3. Final Cypress/Cucumber folder structure
4. Commands to run Cypress with `.feature` support
5. Any assumptions made

## Prompt 5 - Creacion de primer escenario
Create a business-oriented Gherkin feature file for the Position recruitment workflow.

Before making changes, review and follow the guidance from:

- .github/copilot-instructions.md
- .github/agents/qa-automation-agent.md
- .github/rules/cypress-testing-rules.md
- .github/rules/cucumber-gherkin-rules.md

Requirements:

- Create a Position feature file.
- Cover the following scenarios:
  - Position page loads successfully.
  - Recruitment phases are displayed.
  - Candidates appear in the correct recruitment phase.
  - A candidate can be moved to another recruitment phase.
  - The candidate phase update is sent to the backend.

Rules:

- Use business-readable language.
- Avoid Cypress-specific language.
- Avoid selectors in the feature file.
- Avoid implementation details.
- Keep scenarios concise and deterministic.
- Do not create step definitions yet.

At the end, provide:

1. Feature file created
2. Scenarios covered
3. Reasoning behind the scenario design
4. Any assumptions made

## Prompt 6 - Creacion de steps
Create reusable Cypress step definitions for the Position recruitment workflow feature.

Before making changes, review and follow the guidance from:

- .github/copilot-instructions.md
- .github/agents/qa-automation-agent.md
- .github/rules/cypress-testing-rules.md
- .github/rules/cucumber-gherkin-rules.md

Requirements:

- Implement all steps required by the Position feature file.
- Use stable data-testid selectors.
- Use reusable Cypress helpers where appropriate.
- Use cy.intercept() to mock backend responses.
- Keep test data deterministic.
- Avoid arbitrary waits.
- Validate visible UI behavior.
- Validate the backend update request when a candidate moves to another phase.
- Do not change application logic.

At the end, provide:

1. Step definition files created or modified
2. Mocking strategy used
3. Selectors used
4. Scenarios now executable
5. Any assumptions made

## Prompt 7 - Refactorizar 
Refactor the Cypress mocking strategy for the Position recruitment workflow.

Before making changes, review and follow the guidance from:

- .github/copilot-instructions.md
- .github/agents/qa-automation-agent.md
- .github/rules/cypress-testing-rules.md
- .github/rules/cucumber-gherkin-rules.md

Requirements:

- Create reusable mock data for the Position workflow.
- Create reusable helpers or commands for API intercepts.
- Mock the endpoints used by the Position page.
- Mock the candidate phase update request.
- Keep mock data aligned with the real API response shape.
- Avoid duplicating cy.intercept() logic across tests and step definitions.
- Keep the implementation readable and maintainable.
- Do not change application logic.

At the end, provide:

1. Files created or modified
2. Mock data created
3. Intercepts created
4. How the mocks are reused by Cypress specs and Cucumber steps
5. Any assumptions made

## Prompt 8 - test para el proceso drag and drop
Review and improve the Cypress drag-and-drop testing strategy for the Position recruitment workflow.

Before making changes, review and follow the guidance from:

- .github/copilot-instructions.md
- .github/agents/qa-automation-agent.md
- .github/rules/cypress-testing-rules.md
- .github/rules/cucumber-gherkin-rules.md

Requirements:

- Identify the drag-and-drop library used by the Position page.
- Implement a stable Cypress-compatible way to move a candidate card between recruitment phases.
- Create a reusable custom command or helper if needed.
- Avoid arbitrary waits.
- Validate that the candidate appears in the destination phase.
- Validate that the candidate phase update request is sent to the backend.
- Reuse existing mock helpers and fixtures.
- Keep the solution maintainable.
- Do not change application logic.

At the end, provide:

1. Drag-and-drop strategy used
2. Files created or modified
3. Custom commands or helpers added
4. How the movement is validated in the UI
5. How the backend update is validated
6. Any assumptions made

## Prompt 9 - Crear archivo position.spec.json
Create the Cypress E2E test file required for the Position recruitment workflow.

Before making changes, review and follow the guidance from:

- .github/copilot-instructions.md
- .github/agents/qa-automation-agent.md
- .github/rules/cypress-testing-rules.md
- .github/rules/cucumber-gherkin-rules.md

Expected file:

cypress/integration/position.spec.js

Requirements:

- Cover Position page loading.
- Verify the Position title is displayed.
- Verify recruitment phase columns are displayed.
- Verify candidate cards appear in the correct phase column.
- Simulate moving a candidate from one phase to another.
- Verify the candidate appears in the destination phase.
- Verify the candidate phase update request is sent to the backend.
- Reuse existing mock data, intercept helpers, and drag-and-drop helpers.
- Avoid duplicated logic already implemented for Cucumber.
- Avoid arbitrary waits.
- Do not depend on real backend data.
- Do not change application logic.

At the end, provide:

1. Files created or modified
2. Scenarios covered
3. Helpers reused
4. Commands to execute the Cypress spec
5. Any assumptions made

## Prompt 10 - revision QA
Act as the QA Automation Agent defined in:

.github/agents/qa-automation-agent.md

Review the complete Cypress and Cucumber implementation for the Position recruitment workflow.

Before making changes, also review and follow:

- .github/copilot-instructions.md
- .github/rules/cypress-testing-rules.md
- .github/rules/cucumber-gherkin-rules.md

Evaluate:

- Cypress configuration
- Cucumber configuration
- feature file quality
- step definitions quality
- selector strategy
- mock strategy
- fixture quality
- drag-and-drop stability
- position.spec.js coverage
- test isolation
- flaky test risks
- duplicated logic
- documentation gaps

Requirements:

- Identify issues or improvement opportunities.
- Apply fixes where necessary.
- Do not change application business logic.
- Do not remove required coverage.
- Keep tests deterministic and maintainable.

At the end, provide:

1. Issues found
2. Improvements applied
3. Files modified
4. Remaining risks, if any
5. Commands to validate the final implementation

## Prompt 11 - Documentacion final
Perform a final validation of the complete AI-assisted E2E testing implementation.

Before making changes, review and follow:

- .github/copilot-instructions.md
- .github/agents/qa-automation-agent.md
- .github/rules/cypress-testing-rules.md
- .github/rules/cucumber-gherkin-rules.md

Validate:

- .github AI testing governance files
- Cypress configuration
- Cucumber/Gherkin configuration
- feature files
- step definitions
- fixtures and mock helpers
- custom commands or drag-and-drop helpers
- cypress/integration/position.spec.js
- package.json scripts
- data-testid selectors
- backend request validation
- test isolation
- absence of arbitrary waits
- no unnecessary business logic changes

Requirements:

- Run or explain the commands required to validate the implementation.
- Fix any issues found.
- Ensure the solution can run locally without manual corrections.
- Do not modify business logic unless strictly necessary for testability.

At the end, provide:

1. Final validation summary
2. Files checked
3. Issues found and fixed
4. Commands to run the full test suite
5. Remaining risks, if any