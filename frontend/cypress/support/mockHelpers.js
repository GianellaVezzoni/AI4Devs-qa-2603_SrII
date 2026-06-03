// ---------------------------------------------------------------------------
// Reusable API mock commands for the Position recruitment workflow.
//
// These commands wrap cy.intercept() so that any Cypress spec or Cucumber
// step definition can set up consistent, deterministic mocks with a single
// call — without duplicating URL patterns or fixture references.
//
// Usage in .spec.js:
//   beforeEach(() => {
//     cy.mockPositionWorkflow(1);
//     cy.mockCandidateDetails(1);
//     cy.mockCandidatePhaseUpdate(1);
//   });
//
// Usage in Cucumber step definitions:
//   Given('...', () => {
//     cy.mockPositionWorkflow(1);
//     cy.mockCandidateDetails(1);
//     cy.mockCandidatePhaseUpdate(1);
//   });
// ---------------------------------------------------------------------------

/**
 * Intercepts the two GET requests needed to render a position's kanban board.
 *
 * Aliases created:
 *   @getInterviewFlow  — GET /positions/:id/interviewFlow
 *   @getCandidates     — GET /positions/:id/candidates
 *
 * Fixtures used: interviewFlow.json, candidates.json
 *
 * @param {number} positionId
 */
Cypress.Commands.add('mockPositionWorkflow', (positionId) => {
  cy.intercept('GET', `**/positions/${positionId}/interviewFlow`, {
    fixture: 'interviewFlow.json',
  }).as('getInterviewFlow');

  cy.intercept('GET', `**/positions/${positionId}/candidates`, {
    fixture: 'candidates.json',
  }).as('getCandidates');
});

/**
 * Intercepts the GET request for a candidate's full profile.
 * Used when a candidate card is clicked to open the details panel.
 *
 * Alias created:
 *   @getCandidateDetails  — GET /candidates/:id
 *
 * Fixture used: candidateDetails.json
 *
 * @param {number|string} candidateId
 */
Cypress.Commands.add('mockCandidateDetails', (candidateId) => {
  cy.intercept('GET', `**/candidates/${candidateId}`, {
    fixture: 'candidateDetails.json',
  }).as('getCandidateDetails');
});

/**
 * Intercepts the PUT request that persists a candidate's phase change.
 * Call cy.wait('@updateCandidateStep') to assert the request body.
 *
 * Alias created:
 *   @updateCandidateStep  — PUT /candidates/:id
 *
 * @param {number|string} candidateId
 */
Cypress.Commands.add('mockCandidatePhaseUpdate', (candidateId) => {
  cy.intercept('PUT', `**/candidates/${candidateId}`, {
    statusCode: 200,
    body: { success: true },
  }).as('updateCandidateStep');
});
