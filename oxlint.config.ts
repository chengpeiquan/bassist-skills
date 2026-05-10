import { defineOxlintConfig, oxlintPresets } from '@bassist/oxc-integration'

export default defineOxlintConfig(oxlintPresets.node(), {
  env: {
    node: true,
  },
  ignorePatterns: ['**/node_modules/**', '**/dist/**', '**/coverage/**'],
})
