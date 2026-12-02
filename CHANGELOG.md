### 2.0.0

- **Breaking:** renamed the package to `@amberelectric/eslint-plugin`
- **Breaking:** removed the `legacy` (eslintrc) export, which ESLint 10 no longer supports
- **Breaking:** Node.js `^22.13.0 || >= 24` is required (matching ESLint 10)
- Added ESLint 10 support while keeping ESLint 9 support: `eslint-plugin-react` and `eslint-plugin-import` are wrapped with `@eslint/compat`
- The base config now parses the latest ECMAScript syntax (`ecmaVersion: 'latest'`, previously 2018)
- Fixed: importing the `whitespace` config no longer downgrades the shared base config's rules to warnings
- Fixed: `globals` is now a runtime dependency (it was required at runtime but only listed as a dev dependency)
- `plugin.meta` now reports the real package name and version
- Added a test suite that runs every config against ESLint 9 and 10
- Rule settings are otherwise unchanged

### 1.0.0

- Initial release
- ESLint v9 flat config support
- Modernized package structure
- Updated all dependencies to latest versions
