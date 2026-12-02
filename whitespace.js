// Flat config that keeps only whitespace/formatting rules as errors and
// downgrades every other error in the base config to a warning.

const whitespaceRules = require('./whitespaceRules');
const baseConfig = require('./configs/base');

const severities = ['off', 'warn', 'error'];

function getSeverity(ruleConfig) {
  if (Array.isArray(ruleConfig)) {
    return getSeverity(ruleConfig[0]);
  }
  if (typeof ruleConfig === 'number') {
    return severities[ruleConfig];
  }
  return ruleConfig;
}

function downgradeToWarning(ruleConfig) {
  if (Array.isArray(ruleConfig)) {
    return ['warn', ...ruleConfig.slice(1)];
  }
  return typeof ruleConfig === 'number' ? 1 : 'warn';
}

function onlyErrorOnRules(rulesToError, config) {
  // Build a fresh rules object so the shared base config is never mutated.
  const rules = Object.fromEntries(
    Object.entries(config.rules || {}).map(([ruleName, ruleConfig]) => [
      ruleName,
      !rulesToError.includes(ruleName) && getSeverity(ruleConfig) === 'error'
        ? downgradeToWarning(ruleConfig)
        : ruleConfig,
    ]),
  );

  return { ...config, name: 'amber/whitespace', rules };
}

module.exports = onlyErrorOnRules(whitespaceRules, baseConfig);
