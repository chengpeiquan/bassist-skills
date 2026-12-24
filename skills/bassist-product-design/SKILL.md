---
name: bassist-product-design
description: Product requirement design workflow for turning fuzzy product ideas, feature requests, stakeholder asks, or existing PRDs into clear, aligned, implementable, and testable requirement designs. Use when drafting or reviewing PRDs, feature specs, product plans, requirement documents, user flows, acceptance criteria, planning or building an interactive product prototype, or when a product request is ambiguous and needs structured analysis before engineering work.
---

# Bassist Product Design

Use this skill to convert an unclear product request into a requirement design
that product, engineering, design, QA, operations, and stakeholders can align on.
When the requested deliverable is an interactive prototype, carry the agreed
design into the target repository using its engineering conventions.

## Operating Principles

- For an exploratory request, clarify the problem before designing a solution.
  For editing or correction, treat confirmed decisions and accepted content as
  the baseline; do not reopen the requirement analysis by default.
- Separate the original problem from the proposed solution.
- Prefer explicit goals, constraints, scope boundaries, flows, states, and
  acceptance criteria over generic statements like "optimize experience".
- Do not require a prototyping tool. Describe information architecture, page
  structure, states, and flows in text, tables, or Mermaid when useful.
- Ask concise clarifying questions when missing information would change the
  requirement. If the user wants a first draft, make assumptions and label them.

## Product Detail Boundary

- Write the product decisions needed for this change: user goals, behavior,
  meaningful constraints, and observable results. Leave implementation choices
  to engineering; involve the PM when a concrete tradeoff changes experience,
  scope, cost, or delivery.
- Before adding a rule, check whether it is part of the confirmed change or an
  indispensable product decision for that change. Technical plausibility or
  testability alone does not justify inclusion. Do not turn consequences already
  implied by the main rule, existing behavior, or engineering safeguards into
  separate requirements. If a supplement could reasonably be read as a new
  capability or acceptance obligation outside the agreed scope, omit it; raise
  a concrete unresolved conflict for discussion instead of silently deciding it.
- Use the team's established terminology and conventions, including those the
  user explicitly confirms. Explain a term only when an actual ambiguity could
  change the product result. Do not enumerate hypothetical interpretations or
  restate the inverse of an already clear rule.
- For example, when local persistence is an established convention, "Settings are
  saved per device" is sufficient. Do not append account, server, browser, or
  storage details unless a confirmed exception or unresolved product decision
  requires them.
- Include abnormal flows supported by the actual scenario or a confirmed risk.
  A theoretical technical failure alone does not justify adding disabled states,
  messages, retries, or fallback features. Raise a concrete uncertainty for
  engineering review before prescribing new user behavior.
- For incremental requirements, describe the changes and retain applicable
  references to existing behavior. Avoid copying already shipped rules into the
  new specification. When a technical source governs a decision, extract the
  relevant behavior; deployment status, debugging notes, and research history
  belong only in deliverables that need them.

## Workflow

Select the output mode before applying this workflow. For an edit, use only the
checks relevant to the requested change. Use the workflow as an internal analysis
checklist. Write only the findings,
decisions, and unresolved questions relevant to the requested scope; checklist
items and reviewer roles do not each need a section in the deliverable.

### 1. Requirement Analysis

Clarify why the requirement exists before designing what to build.

Check:

- What is the original request?
- What user or business problem does it represent?
- Who raised it, and is the source reliable?
- What value should the change create?
- What evidence supports the need?
- What constraints exist: timeline, platform, compliance, technical debt, cost,
  data availability, or dependencies?
- What fallback or lower-cost option exists if the ideal plan is too expensive?

Reject or challenge requests that have no clear goal, no reliable evidence, or a
cost that does not match the expected value.

### 2. Function Breakdown

Turn the goal into a structured feature scope.

Break down:

- User groups and permissions
- Entry points
- Pages or modules
- Core capabilities
- Data objects and fields
- Information hierarchy
- In-scope and out-of-scope behavior
- Reusable or future-facing parts

Use a pyramid structure: user group -> module -> function -> rule/state.

### 3. Flow Design

Design both normal and abnormal paths.

For each important module, consider the applicable paths:

- Happy path
- Empty state
- Loading state
- Error state
- Permission denied or unauthenticated state
- Validation failure
- Network or service failure
- Cancellation, retry, rollback, or recovery path

Prefer one clear flow per module. Use Mermaid only when a flow diagram would be
more readable than prose.

### 4. Detail Completion

Fill missing product decisions that affect implementation or acceptance, at the
depth defined in Product Detail Boundary.

Cover relevant items:

- Business rules
- Interaction rules
- Before/after conditions
- Data creation, update, deletion, retention, and storage rules
- Permission rules, allowlists, denylists, and role behavior
- Notifications, copy, and user-facing messages
- Analytics events and success metrics
- Compatibility, responsive behavior, localization, and accessibility
- Monitoring, alerting, and operational fallback
- Acceptance criteria
- Open questions and assumptions

