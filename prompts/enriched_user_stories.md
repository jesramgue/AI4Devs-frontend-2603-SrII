# Enriched User Stories: Position Kanban Page

## Story 1: Visualize the Position Pipeline and Candidates

### User Story
As a recruiter, I want to open a position page and see the hiring pipeline with all active candidates organized by stage, so that I can understand the current status of the process at a glance.

### Context and Assumptions
- The page already exists within the global site layout, including shared header and footer elements.
- The positions list page already exists and can be used as the destination for the back navigation.
- The frontend can consume `GET /positions/:id/interviewFlow` to obtain the position name and ordered interview steps.
- The frontend can consume `GET /positions/:id/candidates` to obtain candidate cards for the selected position.
- The public API contract should remain unchanged.
- Any source-code refactor needed to support reuse, state normalization, or folder restructuring must be tracked separately.

### Acceptance Criteria
1. When a recruiter opens the position page for a valid position id, the page shows the position title at the top.
2. A back arrow is displayed to the left of the title and returns the user to the positions list page.
3. The page renders one column per interview step returned by `GET /positions/:id/interviewFlow`, preserving the backend order.
4. Each candidate returned by `GET /positions/:id/candidates` appears as a card inside the column matching `currentInterviewStep`.
5. Each candidate card shows the full candidate name and the average score.
6. If a column has no candidates, it still renders with its stage title and an empty-state placeholder or empty drop area.
7. The page handles loading and error states for the initial data fetch without exposing raw API errors to the user.

### Test Scenarios
1. Open a position with three interview steps and verify that the title, back arrow, three columns, and all candidate cards render in the expected stages.
2. Open a position where one or more stages have no candidates and verify that empty columns remain visible and usable.
3. Simulate a failure in `GET /positions/:id/interviewFlow` or `GET /positions/:id/candidates` and verify that the page shows a user-friendly error state.
4. Open a position with candidates whose average score is `0` and verify that `0` is displayed as a valid score instead of being hidden.

### Implementation Tasks
1. Define the page-level view model for position title, interview steps, and grouped candidate cards based on the existing API responses.
2. Implement the page header content with the back navigation control and position title.
3. Integrate the interview flow endpoint and map the returned steps into ordered kanban columns.
4. Integrate the candidates endpoint and place each candidate card in the correct column by matching `currentInterviewStep` to the interview step name.
5. Build the candidate card UI to display full name and average score consistently.
6. Add loading, error, and empty-column states for the board.
7. Add focused UI tests for board rendering, card placement, and initial fetch states.

### Edge Cases or Non-Goals
- Non-goal: editing candidate details from the card.
- Non-goal: changing the interview flow structure or creating new stages.
- Non-goal: refactoring shared layout, routing, or global state management.
- Edge case: the candidates endpoint may return stage names with no current matches in the board; unmatched candidates should be surfaced safely rather than silently discarded.

## Story 2: Move Candidates Between Stages with Drag and Drop

### User Story
As a recruiter, I want to drag a candidate card from one stage to another and persist the change, so that I can keep the hiring pipeline updated with minimal effort.

### Context and Assumptions
- Drag and drop will be performed within the position kanban page created in Story 1.
- The API contract remains unchanged and stage changes are persisted through `PUT /candidates/:id/stage`.
- The request body will use the backend contract exactly as documented for the selected application.
- The candidate identifier required by the update endpoint is available in the frontend data source or can be included in the page data without changing the public contract.
- Refactors to introduce a generic drag-and-drop architecture are out of scope for this story.

### Acceptance Criteria
1. A recruiter can drag a candidate card from one stage column to another.
2. Dropping a card into a different stage updates the UI to reflect the new stage.
3. After a successful drop, the frontend sends `PUT /candidates/:id/stage` with the correct candidate or application identifier and the destination interview step id.
4. If the update request succeeds, the candidate remains in the destination column without requiring a full page refresh.
5. If the update request fails, the UI reverts the card to its original column and shows a clear, non-blocking error message.
6. Dropping a candidate into the same stage does not trigger an unnecessary update request.
7. The drag interaction remains usable with mouse and touch-compatible gestures when supported by the chosen implementation.

