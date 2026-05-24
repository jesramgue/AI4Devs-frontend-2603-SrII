---
name: frontend-good-practices
description: 'Review, design, implement, or refactor frontend work using good practices for project structure, maintainability, linting, formatting, performance, security, user experience, KISS, component libraries, frameworks, and i18n. Use when building UI features, auditing frontend code, improving consistency, or preparing frontend changes for review.'
argument-hint: 'Frontend feature, component, page, or code area to review or improve'
user-invocable: true
disable-model-invocation: false
---

# Frontend Development Good Practices

## What This Skill Produces

This skill helps the agent review or improve frontend work with a consistent, delivery-focused process.

The default output should include:
- a short assessment of the current state
- the most important risks or gaps by priority
- concrete implementation or refactor actions
- explicit tradeoffs when simplicity conflicts with flexibility
- validation steps for behavior, quality, and maintainability

## When to Use

Use this skill when the user asks to:
- build or refactor frontend features
- review frontend code quality
- improve maintainability or project structure
- add or enforce linting and formatting
- optimize rendering, loading, or bundle behavior
- harden frontend security
- improve user experience or accessibility
- simplify an overengineered UI flow
- choose or integrate a component library or framework pattern
- internationalize UI text

Do not use this skill for:
- backend-only changes with no frontend impact
- purely visual exploration with no code or workflow decisions
- product copywriting with no implementation or UX implications

## Inputs

Ask for these only when they materially affect the result:
- target page, component, feature, or folder
- whether the user wants a review, implementation, or refactor
- framework or stack constraints
- performance, accessibility, or security expectations
- localization targets and supported languages
- design system or component library constraints

If details are missing, proceed with explicit assumptions instead of blocking.

## Procedure

1. Identify the smallest useful scope.
Anchor on the specific page, component, route, or frontend module that directly controls the requested behavior.

2. Classify the task mode.
Decide whether the request is primarily:
- assessment
- implementation
- refactor
- remediation

3. Evaluate structure and maintainability.
Check whether responsibilities are clearly separated, naming is consistent, files are located predictably, and the code can be extended without touching unrelated areas.

4. Check code quality gates.
Confirm linting, formatting, and basic validation exist for the touched slice. If they are missing, recommend the lightest effective guardrails first.

5. Review performance risks.
Look for unnecessary rerenders, repeated fetching, oversized dependencies, blocking work on the main thread, avoidable layout shifts, and heavy assets.

6. Review security risks.
Check how user input, HTML rendering, file uploads, tokens, browser storage, links, and network requests are handled. Prefer secure defaults over convenience.

7. Review user experience.
Check loading, empty, error, and success states, accessibility basics, responsive behavior, feedback timing, and clarity of the user journey.

8. Apply KISS.
Prefer the simplest solution that satisfies the requirements. Remove unnecessary abstractions, indirection, state, and configuration when they do not provide clear value.

9. Evaluate component libraries and framework usage.
Use existing project conventions before introducing new tools. If a library or framework feature is justified, explain why it reduces complexity, duplication, or risk.

10. Review i18n readiness.
Identify hard-coded strings, locale-sensitive formatting, text expansion risks, missing translation boundaries, and assumptions about language direction or pluralization.

11. Propose the smallest high-value changes.
Order recommendations by user impact, risk reduction, and implementation cost. Prefer root-cause fixes over cosmetic cleanup.

12. Define validation.
Specify the narrowest checks that prove the change works: targeted tests, linting, typechecks, accessibility checks, or manual UX verification.

## Decision Rules

If the code is hard to follow:
- simplify first
- split only where boundaries become clearer
- avoid introducing patterns that add ceremony without reducing risk

If linting or formatting is inconsistent:
- standardize with the current project tooling when available
- add new tooling only if the repo lacks a reasonable baseline

If performance problems are suspected but not measured:
- identify the most plausible bottleneck
- validate with the cheapest useful check before broad optimization

If a security improvement conflicts with convenience:
- prefer the safer default
- explain the user-facing or implementation tradeoff clearly

If UX quality conflicts with implementation simplicity:
- preserve critical feedback states and accessibility
- simplify internal design before cutting essential user outcomes

If a new component library or framework helper is proposed:
- prefer existing team conventions
- justify adoption with reuse, consistency, accessibility, or maintenance benefits

If i18n is requested late in implementation:
- extract user-facing strings first
- avoid redesigning architecture unless the current structure blocks localization

## Quality Criteria

The final result should be:
- maintainable without hidden coupling
- consistent with project tooling and structure
- simple enough to explain quickly
- performant enough for the relevant user flow
- secure by default for common frontend threats
- usable across loading, empty, error, and success states
- ready for localization or explicit about current i18n limits

## Output Template

Use this structure by default:

```md
Scope:
- <component, page, feature, or folder>

Mode:
- <assessment | implementation | refactor | remediation>

Current State:
- <short summary>

Findings:
1. <highest-priority issue or opportunity>
2. <next issue or opportunity>

Recommended Changes:
1. <smallest high-value change>
2. <next change>

Practice Check:
- Structure and maintainability: <status>
- Linter and formatter: <status>
- Performance: <status>
- Security: <status>
- User experience: <status>
- KISS: <status>
- Component libraries/frameworks: <status>
- i18n: <status>

Validation:
1. <targeted check>
2. <targeted check>

Assumptions or Open Questions:
- <missing detail>
```

## Completion Check

Complete the skill when the response includes:
- the concrete frontend scope being addressed
- prioritized findings or actions instead of a generic checklist
- explicit consideration of all eight practice areas when relevant
- a recommendation that favors simplicity and existing project conventions
- validation steps appropriate to the touched slice
- assumptions or unresolved decisions called out clearly