// Lints this repository with its own base config.
const amber = require('./index');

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
];
