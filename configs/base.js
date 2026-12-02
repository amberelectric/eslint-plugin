// Flat config for @amberelectric/eslint-plugin base (JavaScript/ES6+) rules
const globals = require('globals');
const { importPlugin } = require('../lib/compat');
const bestPractices = require('../rules/best-practices');
const errors = require('../rules/errors');
const node = require('../rules/node');
const style = require('../rules/style');
const variables = require('../rules/variables');
const es6 = require('../rules/es6');
const imports = require('../rules/imports');
const strict = require('../rules/strict');

/**
 * @type {import('eslint').Linter.Config}
 */
module.exports = {
  name: 'amber/base',
  languageOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    globals: {
      ...globals.node,
      ...globals.es2021,
    },
  },
  plugins: {
    import: importPlugin,
  },
  rules: {
    ...bestPractices.rules,
    ...errors.rules,
    ...node.rules,
    ...style.rules,
    ...variables.rules,
    ...es6.rules,
    ...imports.rules,
    ...strict.rules,
  },
  settings: {
    'import/resolver': {
      node: {
        extensions: ['.mjs', '.js', '.json'],
      },
    },
    'import/extensions': ['.js', '.mjs', '.jsx'],
    'import/core-modules': [],
    'import/ignore': [
      'node_modules',
      '\\.(coffee|scss|css|less|hbs|svg|json)$',
    ],
  },
};
