# Style Guide

Use this guide for tutorials, blog posts, explainers, engineering notes,
retrospectives, and personal essays. Reference documentation follows
[reference-docs.md](reference-docs.md).

## Preserve the author's voice

Treat existing author-written paragraphs and explicit corrections as the voice
anchor. Keep natural sentence rhythm, colloquial turns that fit the piece, and
first-person perspective (`我` / `I`) when the author uses it.

A rewrite needs a concrete reason: factual error, ambiguity, repetition, or an
explicit request to tighten or change tone. Do not rewrite an already clear,
human paragraph just to make it look more formal or symmetrical.

In Chinese engineering essays and blog posts:

- Sound like an engineer talking to a peer, not a press release or news anchor.
- Vary sentence length. Short reactions and real context beat flat, uniform
  three-sentence paragraphs.
- Keep technical terms exact and let the surrounding phrasing stay ordinary.

## Keep claims grounded

For technical writing, check the current branch before stating what the code
does. Do not invent fallback rules, performance gains, or product motives that
are not in the code or source material. If something has not been verified,
omit it or mark it `未核对当前分支`.

Keep evidence checks in your head—do not dump defensive caveats into the prose.

## Anti-AI before / after examples

Use these contrasts to calibrate tone and density.

### 1. Defensive disclaimer bloat

- **AI ❌**:
  `可在设置中开启「直接在工作树目录打开」（仅影响本地单工作树卡片的 Codex 对话，多工作树卡片、SSH 远程卡片以及代码编辑器打开路径不受影响），Hoigung 也不会代你新增、移动或归档 Codex 项目。`
- **Human ✅**:
  `如需在 Codex 中直接查看工作树的 Git Diff，可在 **设置 → 卡片与对话** 中开启 **直接在工作树目录打开**。该选项仅对本地单工作树卡片生效，且目标工作树需先在 Hoigung 建卡并单独添加到 Codex 项目。`

### 2. Repeating headings + unnecessary bold-lead bullets

- **AI ❌**:

  ```markdown
  ## 复用所属 Codex 项目

  Hoigung 直接读取 Codex 中的项目，无需手动维护。默认情况下提供以下能力：

  - **统一复用 Codex 项目**：同一项目下的多个工作树共用同一个工作空间。
  - **先建卡再打开**：仓库页不提供打开入口，需先点击 + 建卡后再打开。
  ```

- **Human ✅**:

  ```markdown
  ## 复用所属 Codex 项目

  同一项目下的多个任务对话集中在同一个 Codex 工作空间里，不用为每个工作树单独添加项目，也能继续复用顶层目录中的 `AGENTS.md`、Skills 和工程规范。
  ```

### 3. Broadcast-tone transitions and wrap-ups in personal essays

- **AI ❌**:
  `更麻烦的是，现成工具很难管住代码结构失控……整体思路也比较简单，成熟的轮子直接复用，缺什么再补什么……这篇主要还是记录一下折腾的背景和思路，有需要的话直接去仓库看就行，如果刚好也遇到类似的问题，欢迎点个 Star。`
- **Human ✅**:
  Follow the actual thought progression instead of inserting stock pivots
  (`更麻烦的是`, `另外在……里`, `整体思路也比较简单`, `协作上也省心了很多`).
  End when the point lands—a direct link or install command needs no polite
  broadcast sign-off.

### 4. Rhetorical contrast clichés

- **AI ❌**:
  `这不是一个重型 ADE，而是一个轻量的菜单栏入口。`
  `It is not just a launcher, but a complete workflow bridge.`
- **Human ✅**:
  `Hoigung 只在菜单栏加一层轻量入口，保留你原本的 Codex 和编辑器习惯。`
  `Hoigung sits in the menu bar and connects Codex to your existing editor.`

### 5. Forced tables and feature-matrix dumping

- **AI ❌**: Turning a quick migration note (`ESLint -> Oxlint -> Oxfmt`) into a
  4-row table, or pasting a README capability matrix into the middle of a blog
  story.
- **Human ✅**: Explain a short progression in one sentence. Use tables only
  when the reader genuinely needs to compare multiple items across several
  dimensions.

## Final pass

Read the draft aloud from top to bottom and cut:

- stock AI transitions and symmetrical three-part lists;
- defensive parenthetical disclaimers and repeated rules;
- unnecessary tables or invented textbook examples;
- generic openings and broadcast-style conclusions.
