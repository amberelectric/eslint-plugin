# Contribution Guide

## Development

### Setup

This project uses [pnpm](https://pnpm.io) v11 (pinned via `packageManager` in `package.json`).

```bash
pnpm install
```

### Testing

```bash
pnpm test
```

This runs all three checks that CI runs:

| Script | What it does |
| --- | --- |
| `pnpm run formatting` | Checks formatting with [Prettier](https://prettier.io) (same rules as amber-mobile). Fix with `pnpm run formatting:fix`. |
| `pnpm run lint` | Lints the repository with its own base config (`eslint-config-prettier` turns off the rules that overlap with Prettier). Fix with `pnpm run lint:fix`. |
| `pnpm run test:unit` | Runs the `node:test` suite in `test/`, which lints the fixtures in `test/fixtures/` with every exported config on **both ESLint 10 and ESLint 9**. ESLint 9 is installed side by side as the `eslint-v9` npm alias. |

### Continuous integration

The [PR Status Checks workflow](.github/workflows/pr-status-checks.yml) runs formatting, lint and unit tests on every pull request. It installs dependencies from CodeArtifact through the shared [`codeartifact-login`](.github/actions/codeartifact-login/action.yml) action, which assumes the `oidc-amberelectric-codeartifact-read` role.

### Structure

```
eslint-plugin/
├── configs/          # Flat config exports
│   ├── base.js      # Base JavaScript/ES6 config
│   ├── react.js     # React rules config
│   └── react-hooks.js # React Hooks config
├── rules/           # Rule definitions
│   ├── best-practices.js
│   ├── errors.js
│   ├── es6.js
│   ├── imports.js
│   ├── node.js
│   ├── strict.js
│   ├── style.js
│   ├── variables.js
│   ├── react.js
│   ├── react-a11y.js
│   └── react-hooks.js
├── .github/
│   ├── actions/     # Shared composite actions (CodeArtifact login)
│   └── workflows/   # PR status checks + publish
├── lib/
│   └── compat.js    # ESLint 10 compatibility wrappers for older plugins
├── test/            # node:test suite + fixtures (runs on ESLint 9 and 10)
├── index.js         # Main entry point (plugin export)
├── base.js          # Convenience export for base config
├── hooks.js         # Convenience export for hooks config
└── whitespace.js    # Whitespace-only rules
```

### Making Changes

1. **Modifying Rules**: Edit files in the `rules/` directory
2. **Updating Configs**: Edit files in the `configs/` directory
3. **Testing**: Use `pnpm test` to test changes

### ESLint compatibility

ESLint 10 removed several deprecated rule `context` members (`context.getFilename()`, `context.getSourceCode()`, `context.parserOptions`, ...). `eslint-plugin-react` and `eslint-plugin-import` still use them, so `lib/compat.js` wraps both with `fixupPluginRules()` from `@eslint/compat`. `eslint-plugin-jsx-a11y` and `eslint-plugin-react-hooks` work on ESLint 10 as-is and are deliberately left unwrapped.

When those plugins publish ESLint 10 compatible releases, bump the peer/dev dependencies, drop the wrapper in `lib/compat.js`, and check that `pnpm test` still passes.

### Versioning

This project follows semantic versioning (SemVer):

- **Major**: Breaking changes to rule configurations
- **Minor**: New rules or non-breaking changes
- **Patch**: Bug fixes

### Publishing

The package is published to Amber's AWS CodeArtifact registry by the [Publish workflow](.github/workflows/publish.yml), which runs when a GitHub Release is published.

1. Bump the version in `package.json` (the GitHub Release creates the tag, so skip the git tag here):

   ```bash
   pnpm version [major|minor|patch] --no-git-tag-version
   ```

2. Open a PR with the bump and merge it to `main`.
3. [Draft a new GitHub Release](https://github.com/amberelectric/eslint-plugin/releases/new) from `main`, tagged with the new version (e.g. `v1.2.3`), and publish it.

> ℹ️ Publishing fails if that version already exists in CodeArtifact, so always bump `package.json` before cutting a release.

#### Publishing manually

If you need to publish from your machine, log in to CodeArtifact first (this writes a short-lived token to your `~/.npmrc`, which pnpm reads). This is documented in our **Using AWS CodeArtifact Repositories** document in Notion.

```bash
aws codeartifact login --tool npm \
  --domain amber --domain-owner 630888660911 \
  --repository npm --region ap-southeast-2
pnpm publish
```
