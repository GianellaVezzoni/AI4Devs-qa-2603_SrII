// Custom Cypress commands for the Position recruitment workflow.

// ---------------------------------------------------------------------------
// dragCandidate — mouse-based drag
//
// Simulates a mouse drag compatible with react-beautiful-dnd v13.
//
// react-beautiful-dnd listens to:
//   - mousedown on the draggable element (to start the drag)
//   - mousemove on the WINDOW to track movement (not on the element)
//   - mouseup anywhere to drop
//
// Strategy:
//   1. mousedown on source to initiate
//   2. mousemove on source with small offset to cross the drag threshold
//   3. mousemove on body (simulates cursor traveling across the page)
//   4. mouseover + mousemove on target droppable (triggers over detection)
//   5. mouseup on target to drop
//
// NOTE: If this command is unreliable in headless CI, use dragCandidateWithKeyboard
// instead, which uses react-beautiful-dnd's accessibility keyboard API.
//
// Usage:
//   cy.dragCandidate('candidate-card-1', 'Technical Interview')
//
// @param {string} candidateTestId   - data-testid of the candidate card
// @param {string} targetColumnTitle - stage.title of the target column
// ---------------------------------------------------------------------------
Cypress.Commands.add('dragCandidate', (candidateTestId, targetColumnTitle) => {
  cy.get(`[data-testid="${candidateTestId}"]`).then(($source) => {
    cy.get(`[data-testid="stage-droppable-${targetColumnTitle}"]`).then(($target) => {
      const sourceRect = $source[0].getBoundingClientRect();
      const targetRect = $target[0].getBoundingClientRect();

      const fromX = sourceRect.left + sourceRect.width / 2;
      const fromY = sourceRect.top + sourceRect.height / 2;
      const toX = targetRect.left + targetRect.width / 2;
      const toY = targetRect.top + targetRect.height / 2;

      // 1. Initiate drag
      cy.wrap($source).trigger('mousedown', {
        button: 0, clientX: fromX, clientY: fromY, force: true,
      });

      // 2. Cross the drag activation threshold (small move on the source element)
      cy.wrap($source).trigger('mousemove', {
        button: 0, clientX: fromX + 5, clientY: fromY + 5, force: true,
      });

      // 3. Travel across the page — react-beautiful-dnd listens on window/body during drag
      cy.get('body').trigger('mousemove', {
        button: 0, clientX: toX, clientY: toY, force: true,
      });

      // 4. Enter the target droppable zone
      cy.wrap($target)
        .trigger('mouseover', { button: 0, clientX: toX, clientY: toY, force: true })
        .trigger('mousemove', { button: 0, clientX: toX, clientY: toY, force: true });

      // 5. Release to drop
      cy.wrap($target).trigger('mouseup', {
        button: 0, clientX: toX, clientY: toY, force: true,
      });
    });
  });
});

// ---------------------------------------------------------------------------
// dragCandidateWithKeyboard — keyboard-based drag (recommended for CI/headless)
//
// Uses react-beautiful-dnd's built-in accessibility keyboard API.
// This approach does not depend on pixel coordinates and works reliably
// in headless Chrome.
//
// Keyboard sequence used by react-beautiful-dnd:
//   Space  → lift the card (focus must be on the drag handle)
//   ArrowRight / ArrowLeft → move between columns (horizontal layout)
//   Space  → drop the card at the current position
//
// After lift, react-beautiful-dnd moves keyboard event listeners to the window.
// Subsequent key events are therefore dispatched on document.body.
//
// Usage:
//   cy.dragCandidateWithKeyboard('candidate-card-1', 1)   // move 1 col right
//   cy.dragCandidateWithKeyboard('candidate-card-2', -1)  // move 1 col left
//
// @param {string} candidateTestId - data-testid of the candidate card
// @param {number} columnSteps     - columns to move (positive = right, negative = left)
// ---------------------------------------------------------------------------
Cypress.Commands.add('dragCandidateWithKeyboard', (candidateTestId, columnSteps) => {
  const SPACE = { key: ' ', keyCode: 32, which: 32, code: 'Space' };
  const ARROW_RIGHT = { key: 'ArrowRight', keyCode: 39, which: 39, code: 'ArrowRight' };
  const ARROW_LEFT = { key: 'ArrowLeft', keyCode: 37, which: 37, code: 'ArrowLeft' };

  const arrowKey = columnSteps >= 0 ? ARROW_RIGHT : ARROW_LEFT;
  const steps = Math.abs(columnSteps);

  // Focus and lift
  cy.get(`[data-testid="${candidateTestId}"]`)
    .focus()
    .trigger('keydown', { ...SPACE, force: true });

  // Navigate between columns — events go to body after lift
  for (let i = 0; i < steps; i++) {
    cy.get('body').trigger('keydown', { ...arrowKey, force: true });
  }

  // Drop
  cy.get('body').trigger('keydown', { ...SPACE, force: true });
});

