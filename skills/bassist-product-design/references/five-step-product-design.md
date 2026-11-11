# Five-Step Product Design

This reference adapts Cheng Peiquan's requirement design method into an
agent-friendly workflow. Use it when a product idea needs deeper structuring or
when reviewing an existing PRD.

Apply the entrypoint's Product Detail Boundary throughout. These questions guide
analysis of the requested scope; they do not require a complete technical design
or reopening decisions during a wording correction.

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

Goal: resolve product ambiguities that would change the intended experience.

For each key module, describe:

- Trigger
- Preconditions
- Main flow
- Success result
- Alternate flows
- Error handling
- Recovery path

Abnormal paths to consider when supported by the scenario or confirmed risks:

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

Goal: give engineering the product decisions it needs and QA observable results,
while leaving implementation design to engineering.

Topics to check internally; include them only where relevant to the design:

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

| Role        | Question                                               |
| ----------- | ------------------------------------------------------ |
| Product     | Does this still solve the original problem?            |
| Engineering | Are product decisions clear for implementation design? |
| QA          | Are the changed behaviors and results observable?      |
| Design      | Are hierarchy, states, and interactions clear?         |
| Operations  | Is failure handling or rollback needed?                |
| User        | Is the path understandable and worthwhile?             |

Look for:

- Ambiguous terms
- Missing states or abnormal flows supported by actual scenarios
- Changed behavior without observable acceptance results
- Supplements that introduce unrequested implementation or acceptance work;
  apply the entrypoint's Product Detail Boundary before treating them as gaps
- Unclear ownership
- Unresolved launch or rollback decisions required by this scope
- High cost without value proof
- Requirements that conflict with each other

## Output Template

Use this compact outline as a starting point. Adapt it to the user's requested
format and the feature's complexity. Keep flows, states, permissions, and data
rules beside the function they govern; extract shared rules only when several
functions use them. Add metrics or operational sections only when they carry
actual requirements. Report unresolved alignment issues, not the role checklist.
For multi-module PRDs, apply the entrypoint's PRD heading numbering within
Functional Design (Requirement Details); the single-feature outline below does
not require numbering or an extra module layer.

```markdown
# Requirement Design: <Feature Name>

## Problem And Goal

## Scope

## Functional Design

### <Function: entry, behavior, relevant rules and exceptions>

## Acceptance Criteria

## Open Questions And Assumptions
```

Put the affected users and scenarios in the problem or function description, and
state material exclusions in scope. Acceptance criteria may remain with each
function when already observable; omit a separate section that would duplicate
them. Omit open questions and assumptions when there are none.