Keep the detail close to the relevant function or state. Avoid dumping all notes
into a disconnected appendix.

- Verify cross-platform interaction and capability boundaries: when pointer-based
  surfaces rely on hover overlays or exposed card actions, explicitly define the
  touch/compact equivalent instead of merging them into one vague entry rule; do
  not assume a platform-specific capability applies to every client.
- Keep user-facing copy, loading states, errors, and labels action-oriented and
  neutral; do not leak internal architecture, infrastructure, or implementation
  terms from technical specs into UI copy.

### 5. Alignment Check

Re-read the design from multiple roles before presenting it as ready.

Check as:

- Product: Does the proposal still solve the original problem?
- Engineering: Are product decisions clear enough to design the implementation?
- QA: Are the changed behaviors and expected results observable?
- Design: Are information hierarchy and states clear enough to design screens?
- Operations or support: Are failure handling, rollback, and user communication
  covered when needed?
- User: Is the path understandable and does it avoid unnecessary work?

Flag:

- Ambiguous words such as "optimize", "simple", "friendly", "fast", "support",
  or "etc." when they carry unspoken requirements.
- Missing handling for relevant, evidenced abnormal paths.
- Changed behavior with no observable acceptance result.
- Added wording that creates an unrequested implementation or acceptance
  obligation. Check for accidental scope expansion as well as missing decisions.
- Unclear scope boundaries.
- Competing interpretations that materially change the product result.
- High-cost work with weak value evidence.
- Design that drifts away from the original goal.

## Output Modes

### Document density

- Give each rule one primary location, close to its function or state. Other
  flows and entry points reference that rule and describe only their differences.
- Keep each bullet to one primary conclusion for human scannability. When a rule
  includes platform differences, enumerated scopes, exceptions, or examples,
  break them into nested sub-bullets instead of packing them into one long
  semicolon-separated or parenthetical sentence.
- State shared save, cancel, validation, and failure behavior once when it is
  needed. Rely on established conventions without restating their ordinary
  consequences. Expand confirmed local exceptions that change product behavior.
- Keep product behavior, constraints, and observable outcomes in the PRD. Move
  implementation mechanisms to a technical design unless they are confirmed
  constraints needed for a product decision; identify their source when retained.
- Keep requirements directly testable. Separate acceptance criteria should add
  verification conditions or cross-feature outcomes and reference existing rules,
  rather than repeat the functional description as a second specification.
- Before delivery, merge repeated background and rules, remove empty or irrelevant
  sections, and check that compression preserves conditions, limits, exceptions,
  and unresolved decisions. Do not target an arbitrary word count.

### PRD heading numbering

- Keep document framework headings such as Background, Scope, and Requirement
  Details unnumbered. In a multi-module PRD, start numbering within Requirement
  Details: modules use `1.`, `2.`; their feature headings use `1.1`, `1.2`.
  Use a trailing period only for the first level, and one space between the
  number and title: `1. Module`, `1.1 Feature` (not `1.1. Feature`).
- Limit heading numbers to two levels. Entry points, interactions, states, and
  business rules below a feature use unnumbered subheadings or lists; do not
  extend numbering to `1.1.1`. Use ordered lists for actual sequential steps.
- Keep native heading levels for the document hierarchy. Numbers provide
  navigation in document order, not priority or implementation sequence. For
  lasting references, include the feature title or section link.
- A short, single-feature PRD can stay unnumbered. Do not create extra grouping
  merely to fit this scheme. When editing an existing document, apply numbering
  within the authorized scope; the user's explicit format takes precedence.

Example outline:

```text
Background
Scope
Requirement Details
  1. Workspace Settings
    1.1 Notification Preferences
    1.2 Keyboard Shortcuts
  2. Export and Sharing
    2.1 CSV Report Export
```

### Mode selection

Choose the smallest output that satisfies the user request:

- **First draft**: Produce a structured PRD or requirement design with explicit
  assumptions.
- **Review**: Lead with gaps, risks, ambiguities, and missing acceptance
  criteria, then provide a concise improvement plan.
- **Clarification**: Ask the next most important question when the requirement
  cannot be responsibly drafted.
- **Interactive prototype**: Design or implement the requested interaction slice
  in the chosen repository. Read [Interactive Prototypes](references/interactive-prototypes.md)
  for source alignment, scope, implementation handoff, and review evidence.
  A PRD-only request does not activate this mode.
- **Rewrite or correction**: Improve the requested content against the accepted
  baseline. Do not fill unrelated checklist gaps or introduce new requirements.
  Preserve applicable source links when removing repeated explanations. Check
  additions, deletions, and moves against the requested scope before delivery.

When the request is complex, read
`references/five-step-product-design.md` for the expanded checklist and output
template.
