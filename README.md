# Bassist Skills

I play bass, so enjoy the name.

This is the Agent Skills companion to [Bassist](https://github.com/chengpeiquan/bassist), my commonly used tool chain and configuration.

`bassist` maintains reusable packages and development configurations.
`bassist-skills` maintains reusable AI agent workflows, prompts, and operating
procedures.

<p align='center'>
  <img width="500" src="./assets/bassist.svg" alt="Bassist" />
</p>

Every skill in this repository uses the `bassist-*` prefix to avoid collisions
with skills from other authors.

## Install

Preview available skills:

```bash
npx skills add chengpeiquan/bassist-skills --list
```

Install a specific skill for Codex globally:

```bash
npx skills add chengpeiquan/bassist-skills --skill bassist-product-design -a codex -g
```

Install all skills:

```bash
npx skills add chengpeiquan/bassist-skills --skill '*' -a codex -g
```

## Naming

Published skills in this repository use lowercase `bassist-*` names to reduce
overwrite risk when users install skills from multiple authors.

See [CONTRIBUTING.md](./CONTRIBUTING.md) for contribution and maintenance notes.

## License

MIT License © 2026 [chengpeiquan](https://github.com/chengpeiquan)
