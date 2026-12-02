// Flat config for @amberelectric/eslint-plugin React Hooks rules
const reactHooksPlugin = require('eslint-plugin-react-hooks');
const reactHooksRules = require('../rules/react-hooks');

/**
 * @type {import('eslint').Linter.Config}
 */
module.exports = {
  name: 'amber/react-hooks',
  languageOptions: {
    parserOptions: {
      ecmaFeatures: {
        jsx: true,
      },
    },
  },
  plugins: {
    'react-hooks': reactHooksPlugin,
  },
  rules: {
    ...reactHooksRules.rules,
  },
};
