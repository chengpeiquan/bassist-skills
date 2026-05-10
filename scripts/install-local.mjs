#!/usr/bin/env node
import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

const rootDir = path.resolve(fileURLToPath(new URL('..', import.meta.url)))
const skillsDir = path.join(rootDir, 'skills')

if (!existsSync(skillsDir)) {
  console.error(`Cannot find skills directory: ${skillsDir}`)
  process.exit(1)
}

const selectedSkills = process.argv.slice(2)

if (selectedSkills.includes('-h') || selectedSkills.includes('--help')) {
  console.log(`Usage:
  node scripts/install-local.mjs
  node scripts/install-local.mjs bassist-product-design

Installs skills from this repository into Codex global skills with npx skills add.`)
  process.exit(0)
}

const invalidSkill = selectedSkills.find((skillName) =>
  skillName.startsWith('-'),
)

if (invalidSkill) {
  console.error(`Invalid skill name: ${invalidSkill}`)
  process.exit(1)
}

const skillArgs =
  selectedSkills.length === 0
    ? ['--skill', '*']
    : selectedSkills.flatMap((skillName) => ['--skill', skillName])

const command = process.platform === 'win32' ? 'npx.cmd' : 'npx'
const args = ['skills', 'add', rootDir, ...skillArgs, '-a', 'codex', '-g']

const child = spawn(command, args, {
  stdio: 'inherit',
  shell: false,
})

child.on('exit', (code, signal) => {
  if (signal) {
    console.error(`npx skills add exited with signal ${signal}`)
    process.exit(1)
  }
  process.exit(code ?? 0)
})

child.on('error', (error) => {
  console.error(error)
  process.exit(1)
})
