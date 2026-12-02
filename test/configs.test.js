const { describe, it } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')

const pkg = require('../package.json')
const plugin = require('..')

const root = path.join(__dirname, '..')
const fixture = (name) => path.join(__dirname, 'fixtures', name)

// Both ESLint majors are installed side by side (`eslint-v9` is an npm alias).
const eslintVersions = ['eslint', 'eslint-v9'].map((id) => ({
  id,
  // eslint-disable-next-line global-require, import/no-dynamic-require
  Linter: require(id).Linter,
  // eslint-disable-next-line global-require, import/no-dynamic-require
  version: require(`${id}/package.json`).version,
}))

function lint(Linter, config, file) {
  const linter = new Linter({ cwd: root })
  return linter.verify(fs.readFileSync(file, 'utf8'), [config].flat(), {
    filename: file,
  })
}

const ruleIds = (messages) => new Set(messages.map((m) => m.ruleId))

describe('plugin', () => {
  it('reports its package name and version in meta', () => {
    assert.equal(plugin.meta.name, '@amberelectric/eslint-plugin')
    assert.equal(plugin.meta.version, pkg.version)
  })

  it('exposes the expected configs', () => {
    assert.deepEqual(Object.keys(plugin.configs), [
      'base',
      'react',
      'react-hooks',
      'recommended',
    ])
    assert.deepEqual(
      plugin.configs.recommended.map((c) => c.name),
      ['amber/base', 'amber/react', 'amber/react-hooks']
    )
  })
})

eslintVersions.forEach(({ id, Linter, version }) => {
  describe(`ESLint ${version} (${id})`, () => {
    Object.entries(plugin.configs).forEach(([name, config]) => {
      it(`lints modern JavaScript with "${name}" without crashing or parse errors`, () => {
        const messages = lint(Linter, config, fixture('base.js'))
        assert.deepEqual(
          messages.filter((m) => !m.ruleId),
          []
        )
        const ids = ruleIds(messages)
        assert.ok(ids.has('no-var'), 'expected no-var to be reported')
        assert.ok(
          ids.has('no-restricted-globals'),
          'expected no-restricted-globals to be reported'
        )
      })
    })

    ;['react', 'react-hooks', 'recommended'].forEach((name) => {
      it(`lints React code with "${name}" without crashing or parse errors`, () => {
        const messages = lint(Linter, plugin.configs[name], fixture('react.js'))
        assert.deepEqual(
          messages.filter((m) => !m.ruleId),
          []
        )
        const ids = ruleIds(messages)
        // jsx-filename-extension calls context.getFilename() and prop-types goes through React
        // version detection: both crash on ESLint 10 unless eslint-plugin-react is fixed up.
        ;[
          'react/jsx-filename-extension',
          'react/prop-types',
          'jsx-a11y/alt-text',
        ].forEach((rule) => {
          assert.ok(ids.has(rule), `expected ${rule} to be reported`)
        })
        if (name !== 'react') {
          assert.ok(
            ids.has('react-hooks/rules-of-hooks'),
            'expected react-hooks/rules-of-hooks'
          )
        }
      })
    })

    it('lints with the whitespace config', () => {
      // eslint-disable-next-line global-require
      const whitespace = require('../whitespace')
      const messages = lint(Linter, whitespace, fixture('base.js'))
      assert.deepEqual(
        messages.filter((m) => !m.ruleId),
        []
      )
      const noVar = messages.find((m) => m.ruleId === 'no-var')
      assert.equal(
        noVar.severity,
        1,
        'non-whitespace rules should be downgraded to warnings'
      )
    })
  })
})

describe('whitespace config', () => {
  it('does not mutate the shared base config', () => {
    const before = JSON.stringify(plugin.configs.base.rules)
    // eslint-disable-next-line global-require
    const whitespace = require('../whitespace')
    assert.equal(JSON.stringify(plugin.configs.base.rules), before)
    assert.equal(plugin.configs.base.rules['no-var'], 'error')
    assert.equal(whitespace.rules['no-var'], 'warn')
    assert.deepEqual(whitespace.rules.indent, plugin.configs.base.rules.indent)
  })
})
