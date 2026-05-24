# Prompts - Frontend - Jesus Ramirez Guerrero
## PROMPT 1: Frontend Skill covering all important aspects:
~~~text
/create-skill Frontend Development Good Practices:
1. Project Structure and Maintainability
2. Code Quality: Linter and formatter
3. Performance
4. Security
5. User Experience
6. Keep It Simple, Stupid — KISS
7. Component Libraries and Frameworks
8. Internationalization of Texts (i18n)
~~~~
## PROMPT 1: Result
[Frontend Skill](../.github/skills/frontend-good-practices/SKILL.md)

## PROMPT 2: User stories creation
~~~text

# Role
Act as a senior Product Manager with experience in Frontend Development Good Pracrices and user stories generation skills.

# Context
Based on the following specifications from the attached file to the context (Practica-Frontend.md), your mission is to write the user stories with the implementation tasks aligned to the stories scope.

# Contraints
- Don't change current public API Contract if possible.
- Split any refactor of the source code in a different task.

# Output
The user stories must contain the following items:
- Story title
- User story statement in the form "As a..., I want..., so that..."
- Context and assumptions
- Acceptance criteria
- Test scenarios
- Implementation tasks
- Edge cases or non-goals

Write the user stories in a Markdown file called ".\prompts\enriched_user_stories.md"
~~~~
## PROMPT 2: Result
[Enriched User Stories](enriched_user_stories.md)

## PROMPT 3: Story 1 Development
~~~text
# Role
You will be a Senior Frontend Engineer expert in React,.js, Typescript, Jest and Web-Vitals.

# Context
Take the specifications from the "Story 1: Visualize the Position Pipeline and Candidates" inside the file "prompts/enriched_user_stories.md"

# Constraints
- Exclude Backend, laser focus on Frontend.
- Do not modify existing endpoint behavior
- Do not add dependencies
- Do not refactor unrelated code
- Keep current tests (if exists) green

# Output
- Code Implementation
- Unit Test Implementation
- Unit Test Execution Summary
- Change Summary
~~~
## PROMPT 3: Result 
~~~text
Code Implementation
The new position detail page is in frontend/src/components/PositionPipeline.tsx. It fetches GET /positions/:id/interviewFlow and GET /positions/:id/candidates, renders the position title, back navigation, ordered stage columns, candidate cards with full name and average score, empty-stage placeholders, loading state, and a user-friendly error state. It also warns when candidates cannot be matched to any returned stage without changing backend behavior.

Routing was wired in both app entry surfaces at frontend/src/App.tsx and frontend/src/App.js, and the positions list now links each mock position into its detail page from frontend/src/components/Positions.tsx. I also corrected the frontend test script in frontend/package.json so the existing CRA-based test runner can execute.

Unit Test Implementation
Focused tests were added in frontend/src/components/PositionPipeline.test.tsx, with test setup in frontend/src/setupTests.ts. The tests cover:

Successful board rendering, candidate grouping, score rendering including 0, and back navigation.
Friendly error handling when the initial fetch fails.
Warning behavior for candidates whose stage does not match any returned interview step.
Unit Test Execution Summary
Executed:

Result:

1 test suite passed
3 tests passed
No editor diagnostics in the touched files
Non-blocking warnings during execution:

A ReactDOMTestUtils.act deprecation warning emitted by the current testing-library stack.
A Create React App / babel-preset-react-app dependency warning unrelated to this feature implementation.
Change Summary
This change adds the frontend-only implementation for Story 1 without altering endpoint contracts, without adding dependencies, and without touching unrelated backend code. It stays scoped to route wiring, the new pipeline view, list navigation, and targeted unit tests.
~~~
## PROMPT 4: Story 2
~~~text
# Role
You will be a Senior Frontend Engineer expert in React,.js, Typescript, Jest and Web-Vitals.

# Context
Take the specifications from the "Story 2: Move Candidates Between Stages with Drag and Drop" inside the file "prompts/enriched_user_stories.md"

# Constraints
- Exclude Backend, laser focus on Frontend.
- Do not modify existing endpoint behavior
- Do not add dependencies
- Do not refactor unrelated code
- Keep current tests (if exists) green

# Output
- Code Implementation
- Unit Test Implementation
- Unit Test Execution Summary
- Change Summary
~~~~

## PROMPT 4: Result
~~~text
Code Implementation
Implemented Story 2 drag-and-drop stage movement in PositionPipeline.tsx:1 with no backend contract changes and no new dependencies.

Native drag-and-drop on candidate cards
Candidate cards are draggable when an identifier exists (PositionPipeline.tsx:276).
Drag payload includes candidate identifier and origin stage.
Drop handling per stage column
Stage columns accept drops and call the move handler (PositionPipeline.tsx:248).
Same-stage drop is ignored, so no unnecessary API request is sent.
Optimistic UI update with rollback
Candidate is moved immediately in local state.
A PUT request is sent to /candidates/:id/stage with:
applicationId
currentInterviewStep as destination interview step id
If PUT fails, UI rolls back and shows a non-blocking error alert (PositionPipeline.tsx:186, PositionPipeline.tsx:235).
Error handling for invalid drag payloads and missing candidate id
Prevents drag if candidate has no identifier.
Shows user-friendly interaction errors in-page (PositionPipeline.tsx:137, PositionPipeline.tsx:166, PositionPipeline.tsx:239).
Unit Test Implementation
Extended tests in PositionPipeline.test.tsx:1 to validate Story 2 behavior while preserving existing Story 1 coverage.

Existing tests retained and still green
Initial board rendering and grouping
Friendly load error handling
Unmatched-candidate warning
New Story 2 tests
Successful cross-stage move sends PUT with correct URL and payload (PositionPipeline.test.tsx:185).
Same-stage drop sends no PUT request (PositionPipeline.test.tsx:238).
Failed PUT rolls back UI and shows error alert (PositionPipeline.test.tsx:272).
Test utilities updated
Fetch mocking now supports method + path matching.
DataTransfer helper added for drag/drop simulation in jsdom.
Unit Test Execution Summary
Executed in frontend workspace:
CI=true npm test -- --runInBand --watchAll=false PositionPipeline.test.tsx

Result:

Test Suites: 1 passed, 1 total
Tests: 6 passed, 6 total
Snapshots: 0 total
Time: ~8.45s
Notes:

Non-blocking warning from React testing stack about deprecated react-dom test-utils act usage.
Non-blocking Create React App Babel warning from upstream tooling.
No editor diagnostics in touched files per validation.
Change Summary

Added frontend-only drag-and-drop stage movement with optimistic UI, same-stage no-op, PUT persistence, and rollback on failure.
Kept endpoint behavior unchanged and did not add dependencies.
Kept scope tight to Story 2 in the existing pipeline page and tests.
Current PositionPipeline test slice is green and includes both prior Story 1 checks and new Story 2 checks.
~~~