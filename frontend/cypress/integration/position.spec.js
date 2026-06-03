// =============================================================================
// Position recruitment workflow — Cypress E2E spec
//
// These tests verify the Position kanban board end-to-end, covering:
//   - page loading
//   - title display
//   - phase column display
//   - candidate card placement per phase
//   - drag-and-drop between phases (visual result)
//   - backend update request after a phase change
//
// All backend responses are mocked with cy.intercept() via reusable commands
// in cypress/support/mockHelpers.js. Drag-and-drop uses cy.dragCandidateWithKeyboard
// from cypress/support/commands.js — the keyboard API path of react-beautiful-dnd,
// which is deterministic in headless environments.
//
// Fixtures consumed:
//   cypress/fixtures/interviewFlow.json — stage definitions for position 1
//   cypress/fixtures/candidates.json    — Alice (Screening) and Bob (Technical Interview)
// =============================================================================

// ---------------------------------------------------------------------------
// Test data — aligned with fixtures so tests never depend on real backend data
// ---------------------------------------------------------------------------
const POSITION_ID = 1;

const STAGES = {
  SCREENING: 'Screening',
  TECHNICAL: 'Technical Interview',
  HR: 'HR Interview',
};

// Alice Smith — candidateId: 1, applicationId: 101, starts in Screening (col 0)
const ALICE = { id: '1', applicationId: 101 };

// Bob Johnson — candidateId: 2, starts in Technical Interview (col 1)
const BOB = { id: '2' };

// Alice moves from Screening (col 0) → Technical Interview (col 1): 1 step right
const TARGET_STAGE = STAGES.TECHNICAL;
const TARGET_STAGE_ID = 2; // id of "Technical Interview" in interviewFlow.json fixture
const ALICE_COLUMN_STEPS_TO_TARGET = 1;

// ---------------------------------------------------------------------------
// Suite
// ---------------------------------------------------------------------------
describe('Position recruitment workflow', () => {
  beforeEach(() => {
    // Set up all intercepts BEFORE visiting the page so no requests are missed.
    cy.mockPositionWorkflow(POSITION_ID);
    cy.mockCandidatePhaseUpdate(ALICE.id);

    cy.visit(`/positions/${POSITION_ID}`);

    // Wait for both data-loading requests to complete before each test assertion.
    // This avoids timing-dependent failures without using arbitrary waits.
    cy.wait('@getInterviewFlow');
    cy.wait('@getCandidates');

    // Guard: wait for candidate cards to be rendered before any test runs.
    // PositionDetails.js runs fetchInterviewFlow and fetchCandidates concurrently.
    // If fetchCandidates resolves before fetchInterviewFlow sets the stages state,
    // the functional setStages update runs on an empty array and candidates are lost.
    // This Cypress assertion retries until cards appear, absorbing that race condition.
    cy.get('[data-testid^="candidate-card-"]').should('have.length.at.least', 1);
  });

  // ---------------------------------------------------------------------------
  // 1. Page loading
  // ---------------------------------------------------------------------------
  it('loads the Position page', () => {
    cy.get('[data-testid="position-details-page"]').should('be.visible');
  });

  // ---------------------------------------------------------------------------
  // 2. Position title
  // ---------------------------------------------------------------------------
  it('displays the position title', () => {
    cy.get('[data-testid="position-title"]')
      .should('be.visible')
      .and('not.be.empty');
  });

  // ---------------------------------------------------------------------------
  // 3. Phase columns
  // ---------------------------------------------------------------------------
  it('displays all recruitment phase columns', () => {
    cy.get('[data-testid="kanban-board"]').should('be.visible');

    cy.get(`[data-testid="stage-column-${STAGES.SCREENING}"]`).should('be.visible');
    cy.get(`[data-testid="stage-column-${TARGET_STAGE}"]`).should('be.visible');
    cy.get(`[data-testid="stage-column-${STAGES.HR}"]`).should('be.visible');
  });

  // ---------------------------------------------------------------------------
  // 4. Candidate cards in the correct phase
  // ---------------------------------------------------------------------------
  it('shows each candidate card in its assigned phase column', () => {
    // Alice is in Screening
    cy.get(`[data-testid="stage-droppable-${STAGES.SCREENING}"]`)
      .find(`[data-testid="candidate-card-${ALICE.id}"]`)
      .should('be.visible');

    // Bob is in Technical Interview
    cy.get(`[data-testid="stage-droppable-${TARGET_STAGE}"]`)
      .find(`[data-testid="candidate-card-${BOB.id}"]`)
      .should('be.visible');
  });

  // ---------------------------------------------------------------------------
  // 5. Moving a candidate — visual result
  // ---------------------------------------------------------------------------
  it('moves a candidate card to the destination phase column', () => {
    cy.dragCandidateWithKeyboard(
      `candidate-card-${ALICE.id}`,
      ALICE_COLUMN_STEPS_TO_TARGET
    );

    cy.get(`[data-testid="stage-droppable-${TARGET_STAGE}"]`)
      .find(`[data-testid="candidate-card-${ALICE.id}"]`)
      .should('be.visible');
  });

  // ---------------------------------------------------------------------------
  // 6. Moving a candidate — backend update request
  // ---------------------------------------------------------------------------
  it('sends the correct phase update request to the backend after a drag', () => {
    cy.dragCandidateWithKeyboard(
      `candidate-card-${ALICE.id}`,
      ALICE_COLUMN_STEPS_TO_TARGET
    );

    cy.wait('@updateCandidateStep')
      .its('request.body')
      .should('deep.equal', {
        applicationId: ALICE.applicationId,
        currentInterviewStep: TARGET_STAGE_ID,
      });
  });
});
