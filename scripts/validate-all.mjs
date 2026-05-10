#!/usr/bin/env node
import { existsSync } from 'node:fs'
import { readdir, readFile, stat } from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

const rootDir = path.resolve(fileURLToPath(new URL('..', import.meta.url)))
const skillsDir = path.join(rootDir, 'skills')
const skillNamePattern = /^[a-z0-9-]+$/u

const errors = []

const readText = async (filePath) => readFile(filePath, 'utf8')

const parseFrontmatter = (content, filePath) => {
  if (!content.startsWith('---\n')) {
    errors.push(`${filePath}: missing YAML frontmatter`)
    return null
  }

  const endIndex = content.indexOf('\n---', 4)
  if (endIndex === -1) {
    errors.push(`${filePath}: unterminated YAML frontmatter`)
    return null
  }

  const raw = content.slice(4, endIndex).trim()
  const data = {}

  for (const line of raw.split('\n')) {
    if (!line.trim()) continue
    const match = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/u)
    if (!match) {
      errors.push(`${filePath}: unsupported frontmatter line: ${line}`)
      continue
    }
    const [, key, value] = match
    data[key] = value.replace(/^['"]|['"]$/gu, '').trim()
  }

  return data
}

const findSkillDirs = async () => {
  if (!existsSync(skillsDir)) return []

  const dirs = []
  const entries = await readdir(skillsDir, { withFileTypes: true })
  for (const entry of entries) {
    if (!entry.isDirectory()) continue
    const skillDir = path.join(skillsDir, entry.name)
    if (!existsSync(path.join(skillDir, 'SKILL.md'))) continue
    dirs.push(skillDir)
  }
  return dirs.sort((a, b) => a.localeCompare(b))
}

const validateOpenAIYaml = async (skillDir) => {
  const filePath = path.join(skillDir, 'agents', 'openai.yaml')
  if (!existsSync(filePath)) return

  const content = await readText(filePath)
  const relativePath = path.relative(rootDir, filePath)
  const requiredFields = [
    'interface:',
    'display_name:',
    'short_description:',
    'default_prompt:',
  ]

  for (const field of requiredFields) {
    if (!content.includes(field)) {
      errors.push(`${relativePath}: missing ${field}`)
    }
  }
}

const validateSkill = async (skillDir) => {
  const skillName = path.basename(skillDir)
  const skillFile = path.join(skillDir, 'SKILL.md')
  const relativeSkillFile = path.relative(rootDir, skillFile)
  const content = await readText(skillFile)
  const frontmatter = parseFrontmatter(content, relativeSkillFile)

  if (!skillNamePattern.test(skillName)) {
    errors.push(
      `${relativeSkillFile}: skill directory name must use lowercase letters, digits, and hyphens`,
    )
  }

  if (!frontmatter) return

  if (!frontmatter.name) {
    errors.push(`${relativeSkillFile}: missing name`)
  } else if (frontmatter.name !== skillName) {
    errors.push(
      `${relativeSkillFile}: name must match directory name "${skillName}"`,
    )
  } else if (!skillNamePattern.test(frontmatter.name)) {
    errors.push(
      `${relativeSkillFile}: name must use lowercase letters, digits, and hyphens`,
    )
  }

  if (!frontmatter.description) {
    errors.push(`${relativeSkillFile}: missing description`)
  } else if (frontmatter.description.includes('TODO')) {
    errors.push(`${relativeSkillFile}: description still contains TODO`)
  }

  if (content.includes('[TODO') || content.includes('TODO:')) {
    errors.push(`${relativeSkillFile}: body still contains TODO placeholders`)
  }

  await validateOpenAIYaml(skillDir)
}

const main = async () => {
  if (!existsSync(skillsDir)) {
    console.error(`Cannot find skills directory: ${skillsDir}`)
    process.exit(1)
  }

  const dirStat = await stat(skillsDir)
  if (!dirStat.isDirectory()) {
    console.error(`Not a directory: ${skillsDir}`)
    process.exit(1)
  }

  const skillDirs = await findSkillDirs()
  if (skillDirs.length === 0) {
    console.log(`No skills found under ${skillsDir}`)
    return
  }

  for (const skillDir of skillDirs) {
    console.log(`Validating ${path.relative(rootDir, skillDir)}`)
    await validateSkill(skillDir)
  }

  if (errors.length > 0) {
    console.error('\nValidation failed:')
    for (const error of errors) {
      console.error(`- ${error}`)
    }
    process.exit(1)
  }

  console.log(
    `Validated ${skillDirs.length} skill${skillDirs.length === 1 ? '' : 's'}`,
  )
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
