# Five-Step Product Design

This reference adapts Cheng Peiquan's requirement design method into an
agent-friendly workflow. Use it when a product idea needs deeper structuring or
when reviewing an existing PRD.

## 1. Requirement Analysis

Goal: identify the real problem and decide whether the request is worth doing.

Useful questions:

- What is the raw request?
- Is it a problem statement, a solution proposal, or a task assignment?
- Who is affected?
- What happens if nothing changes?
- What value does the requirement create?
- What evidence supports the value?
- What constraints could change the design?
- What is the minimum viable option?

Common failure patterns:

- "Users say this is hard to use" without defining the failed task.
- "Leadership wants activity/data growth" without a specific metric.
- Compatibility or platform demands without current user data.
- Urgent launch dates without fallback scope.

## 2. Function Breakdown

Goal: avoid missing capabilities by organizing the requirement from broad to
specific.

Recommended structure:

```text
User group
-> Module
-> Function
-> Rule or state
```

Checklist:

- User groups and roles
- Entry points
- Core modules
- Feature list
- Data objects and fields
- Permission boundaries
- Configuration or admin needs
- Dependencies on other teams or systems
- Explicit non-goals

## 3. Flow Design

Goal: ensure implementation does not depend on hidden assumptions.

For each key module, describe:

- Trigger
- Preconditions
- Main flow
- Success result
- Alternate flows
- Error handling
- Recovery path

Abnormal paths to consider:

- Not logged in
- No permission
- Empty data
- Invalid input
- Duplicate submission
- Network failure
- Partial success
- Timeout
- External service unavailable
- User cancels midway

## 4. Detail Completion

Goal: make the document executable by engineering and testable by QA.

Useful sections:

- Background and goal
- Scope and non-scope
- User roles
- Functional requirements
- Business rules
- State matrix
- Data rules
- Permission rules
- Copy and notification rules
- Metrics and analytics
- Compatibility and accessibility
- Operational fallback
- Acceptance criteria
- Open questions

Acceptance criteria should be observable. Replace vague statements:

```text
Bad: The page should be easy to use.
Good: A user can submit the form after filling required fields; missing required
fields show inline validation; successful submission shows a confirmation state.
```

## 5. Alignment Check

Goal: reduce expression loss and interpretation drift.

Review from these roles:

| Role        | Question                                              |
| ----------- | ----------------------------------------------------- |
| Product     | Does this still solve the original problem?           |
| Engineering | Can this be implemented without guessing behavior?    |
| QA          | Can test cases be written directly from the document? |
| Design      | Are hierarchy, states, and interactions clear?        |
| Operations  | Is failure handling or rollback needed?               |
| User        | Is the path understandable and worthwhile?            |

Look for:

- Ambiguous terms
- Missing states
- Missing abnormal flows
- Missing acceptance criteria
- Unclear ownership
- Unclear launch or rollback plan
- High cost without value proof
- Requirements that conflict with each other

## Output Template

Use this template when drafting a complete requirement design:

```markdown
# Requirement Design: <Feature Name>

## Background

## Goal

## Users And Scenarios

## Scope

### In Scope

### Out Of Scope

## Functional Design

## Flow Design

## States And Edge Cases

## Data And Permission Rules

## Metrics And Analytics

## Acceptance Criteria

## Open Questions

## Assumptions

## Alignment Check
```
