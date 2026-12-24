# Interactive Prototypes

Use this mode when the user asks to design, build, or refine a runnable product
prototype. Keep the requirement workflow in `SKILL.md`; this reference connects
its decisions to implementation without prescribing a framework or private starter.

## Establish The Slice

Identify the target product, repository, source version, intended reviewers, and
one complete path to demonstrate. Reuse decisions already made in the session.
For a small adjustment, summarize the affected entry, action, state change, and
acceptance condition; do not require a new PRD or a planning approval ceremony.
If only design is requested, deliver the interaction specification without editing code.

Separate existing behavior from the proposed change. For an existing product,
inspect the supplied live page, design, screenshots, or source as appropriate.
Static screenshots establish appearance, but do not establish hidden menus,
permission rules, or navigation behavior. Resolve conflicts with explicit user
instructions and the agreed reference version. State remaining uncertainty;
do not invent controls or business rules to make a screen look complete.
When a reference is inaccessible, continue unaffected work and identify the
specific behavior that still needs evidence.

For a new product, use the agreed flows and label necessary assumptions instead
of treating imagined behavior as an existing baseline.

## Use The Target Repository

Read its `AGENTS.md`, development references, and local implementation entry, if
present. The repository owns framework choices, component conventions, state
management, file naming, commands, and deployment boundaries. Do not reproduce
those rules in this Skill or force another stack on an existing prototype.

Use the user's selected starter or repository. If none is selected, resolve that
choice before scaffolding. Do not assume access to a private repository or install
another Skill as a prerequisite. The workflow must remain usable with the material
and tools available in the current environment.

## Version And Reuse Boundaries

When the repository supports multiple proposals or versions, derive the next
proposal from the agreed source, which may be the last accepted proposal rather
than the original baseline. Use its actual commands and isolation model; do not
assume a branch, folder, or snapshot convention that it does not provide.

Fix an existing proposal in place when that is the request. Create a separate
proposal for independently reviewed changes, not every small correction. Do not
overwrite an accepted baseline merely to add a proposed feature. Explain what is
copied, what remains shared, and whether working data is carried over. A baseline
fix need not restart the entire chain; assess affected proposals and apply the
needed corrections explicitly.

Protect fixed review versions using the repository's supported snapshot or release
mechanism. Source history, saved mock state, and a frozen preview are different
artifacts; do not claim one preserves the others without checking.

Maintain each kind of reusable knowledge at its owning layer:

- This Skill: requirement methods, interaction acceptance, and version principles.
- Each starter: platform/framework adapters, components, commands, and engineering
  conventions. Reference this workflow instead of copying it.
- Each product repository: business rules, reference evidence, pages, and mock data.
- The deployment environment: access control, accounts, certificates, and host setup.

Backport only demonstrated reusable pieces. Do not copy whole product modules into
starters or create empty abstractions for hypothetical reuse. Starter changes do
not imply automatic upgrades for existing products; check the repository's update
mechanism and verify the consumers actually changed.

## Implement The Agreed Behavior

Match the requested fidelity. Low fidelity can simplify color, imagery, and visual
polish while preserving the agreed information hierarchy and interaction behavior.
Avoid adding settings, actions, warnings, and helper copy without a product reason.

Make the core path observable with representative mock data and meaningful state
changes. Include the relevant empty, loading, invalid, failure, cancellation, and
permission states. Keep user-facing UI copy, loading indicators, error messages,
tooltips, and placeholder artwork action-oriented and neutral; do not leak
internal architecture or infrastructure terms from specs into the interface. Keep
simulated operations distinct from live effects; reference access is not
permission to alter the real product. An implementation request does not itself
authorize publishing, deploying, messaging reviewers, or changing accounts.

Keep private product rules, screenshots, internal links, credentials, and deployment
configuration out of this reusable Skill. Store appropriate product evidence in the
target repository under its access rules; never place credentials in examples or
client bundles. Do not copy proprietary business code into a public starter.

## Interaction Acceptance

Select the dimensions relevant to the agreed slice. These checks are not a list
of features to add to every product; respect explicit product decisions and
platform conventions.

- **Controls and actions:** Match the agreed entry points, control type, menu
  items, and confirmation choices. Do not substitute a different flow because it
  is easier to implement. Verify hidden and hover interactions as well as initial
  appearance, including keyboard or touch alternatives where applicable.
- **Forms:** Put validation feedback next to the responsible field, preserve
  input after failure, and keep cancellation from saving changes. Check visible
  focus and clipping, not just whether an input accepts text.
- **Search and lookup dialogs:** For manual lookup flows backed by external or
  metered APIs, avoid auto-querying or pre-filling potentially stale values on
  open unless explicitly requested. Keep dialog height fixed across idle,
  loading, empty, and populated states to prevent layout jump, leave the
  pre-search area clean without redundant instructional boxes, preserve existing
  results when switching query modes until a new search is submitted, and allow
  clicking a selected single-select item again to deselect when appropriate.
- **Navigation:** Verify where a newly opened detail starts and what returning
  restores. In a conventional list/detail flow, start new details at the top and
  retain the list's position and relevant filters on return unless the agreed
  product behavior differs.
- **Overflow:** Use enough representative data to exercise scrolling or paging.
  Match the intended overflow behavior and verify start/end boundaries and the
  supported input methods. Do not replace a horizontal row with wrapping by accident.
- **Loading and data:** Match skeleton geometry to the populated layout. Seed the
  important pages with meaningful examples, alongside the relevant empty, loading,
  error, and permission states. Avoid a demo where every list is empty.
- **Feedback:** Keep notification placement and action results consistent with
  the reference. Avoid repeating mock-data disclaimers already provided by the
  prototype shell. Notifications do not replace field-level validation.
- **Appearance and overlays:** If themes or system-following behavior are in scope,
  verify them without inventing an extra settings page. Check overlay visibility,
  dismissal, focus restoration, and clipping in the relevant contexts, including
  fullscreen when supported and affected.
- **State:** Core actions must change observable mock state. Verify refresh,
  cross-page consistency, cancellation, and isolation between proposals where
  applicable. A simulated role switch demonstrates UI behavior, not real access control.

## Review And Deliver

Run the target repository's relevant checks and exercise the changed path in a real
target runtime when available (a browser for Web, or the relevant device/simulator
for a native prototype). Compare the agreed reference behavior, not just the page's
visual plausibility. Check state transitions and return navigation, not only the
initial render. Build success and HTTP responses do not prove interaction acceptance.

Deliver the preview location, what changed, what was actually exercised, and any
remaining assumptions or simulated capabilities. If the required runtime is unavailable,
report implementation and static checks separately from unverified interaction.
Keep evidence proportional to the change; a small fix does not need a large report.
