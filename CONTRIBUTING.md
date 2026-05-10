# Contributing

This document is for contributors and maintainers. User-facing installation
instructions belong in `README.md`.

## Layout

```text
.
├── skills/
│   └── bassist-*/
│       ├── SKILL.md
│       ├── agents/
│       │   └── openai.yaml
│       ├── references/
│       ├── scripts/
│       └── assets/
└── scripts/
    ├── install-local.mjs
    └── validate-all.mjs
```

Only `SKILL.md` is required for a skill. Add `agents/`, `references/`,
`scripts/`, or `assets/` only when the skill needs them.

## Naming

- Use lowercase letters, digits, and hyphens.
- Prefix public skills with `bassist-`.
- Prefer action-oriented names, such as `bassist-bugfix` or
  `bassist-code-review`.
- Avoid bare generic names like `bugfix`, `review`, or `frontend`.
- Keep the folder name and the `name` field in `SKILL.md` identical.

## Create A Skill

Create a skill directory under `skills/`:

```text
skills/bassist-bugfix/
├── SKILL.md
└── agents/
    └── openai.yaml
```

Use the existing `bassist-product-design` skill as the first reference. Keep
`SKILL.md` concise, and move longer reusable checklists into `references/`.

## Validate

Run the Node validator:

```bash
pnpm validate:skills
```

Also verify that `skills` CLI can discover the repository:

```bash
npx skills add . --list
```

## Install For Local Development

The local installer performs a real install into Codex global skills.

Install all skills:

```bash
pnpm exec node scripts/install-local.mjs
```

Install selected skills:

```bash
pnpm exec node scripts/install-local.mjs bassist-product-design
```

This script delegates to `npx skills add` and exists only to avoid repeatedly
typing the repository path and Codex flags during local development.

## Release Checklist

Before publishing or pushing a change:

1. Run `pnpm typecheck`.
2. Run `pnpm lint`.
3. Run `pnpm format:check`.
4. Run `pnpm validate:skills`.
5. Run `npx skills add . --list`.
6. Confirm `README.md` only contains user-facing instructions.
7. Commit focused changes with a clear message.
