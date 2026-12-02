const { fixupPluginRules } = require('@eslint/compat');
const eslintPluginImport = require('eslint-plugin-import');
const eslintPluginReact = require('eslint-plugin-react');

/*
 * ESLint 10 removed several deprecated `context` members (`getFilename()`,
 * `getSourceCode()`, `parserOptions`, ...) that some plugins still rely on.
 * `fixupPluginRules` restores them, and is harmless on ESLint 9.
 *
 * `@eslint/compat` caches the result per plugin object, so wrapping the same
 * plugin again returns the same object (avoiding "Cannot redefine plugin").
 *
 * Only plugins that actually break on ESLint 10 are wrapped:
 * - eslint-plugin-import <= 2.32 reads `context.parserOptions` and
 *   `sourceCode.getTokenOrCommentBefore()`
 * - eslint-plugin-react <= 7.37 calls `context.getFilename()` and
 *   `context.getSourceCode()`
 */
module.exports = {
  importPlugin: fixupPluginRules(eslintPluginImport),
  reactPlugin: fixupPluginRules(eslintPluginReact),
};
