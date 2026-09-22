# Style Guide

Use this guide for tutorials, explainers, decision notes, engineering notes,
retrospectives, and personal essays. Reference documentation follows
[reference-docs.md](reference-docs.md).

## Editing an existing draft

Treat the source text and explicit user corrections as the tone reference.
Retain clear passages, familiar wording, useful transitions, and the original
pacing. A rewrite needs a reason: factual correction, ambiguity, repetition, or
an explicitly requested change in tone, audience, or length.

For Chinese engineering writing, use plain written Chinese that sounds natural
when read aloud. Sentence length may vary. Keep concrete subjects and actions;
place technical terms beside the behavior they explain. “因此” and “不过” are
useful when they express a real connection.

## Use a specific structure when one exists

A domain-specific skill owns the outline. When `bassist-refactor-summary` is
active, use its concise `why -> before -> after -> benefits -> follow-up` frame.
Do not apply a second outline from this guide. The writing-style skill controls
wording and density only.

When no specific structure is supplied, preserve the source outline. Choose one
primary reader and one purpose. Avoid adding sections for product, engineering,
QA, leadership, and support unless the requested deliverable explicitly serves
all of them.

## Verify code-backed claims

For a technical document, inspect the current branch before rewriting claims
about implementation. Check the repository and branch, locate the relevant
symbols, read the code path, and inspect tests, feature flags, and the current
diff when they affect the behavior. Keep a small evidence record while editing:

```text
claim -> source file or test -> status: implemented / planned / observed / unverified
```

Source code establishes current behavior. A product requirement establishes what
the feature should support. A design or technical proposal establishes an
intended path. A screenshot or issue description establishes a symptom. These
sources answer different questions and cannot stand in for one another.

Do not add a fallback, cleanup rule, browser capability, user benefit, metric,
or test result because it sounds like the expected solution. If a branch cannot
be inspected, keep implementation language out of the rewrite or label it
`未核对当前分支`. Do not turn a plan, TODO, comment, or proposed solution into
completed behavior.

## Keep audiences and detail in their sections

Background should state the user-visible problem, scope, impact, and reason for
work. Technical cause, implementation differences, options, fallback behavior,
and test cases belong in later sections when they are needed. A shared project
document can serve more than one role, but each section should make clear which
reader needs its detail.

For a cause claim, use evidence from the same category:

- product requirement: PRD, design, acceptance criterion, user statement, or
  recorded decision;
- technical decision: proposal, code comment, review, commit context, or other
  implementation record;
- observed behavior: source code, output, reproduction, or test result;
- later consequence: documented timeline, regression, compatibility limit, or
  explicit retrospective judgement.

If the source has only a requirement and an observed behavior, state those two
facts and leave the missing decision open. Avoid treating a technical detail as
proof of a product motive. Use “historical debt” only when a change over time
and a present cost are both supported.

## Naturalness check

Remove or revise:

- the rhetorical contrast templates `不是 X，而是 Y`, `并非 X，而是 Y`,
  `不只是 X，更是 Y`, `not X but Y`, and `not only X but also Y`;
- ordinary wording made formal for no reader benefit;
- abstract labels that replace concrete behavior;
- repeated explanations or identical section rhythms;
- generic openings, filler transitions, and conclusions that add no information;
- claims about motives, results, or certainty absent from the source.
- technical details absent from the inspected branch, tests, observed output, or
  explicitly supplied evidence.

Read the result aloud. Compare edited passages with the source voice. Check the
sentence before and after every rewrite for a new claim, an abrupt jump, or a
loss of useful context.