### Test Scenarios
1. Drag a candidate from the first stage to the second stage and verify that the card moves visually and that the stage update request is sent with the destination stage id.
2. Drag a candidate to the same column and verify that no update request is sent.
3. Force the `PUT /candidates/:id/stage` request to fail and verify that the card returns to the original column and an error message is shown.
4. Refresh the page after a successful move and verify that the candidate appears in the persisted stage.

### Implementation Tasks
1. Select a drag-and-drop approach that fits the existing frontend stack and keeps the implementation simple.
2. Extend the board state to support optimistic or near-optimistic stage updates with rollback on failure.
3. Map each destination column to its `interviewStep.id` so the frontend can send the correct backend payload.
4. Implement the drop handler that ignores same-column drops, updates local board state, and calls `PUT /candidates/:id/stage`.
5. Add user feedback for failed updates without breaking the rest of the board interaction.
6. Add focused tests for successful moves, failed moves with rollback, and same-stage drops.

### Edge Cases or Non-Goals
- Non-goal: bulk-moving multiple candidates at once.
- Non-goal: reordering cards within the same stage unless the chosen drag-and-drop library requires a stable local order.
- Non-goal: adding audit history or activity tracking for stage changes.
- Edge case: the backend may reject a move because the candidate is no longer in a valid state; the UI must recover gracefully.

## Story 3: Provide a Responsive and Resilient Kanban Experience

### User Story
As a recruiter, I want the position kanban page to remain clear and usable on mobile and desktop, so that I can manage candidates from different devices without losing context.

### Context and Assumptions
- The main desktop experience is a kanban board with one column per interview step.
- On mobile, the design intent is to stack the stages vertically using the full available width when horizontal kanban layout is not practical.
- The page should preserve core usability across loading, empty, and error states.
- Accessibility, clarity, and KISS should guide interaction and layout decisions.
- Any broader responsive design refactor outside the position page is out of scope.

### Acceptance Criteria
1. On desktop and tablet widths, the board shows columns in a readable kanban layout without overlapping cards or clipped stage titles.
2. On mobile widths, the stages are displayed in a vertical layout that uses the available width and keeps cards readable.
3. The header, back navigation, stage titles, candidate names, and scores remain visible and understandable across supported viewport sizes.
4. Loading, empty, and error states remain readable and do not break the page layout on mobile or desktop.
5. Interactive targets such as the back arrow and drag handles or drop zones remain usable on smaller screens.
6. The solution avoids unnecessary complexity, new framework dependencies, or design-system divergence unless clearly justified.

### Test Scenarios
1. Verify the board layout at desktop width and confirm that all stages are readable without layout breakage.
2. Verify the board layout at a mobile width and confirm that stages stack vertically and cards span the available content width.
3. Verify loading, empty, and error states on both desktop and mobile widths.
4. Verify that long candidate names or long stage names do not break card or column layout.

### Implementation Tasks
1. Define responsive layout rules for the board, columns, and cards for desktop, tablet, and mobile breakpoints.
2. Implement mobile-first or progressively enhanced styles that stack columns vertically on narrow screens.
3. Adjust spacing, typography, and card sizing to preserve readability without introducing a new visual system.
4. Verify that interaction affordances remain usable on touch devices and small screens.
5. Add focused responsive tests or manual verification steps for the agreed breakpoints.

### Edge Cases or Non-Goals
- Non-goal: full offline support.
- Non-goal: redesigning shared navigation, header, or footer components.
- Non-goal: introducing a new component library solely for this page.
- Edge case: very long localized strings may require truncation or wrapping rules to preserve layout.

## Delivery Notes

- The stories are intentionally split by user outcome: viewing the pipeline, updating candidate stage, and ensuring usable responsive behavior.
- Any refactor of existing source code should be tracked in a separate task, per the requested constraint.
- The stories assume no public API changes and keep the documented backend contracts intact.