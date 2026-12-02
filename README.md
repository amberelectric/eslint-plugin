# @amberelectric/eslint-plugin

Amber Electric's shareable ESLint [flat configs](https://eslint.org/docs/latest/use/configure/configuration-files) for JavaScript and React projects.

Supports **ESLint 9 and ESLint 10+**.

## Installation

```bash
pnpm add -D @amberelectric/eslint-plugin eslint eslint-plugin-import eslint-plugin-react eslint-plugin-react-hooks eslint-plugin-jsx-a11y
```

The package is published to Amber's AWS CodeArtifact registry. See **Using AWS CodeArtifact Repositories** in Notion if you haven't set that up yet.

> [!NOTE]
> **ESLint 10 and peer dependency warnings.** At the time of writing, `eslint-plugin-import`, `eslint-plugin-react` and `eslint-plugin-jsx-a11y` haven't published releases that list ESLint 10 in their `peerDependencies`. This plugin patches them at runtime with [`@eslint/compat`](https://www.npmjs.com/package/@eslint/compat), so they work. Expect the following:
>
> - **pnpm** prints an "unmet peer" warning, which is safe to ignore.
> - **npm** may refuse to install (`ERESOLVE`). Add an override to your `package.json`:
>
>   ```json
>   "overrides": {
>     "eslint-plugin-import": { "eslint": "$eslint" },
>     "eslint-plugin-react": { "eslint": "$eslint" },
>     "eslint-plugin-jsx-a11y": { "eslint": "$eslint" }
>   }
>   ```

## Usage

Create an `eslint.config.js` (or `.mjs`) in your project root:

```javascript
// eslint.config.mjs
import amber from '@amberelectric/eslint-plugin';

export default [
  // For JavaScript/Node.js projects (base rules only)
  amber.configs.base,

  // OR for React projects (base + React + JSX a11y + React Hooks)
  ...amber.configs.recommended,

  // Your custom overrides
  {
    rules: {
      // ...
    },
  },
];
```

CommonJS works too:

```javascript
// eslint.config.js
const amber = require('@amberelectric/eslint-plugin');

module.exports = [...amber.configs.recommended];
```

### Available configs

| Config | Contents |
| --- | --- |
| `amber.configs.base` | Base JavaScript/ES2015+ rules, no React (a single config object) |
| `amber.configs.react` | Base + React + JSX a11y rules (array) |
| `amber.configs['react-hooks']` | Base + React + JSX a11y + React Hooks rules (array) |
| `amber.configs.recommended` | Alias for `react-hooks` (array) |

### Individual config imports

```javascript
import amberBase from '@amberelectric/eslint-plugin/base';
import amberHooks from '@amberelectric/eslint-plugin/hooks';

export default [amberBase, amberHooks];
```

### Whitespace-only config

For projects that only want whitespace/formatting rules to fail the build: every other rule in the base config is downgraded to a warning.

```javascript
import whitespace from '@amberelectric/eslint-plugin/whitespace';

export default [whitespace];
```

### Linting `.jsx` files

Flat config only lints `.js`, `.mjs` and `.cjs` files by default. If you use `.jsx` files, add them:

```javascript
export default [...amber.configs.recommended, { files: ['**/*.jsx'] }];
```

### Combining with other configs that register `react` or `import`

These configs register `eslint-plugin-react` and `eslint-plugin-import` under the `react` and `import` namespaces, wrapped with `fixupPluginRules()` from `@eslint/compat` (needed on ESLint 10). If you also use another shared config that registers the unwrapped plugin under the same name, ESLint reports `Cannot redefine plugin "react"`. Wrap that config with `fixupConfigRules()` from `@eslint/compat` so both refer to the same plugin object:

```javascript
import { fixupConfigRules } from '@eslint/compat';
import reactPlugin from 'eslint-plugin-react';

export default [
  ...amber.configs.recommended,
  ...fixupConfigRules(reactPlugin.configs.flat['jsx-runtime']),
];
```

You don't need to register the plugins yourself to override their rules. Add a `rules` block instead.

## Rule categories

### Base rules

- **Best practices**: error prevention and code quality
- **ES6**: modern JavaScript features
- **Imports**: module import/export management
- **Node.js**: Node.js specific rules
- **Strict mode**: strict mode enforcement
- **Style**: code formatting and consistency
- **Variables**: variable declaration and usage
- **Errors**: possible syntax and logic errors

### React rules

- **React**: React component best practices
- **JSX a11y**: accessibility rules for JSX
- **React Hooks**: Hooks best practices and lint rules

## Upgrading from 1.x

2.0.0 is published under a new name, `@amberelectric/eslint-plugin`. To upgrade:

1. Remove the 1.x package from your `devDependencies` and install `@amberelectric/eslint-plugin`.
2. Update the `require`/`import` paths in your `eslint.config.*` file.
3. If you imported `.../legacy`, remove it: ESLint 10 no longer supports eslintrc configs.

Rule settings are unchanged from 1.x, except that the base config now parses the latest ECMAScript syntax (previously ES2018).

## Development

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT. See [LICENSE.md](LICENSE.md).
