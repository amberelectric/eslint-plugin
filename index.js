// @amberelectric/eslint-plugin: ESLint flat config entry point (ESLint 9 and 10+)
const { name, version } = require('./package.json');
const base = require('./configs/base');
const react = require('./configs/react');
const reactHooks = require('./configs/react-hooks');

/** @type {import('eslint').ESLint.Plugin} */
const plugin = {
  meta: {
    name,
    version,
  },
  configs: {
    // Base JavaScript/ES6+ config
    base,
    // React config (includes base)
    react: [base, react],
    // React with hooks
    'react-hooks': [base, react, reactHooks],
    // Full recommended config (alias for react-hooks)
    recommended: [base, react, reactHooks],
  },
};

module.exports = plugin;
