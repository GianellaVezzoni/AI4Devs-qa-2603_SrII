# Pull Request

## Summary

Provide a brief description of the changes introduced in this pull request.

### What was implemented?

-

### Why was it implemented?

-

---

## Type of Change

Select all that apply.

- [ ] New Feature
- [ ] Bug Fix
- [ ] Refactor
- [ ] Documentation
- [ ] Cypress E2E Tests
- [ ] Cucumber / Gherkin Tests
- [ ] Test Infrastructure
- [ ] CI/CD Update
- [ ] Performance Improvement

---

## Related Requirement

Describe the requirement, user story, issue, or business need addressed by this change.

-

---

## Functional Validation

Verify the following before submitting:

- [ ] Application builds successfully.
- [ ] Existing functionality was not broken.
- [ ] New functionality works as expected.
- [ ] Manual validation was performed.

### Validation Notes

-

---

## Cypress Validation

Complete the checklist if Cypress tests were added or modified.

- [ ] Cypress configuration is valid.
- [ ] Tests run successfully locally.
- [ ] Tests are deterministic.
- [ ] No arbitrary waits (`cy.wait(1000)`, etc.) were added.
- [ ] Stable selectors (`data-testid`) are used.
- [ ] Tests are isolated and independent.
- [ ] Important network requests are validated.
- [ ] Backend responses are mocked when appropriate.

### Cypress Commands Executed

```bash
npx cypress open
```

or

```bash
npx cypress run
```

---

## Cucumber / Gherkin Validation

Complete if feature files were added or modified.

- [ ] Feature files use business language.
- [ ] Scenarios describe behavior, not implementation.
- [ ] Step definitions are reusable.
- [ ] No duplicated scenarios exist.
- [ ] Feature files remain understandable by non-technical stakeholders.

### Feature Files Updated

-

---

## API Validation

Complete if the implementation interacts with backend services.

- [ ] API requests were validated.
- [ ] Request payloads were verified.
- [ ] Error scenarios were considered.
- [ ] Network interactions are covered by tests.

### Endpoints Impacted

| Method | Endpoint | Description |
|----------|----------|----------|
| | | |

---

## Position Workflow Validation

Complete if changes affect the Position recruitment flow.

- [ ] Position title is displayed correctly.
- [ ] Recruitment phases are displayed correctly.
- [ ] Candidates appear in the correct phase.
- [ ] Candidate phase movement works correctly.
- [ ] Backend update request is triggered correctly.
- [ ] Drag-and-drop behavior was tested.

---

## Documentation

- [ ] Documentation was updated.
- [ ] README was updated if needed.
- [ ] Setup instructions remain accurate.
- [ ] New commands were documented.

### Documentation Updated

-

---

## AI-Assisted Development

Complete if AI tools were used.

### Tools Used

- [ ] GitHub Copilot
- [ ] ChatGPT
- [ ] Other AI Assistant

### Validation

- [ ] AI-generated code was reviewed manually.
- [ ] AI-generated tests were validated manually.
- [ ] AI-generated documentation was reviewed.
- [ ] Final implementation follows repository standards.

### Notes

-

---

## Screenshots / Evidence

Attach screenshots, recordings, or test execution evidence when applicable.

### Evidence

-

---

## Risks

Describe any known risks or limitations.

-

---

## Deployment Impact

- [ ] No deployment impact.
- [ ] Frontend deployment required.
- [ ] Backend deployment required.
- [ ] Configuration changes required.

### Deployment Notes

-

---

## Final Checklist

Before requesting review:

- [ ] Code compiles successfully.
- [ ] Tests pass locally.
- [ ] Cypress tests pass.
- [ ] Documentation is updated.
- [ ] No debug code remains.
- [ ] No temporary logs remain.
- [ ] No unnecessary files were added.
- [ ] Naming conventions are respected.
- [ ] Repository standards are respected.
- [ ] Pull request is ready for review.

---

## Reviewer Notes

Additional context for reviewers:

-