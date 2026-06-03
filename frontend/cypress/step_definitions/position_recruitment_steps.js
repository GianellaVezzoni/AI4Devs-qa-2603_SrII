import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';

// ---------------------------------------------------------------------------
// Test data constants — aligned with fixture files
// ---------------------------------------------------------------------------

const POSITION_ID = 1;

const STAGES = {
  SCREENING: 'Screening',
  TECHNICAL: 'Technical Interview',
  HR: 'HR Interview',
};

// Alice Smith — candidateId: 1, applicationId: 101, starts in Screening
const ALICE = { id: '1', applicationId: 101 };

// Bob Johnson — candidateId: 2, starts in Technical Interview
const BOB = { id: '2' };

// Target stage for the drag scenarios
const TARGET_STAGE = STAGES.TECHNICAL;
const TARGET_STAGE_ID = 2; // id of Technical Interview in interviewFlow.json

// Alice starts in Screening (column index 0).
// Target is Technical Interview (column index 1) → 1 step right.
const ALICE_COLUMN_STEPS_TO_TARGET = 1;

// ---------------------------------------------------------------------------
// Background
// ---------------------------------------------------------------------------

Given('a position exists with recruitment phases and assigned candidates', () => {
  cy.mockPositionWorkflow(POSITION_ID);
  cy.mockCandidateDetails(ALICE.id);
  cy.mockCandidatePhaseUpdate(ALICE.id);
});

// ---------------------------------------------------------------------------
// When steps
// ---------------------------------------------------------------------------

When('I open the Position page', () => {
  cy.visit(`/positions/${POSITION_ID}`);
  cy.wait('@getInterviewFlow');
  cy.wait('@getCandidates');
  // Guard: ensure React has finished rendering candidate cards after both state updates.
  // Cypress retries this assertion, protecting against the fetchInterviewFlow/fetchCandidates
  // race condition in PositionDetails.js where fetchCandidates may run on an empty stages array.
  cy.get('[data-testid^="candidate-card-"]').should('have.length.at.least', 1);
});

When('I select a candidate', () => {
  cy.get(`[data-testid="candidate-card-${ALICE.id}"]`).click();
  cy.wait('@getCandidateDetails');
});

When('I move a candidate to a different recruitment phase', () => {
  // Use the keyboard API — react-beautiful-dnd's accessibility path.
  // This is more reliable than mouse events in headless/CI environments.
  // Alice is in Screening (col 0). Moving 1 step right lands in Technical Interview (col 1).
  cy.dragCandidateWithKeyboard(`candidate-card-${ALICE.id}`, ALICE_COLUMN_STEPS_TO_TARGET);
});

// ---------------------------------------------------------------------------
// Then steps
// ---------------------------------------------------------------------------

Then('the position title should be displayed', () => {
  cy.get('[data-testid="position-title"]')
    .should('be.visible')
    .and('not.be.empty');
});

Then('the recruitment phases should be visible', () => {
  cy.get('[data-testid="kanban-board"]').should('be.visible');
  cy.get(`[data-testid="stage-column-${STAGES.SCREENING}"]`).should('be.visible');
  cy.get(`[data-testid="stage-column-${TARGET_STAGE}"]`).should('be.visible');
  cy.get(`[data-testid="stage-column-${STAGES.HR}"]`).should('be.visible');
});

Then('each candidate should appear in their assigned recruitment phase', () => {
  // Alice is in Screening
  cy.get(`[data-testid="stage-droppable-${STAGES.SCREENING}"]`)
    .find(`[data-testid="candidate-card-${ALICE.id}"]`)
    .should('be.visible');

  // Bob is in Technical Interview
  cy.get(`[data-testid="stage-droppable-${TARGET_STAGE}"]`)
    .find(`[data-testid="candidate-card-${BOB.id}"]`)
    .should('be.visible');
});

Then('the candidate details panel should open', () => {
  cy.get('[data-testid="candidate-details-panel"]').should('be.visible');
});

Then('the candidate information should be displayed', () => {
  cy.get('[data-testid="candidate-details-panel"]').within(() => {
    cy.contains('Alice Smith').should('be.visible');
    cy.contains('alice.smith@example.com').should('be.visible');
  });
});

Then('the candidate should appear in the new recruitment phase', () => {
  cy.get(`[data-testid="stage-droppable-${TARGET_STAGE}"]`)
    .find(`[data-testid="candidate-card-${ALICE.id}"]`)
    .should('be.visible');
});

Then('the candidate phase update should be sent to the backend', () => {
  cy.wait('@updateCandidateStep').its('request.body').should('deep.equal', {
    applicationId: ALICE.applicationId,
    currentInterviewStep: TARGET_STAGE_ID,
  });
});
