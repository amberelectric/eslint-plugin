// Lints this repository with its own base config.
const prettierConfig = require('eslint-config-prettier/flat')
const amber = require('./index')

module.exports = [
  {
    ignores: ['node_modules/**', 'test/fixtures/**'],
  },
  amber.configs.base,
  {
    name: 'repo/commonjs',
    files: ['**/*.js'],
    languageOptions: {
      sourceType: 'commonjs',
    },
  },
  {
    name: 'repo/tooling-config',
    files: ['eslint.config.js', '.prettierrc.js'],
    rules: {
      'import/no-extraneous-dependencies': ['error', { devDependencies: true }],
    },
  },
  // Formatting is owned by Prettier. `eslint-config-prettier` must remain last in the chain.
  prettierConfig,
]
