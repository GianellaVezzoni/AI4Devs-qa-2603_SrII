# Cucumber & Gherkin Rules

## Purpose

Feature files should describe business behavior in a language understandable by:

- QA Engineers
- Developers
- Product Owners
- Business Stakeholders

Feature files are not implementation documents.

Implementation details belong in Step Definitions.

---

## Feature Design Principles

A feature should:

- Describe a business capability.
- Focus on user behavior.
- Remain readable by non-technical people.
- Avoid technical details.
- Avoid Cypress terminology.
- Avoid selector references.

---

## Feature Structure

### Recommended

```gherkin
Feature: Position recruitment workflow

  Background:
    Given the Position page contains recruitment phases

  Scenario: Candidate moves to another recruitment phase
    When I move a candidate to the Interview phase
    Then the candidate should appear in the Interview phase
    And the candidate phase should be updated in the backend
```

---

## Scenario Design

### Rules

- One business behavior per scenario.
- Keep scenarios concise.
- Use meaningful business language.
- Avoid testing multiple unrelated behaviors together.
- Keep scenarios deterministic.

### Good Example

```gherkin
Scenario: Candidate is displayed in the correct recruitment phase
  Given a candidate is in the Screening phase
  When I open the Position page
  Then the candidate should appear in the Screening phase
```

### Bad Example

```gherkin
Scenario: Candidate appears and drag and drop works and API returns success
```

---

## Given / When / Then

### Given

Represents the initial state.

### Examples

```gherkin
Given a candidate exists in the Screening phase
Given the Position page contains recruitment phases
```

---

### When

Represents a user action.

### Examples

```gherkin
When I open the Position page
When I move a candidate to another phase
```

---

### Then

Represents the expected outcome.

### Examples

```gherkin
Then the candidate should appear in the Interview phase
Then the phase update request should be sent
```

---

### And

Used for additional conditions.

### Example

```gherkin
Then the candidate should appear in the Interview phase
And the phase update request should be sent
```

---

## Background Usage

### Use Background When

The same setup is required for every scenario.

### Good Example

```gherkin
Background:
  Given the Position page has mocked backend data
```

### Avoid

Large backgrounds with many technical details.

---

## Naming Conventions

### Feature Names

```gherkin
Feature: Position recruitment workflow
Feature: Candidate phase management
```

### Scenario Names

```gherkin
Scenario: Candidate moves to another recruitment phase
Scenario: Position page displays recruitment phases
```

### Avoid

```gherkin
Scenario: Test drag and drop
Scenario: Verify PUT endpoint
```

---

## Step Definition Rules

### Rules

- Keep step definitions reusable.
- Keep step definitions focused.
- Avoid duplicate implementations.
- Use shared helpers when possible.
- Hide technical implementation from feature files.

### Good

```gherkin
When I move a candidate to another phase
```

### Bad

```gherkin
When I drag candidate-card-1 into phase-column-2
```

---

## Business Language

### Preferred

```gherkin
candidate
recruitment phase
position
interview
offer
screening
```

### Avoid

```gherkin
DOM
selector
API payload
request body
HTML element
```

---

## Test Data

### Rules

Use deterministic data.

### Example

```gherkin
Given a candidate named John Doe exists in the Screening phase
```

### Avoid

```gherkin
Given a random candidate exists
```

---

## Anti-Patterns

### Avoid

- Technical language.
- Cypress commands in feature files.
- CSS selectors.
- DOM references.
- Repeated scenarios.
- Multiple business behaviors in one scenario.
- Implementation details.

### Example of Bad Practice

```gherkin
Scenario: Drag candidate card
  Given I use data-testid candidate-card-1
  When I trigger mousemove
  Then the card exists inside div 2
```

---

## Scenario Quality Checklist

Before creating a scenario:

- [ ] Is it understandable by a Product Owner?
- [ ] Does it describe business behavior?
- [ ] Is it independent?
- [ ] Is it deterministic?
- [ ] Does it avoid implementation details?
- [ ] Is it concise?
- [ ] Is it reusable?
- [ ] Does it validate a meaningful outcome?

---

## Feature Quality Checklist

Before merging:

- [ ] Feature name is business-oriented.
- [ ] Scenarios are readable.
- [ ] No technical language is present.
- [ ] No duplicated scenarios exist.
- [ ] Background usage is appropriate.
- [ ] Step definitions can be reused.
- [ ] Business outcomes are clearly validated.

---

## Definition of Done

A Gherkin feature is considered complete when:

- It describes business behavior.
- It can be read by technical and non-technical stakeholders.
- It does not expose implementation details.
- It maps cleanly to reusable step definitions.
- It remains deterministic and maintainable.
- It contributes meaningful business documentation in addition to test automation.