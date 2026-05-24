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