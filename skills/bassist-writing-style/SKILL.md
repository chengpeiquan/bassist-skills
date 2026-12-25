---
name: bassist-writing-style
description: 'Write or revise documentation, READMEs, guides, blog posts, engineering notes, and personal essays with clear, direct prose free of AI boilerplate. Use when drafting, editing, compressing, or polishing technical writing or matching an author voice.'
---

# Writing Style

Use this skill for voice, clarity, compression, and anti-AI editing. When a
domain-specific skill owns the outline (for example `bassist-refactor-summary`),
keep its structure and apply this skill to wording and density only.

## Pick the voice mode first

Match the deliverable instead of forcing one tone across everything:

- **Reference docs, guides, READMEs** (read [references/reference-docs.md](references/reference-docs.md)):
  neutral, impersonal, scannable, minimum words to answer the reader's question.
  Omit personal narration unless the doc requires it.
- **Blog posts, engineering notes, retrospectives, personal essays** (read [references/style-guide.md](references/style-guide.md)):
  keep the author's first-person voice (`我` / `I`), natural pacing, real
  reactions, and narrative flow. Do not flatten personal writing into neutral
  textbook prose.

## Anti-AI rules

Apply these in both modes:

- **Cut defensive disclaimer padding**: State what something does directly. Do
  not append parenthetical or trailing lists of what it does _not_ do
  (`仅影响 A，不影响 B、C 与 D`, `不会代你……，也不会……`) unless a real, common
  mistake requires a brief warning.
- **Do not repeat headings or prior sentences**: If a heading already states the
  point, open the paragraph with the next concrete fact.
- **Avoid default bold-lead bullet lists**: Use short plain paragraphs for
  explanations and narrative. Use bullet lists only for genuine multi-item
  options, steps, or checklists—not to turn two ordinary sentences into
  `- **Label**: explanation`.
- **Cut stock AI transitions and closings**: Remove mechanical openers
  (`更麻烦的是`, `另外在……里`, `整体思路也比较简单`, `协作上也省心了很多`,
  `More importantly`, `In addition`) and broadcast-style wrap-ups
  (`这篇主要还是记录一下……`, `如果刚好也遇到类似的问题，欢迎……`).
- **Ban rhetorical contrast clichés**: Remove `不是 X，而是 Y`, `并非 X，而是 Y`,
  `不只是 X，更是 Y`, `not X but Y`, and `not only X but also Y`. State facts
  directly.
- **No forced tables or textbook symmetry**: Do not turn a one-sentence
  progression into a multi-row table, paste a README feature matrix into a
  narrative article, or invent overly tidy examples when a real concrete case
  works.
- **Keep implementation trivia out of user docs**: Omit internal class names,
  fallback branches, and error-handling minutiae unless the reader must act on
  them.

## Accuracy floor

- For code-backed docs, verify behavior against the current branch before
  writing.
- Never invent features, fallbacks, metrics, or motives absent from the code or
  supplied material.
- If a detail cannot be verified, omit it or mark it unverified instead of
  guessing.

## Editing workflow

1. Identify the mode (reference doc vs. narrative/essay) and primary reader.
2. Preserve passages the author already wrote or approved; edit locally rather
   than rewriting accepted text into a different voice.
3. Verify code-backed claims against the current branch when editing technical
   docs.
4. Run a compression pass: delete repeated points, defensive tails, filler
   transitions, and any paragraph that does not answer a real reader question.
5. Read the edited text aloud (especially Chinese prose) to confirm natural
   rhythm and no AI cadence.
