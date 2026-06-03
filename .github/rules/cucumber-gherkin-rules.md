# Cucumber & Gherkin Rules

## Purpose

This document defines the standards for writing Gherkin features and Cucumber step definitions within this project.

The objective is to ensure that automated tests remain:

- Business-readable
- Maintainable
- Reusable
- Deterministic
- Aligned with user behavior
- Independent from implementation details

Feature files should serve as living documentation of the system behavior.

---

# Core Principles

## Business First

Feature files should describe business behavior, not technical implementation.

A Product Owner, QA Engineer, Developer, or Business Analyst should be able to understand a feature without reading the underlying code.

### Good Example

```gherkin
Scenario: Candidate moves to another recruitment phase
  Given a candidate is in the Screening phase
  When the recruiter moves the candidate to Interview
  Then the candidate should appear in the Interview phase
```

### Bad Example

```gherkin
Scenario: Drag candidate card
  Given candidate-card-1 exists
  When I trigger mousemove events
  Then phase-column-2 contains candidate-card-1
```

---

# Feature Structure

Each feature should represent a business capability.

## Recommended Structure

```gherkin
Feature: Position recruitment workflow

  Background:
    Given the Position page contains recruitment phases

  Scenario: Candidate appears in the correct phase
    Given a candidate is assigned to Screening
    When I open the Position page
    Then the candidate should appear in the Screening phase

  Scenario: Candidate moves to another phase
    Given a candidate is assigned to Screening
    When I move the candidate to Interview
    Then the candidate should appear in Interview
```

---

# Naming Conventions

## Feature Names

Use business-oriented names.

### Good

```gherkin
Feature: Position recruitment workflow
Feature: Candidate phase management
Feature: Recruitment process tracking
```

### Avoid

```gherkin
Feature: Cypress tests
Feature: Position.spec.js
Feature: Drag and Drop Testing
```

---

## Scenario Names

Scenario names should describe user outcomes.

### Good

```gherkin
Scenario: Candidate appears in the correct recruitment phase
Scenario: Candidate can be moved to Interview
Scenario: Position page displays recruitment phases
```

### Avoid

```gherkin
Scenario: Verify GET endpoint
Scenario: Test PUT request
Scenario: Drag card
```

---

# Given / When / Then

## Given

Represents the initial state of the system.

### Examples

```gherkin
Given a candidate exists in the Screening phase
Given the Position page contains recruitment phases
Given there are candidates assigned to a position
```

### Avoid

```gherkin
Given I call the GET endpoint
Given the API returns status 200
```

---

## When

Represents an action performed by the user.

### Examples

```gherkin
When I open the Position page
When I move the candidate to Interview
When the recruiter updates the candidate phase
```

### Avoid

```gherkin
When I click button number 2
When I trigger dragStart
```

---

## Then

Represents the expected outcome.

### Examples

```gherkin
Then the candidate should appear in Interview
Then the Position title should be displayed
Then the recruitment phases should be visible
```

### Avoid

```gherkin
Then the DOM should contain div number 3
Then the state variable should equal true
```

---

## And

Used for additional context or expectations.

### Example

```gherkin
Then the candidate should appear in Interview
And the candidate phase should be updated
```

---

# Background Usage

Use Background only when the setup is shared by every scenario.

## Good Example

```gherkin
Background:
  Given the Position page has mocked backend data
```

## Avoid

Large technical backgrounds containing implementation details.

### Bad Example

```gherkin
Background:
  Given the API returns a response
  And the browser loads scripts
  And Cypress intercepts requests
  And the page is rendered
```

---

# Business Language

Use domain terminology.

## Preferred Vocabulary

```text
Position
Candidate
Recruitment Phase
Interview
Offer
Screening
Recruiter
Application
Hiring Process
```

## Avoid Technical Vocabulary

```text
DOM
Selector
Request Body
Payload
API Call
HTML Element
Drag Event
Mouse Event
Component State
```

---

# Scenario Design Rules

## One Behavior Per Scenario

### Good

```gherkin
Scenario: Candidate moves to Interview
```

### Bad

```gherkin
Scenario: Candidate moves to Interview, receives an offer and gets hired
```

---

## Keep Scenarios Short

Recommended:

```gherkin
Given ...
When ...
Then ...
```

Avoid very long scenarios.

---

## Avoid Duplication

If two scenarios test the same behavior, merge them or parameterize them.

### Good

```gherkin
Scenario Outline: Candidate appears in the assigned phase

  Given a candidate is assigned to <Phase>
  When I open the Position page
  Then the candidate should appear in <Phase>

Examples:
  | Phase      |
  | Screening  |
  | Interview  |
  | Offer      |
```

---

# Scenario Outlines

Use Scenario Outlines when testing the same behavior with multiple inputs.

## Example

```gherkin
Scenario Outline: Candidate is displayed in the correct phase

  Given a candidate is assigned to <Phase>
  When I open the Position page
  Then the candidate should appear in <Phase>

Examples:
  | Phase      |
  | Screening  |
  | Interview  |
  | Offer      |
```

Avoid creating separate scenarios for identical logic.

---

# Step Definition Rules

## Reusability

Step definitions should be reusable.

### Good

```gherkin
When I move the candidate to Interview
```

### Bad

```gherkin
When I move John Doe from Screening to Interview using the first card
```

---

## Keep Logic Out of Feature Files

Feature files describe behavior.

Step definitions implement behavior.

### Feature

```gherkin
When I move the candidate to Interview
```

### Step Definition

```js
When('I move the candidate to Interview', () => {
  // Cypress implementation
});
```

---

# Data Management

## Deterministic Data

Use stable and predictable test data.

### Good

```gherkin
Given a candidate named John Doe exists in Screening
```

### Bad

```gherkin
Given a random candidate exists
```

---

## Minimal Data

Only create the data required for the scenario.

Avoid unnecessary complexity.

---

# Anti-Patterns

Do not:

- Reference CSS selectors.
- Reference DOM structure.
- Reference component names.
- Reference Cypress commands.
- Reference API payloads.
- Reference HTML elements.
- Use implementation details.
- Duplicate scenarios.
- Mix multiple behaviors into one scenario.

---

## Bad Example

```gherkin
Scenario: Verify candidate card

  Given candidate-card-1 exists
  When I trigger dragStart
  Then div number 2 contains candidate-card-1
```

---

## Good Example

```gherkin
Scenario: Candidate moves to Interview

  Given a candidate is in Screening
  When I move the candidate to Interview
  Then the candidate should appear in Interview
```

---

# Review Checklist

Before merging a feature file:

- [ ] Uses business language.
- [ ] Avoids technical implementation details.
- [ ] Uses clear Given/When/Then structure.
- [ ] Contains deterministic scenarios.
- [ ] Uses reusable steps.
- [ ] Avoids duplication.
- [ ] Focuses on user behavior.
- [ ] Can be understood by non-technical stakeholders.

---

# Definition of Done

A Gherkin feature is considered complete when:

- It documents a business capability.
- It is understandable by technical and non-technical audiences.
- It contains no implementation details.
- It maps to reusable step definitions.
- It supports deterministic automated execution.
- It remains maintainable as the application evolves.
- It serves as living documentation for the recruitment workflow.