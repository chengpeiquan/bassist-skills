# Reference Documentation

Reference documentation is read to locate an answer and apply it. Make the
common path visible immediately and keep prose out of the way.

## Opening

- Use a factual title and one-sentence description.
- State what the component, API, command, or feature does and its relevant scope.
- Follow with required setup, import, or the smallest working example.
- Skip scenarios, design motivation, history, and conceptual framing unless they
  are required for correct use.

## Order

A useful default order is:

1. purpose;
2. setup or import when required;
3. basic usage;
4. common tasks or variants;
5. API details;
6. actionable limitations or compatibility notes.

Follow the repository's established documentation structure when it is clearer.
No introduction or conclusion is required around this sequence.

## Prose

- Use headings that match likely searches: a task, feature, prop, state, or
  limitation.
- Keep metadata descriptions factual and short.
- Put usable code before explanation when syntax is the immediate need.
- Explain only behavior that is easy to misunderstand, changes correct usage, or
  carries a meaningful trade-off.
- State rules positively and directly. Do not pad sentences with defensive lists
  of what a feature does _not_ do unless a real mistake requires a short note.
- Keep internal implementation details (internal types, fallback branches,
  error-handling minutiae) out of user-facing guides unless the reader must act
  on them.
- Do not describe what a visible demo, heading, or obvious line of code already
  shows.
- Mention framework state, accessibility attributes, composition details, or
  visual rationale only where usage depends on them.
- Keep version notes beside the affected API and state the required action.
- Link to canonical material instead of repeating it.

## Compression pass

Delete:

- scene setting before the first usable example;
- design commentary that does not affect implementation;
- narration of demo interactions or visual effects;
- routine explanations of familiar syntax;
- repeated descriptions of the same capability or restatements of the heading;
- defensive parenthetical disclaimers that do not prevent a real mistake;
- optional background presented as a prerequisite;
- summaries that repeat the page.

For every remaining paragraph, identify the practical question it answers. If no
question can be named, remove the paragraph.
