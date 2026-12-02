// Flat config for @amberelectric/eslint-plugin React and JSX a11y rules
const jsxA11yPlugin = require('eslint-plugin-jsx-a11y');
const { reactPlugin } = require('../lib/compat');
const reactRules = require('../rules/react');
const reactA11yRules = require('../rules/react-a11y');

/**
 * @type {import('eslint').Linter.Config}
 */
module.exports = {
  name: 'amber/react',
  languageOptions: {
    parserOptions: {
      ecmaFeatures: {
        jsx: true,
      },
    },
  },
  plugins: {
    react: reactPlugin,
    'jsx-a11y': jsxA11yPlugin,
  },
  rules: {
    ...reactRules.rules,
    ...reactA11yRules.rules,
  },
  settings: {
    'import/resolver': {
      node: {
        extensions: ['.js', '.jsx', '.json'],
      },
    },
    react: {
      pragma: 'React',
      version: 'detect',
    },
    propWrapperFunctions: [
      'forbidExtraProps', // forbidExtraProps() prop-types helper
      'exact', // https://www.npmjs.com/package/prop-types-exact
      'Object.freeze', // https://tc39.github.io/ecma262/#sec-object.freeze
    ],
  },
};
