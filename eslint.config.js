// @ts-check

import { createGetConfigNameFactory } from '@bassist/eslint-config'
import { defineEslintConfig, eslintPresets } from '@bassist/oxc-integration'

const getConfigName = createGetConfigNameFactory('bassist-skills')

export default defineEslintConfig(
  eslintPresets.node(),
  eslintPresets.imports(),
  eslintPresets.jsonc(),

  {
    name: getConfigName('ignore'),
    ignores: ['**/node_modules/**', '**/dist/**', '**/coverage/**'],
  },
)
