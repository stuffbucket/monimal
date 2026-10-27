import { readdirSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const sourceRoot = new URL('./', import.meta.url)
const storyRoot = new URL('../stories/', import.meta.url)
const sourceFiles = readdirSync(sourceRoot, {
  encoding: 'utf8',
  recursive: true,
})
const storyFiles = readdirSync(storyRoot, {
  encoding: 'utf8',
  recursive: true,
})

describe('source taxonomy', () => {
  it('keeps Storybook modules outside runtime source', () => {
    expect(sourceFiles.filter((file) => file.endsWith('.stories.tsx'))).toEqual([])
  })

  it('uses index modules only as barrels', () => {
    const indexFiles = sourceFiles.filter((file) => file.endsWith('index.ts'))

    expect(indexFiles.length).toBeGreaterThan(0)
    for (const file of indexFiles) {
      const statements = readFileSync(new URL(file, sourceRoot), 'utf8')
        .split('\n')
        .filter(Boolean)

      expect(
        statements.every((statement) => /^export \* from '.+'$/.test(statement)),
        `${file} must contain only barrel exports`,
      ).toBe(true)
    }
  })

  it('routes every @base-ui/react import through src/primitives/base-ui.ts', () => {
    const codeFiles = [
      ...sourceFiles
        .filter((file) => /\.(?:ts|tsx)$/.test(file))
        .map((file) => ({
          path: `src/${file}`,
          source: readFileSync(new URL(file, sourceRoot), 'utf8'),
        })),
      ...storyFiles
        .filter((file) => /\.(?:ts|tsx)$/.test(file))
        .map((file) => ({
          path: `stories/${file}`,
          source: readFileSync(new URL(file, storyRoot), 'utf8'),
        })),
    ]

    const directImports = codeFiles
      .filter(({ path, source }) =>
        path !== 'src/primitives/base-ui.ts'
        && !path.endsWith('.test.ts')
        && !path.endsWith('.test.tsx')
        && /from\s+['"]@base-ui\/react(?:\/[^'"]*)?['"]/.test(source))
      .map(({ path }) => path)

    expect(directImports).toEqual([])
  })

  it('keeps src/primitives independent of src/components and src/compositions', () => {
    const primitiveFiles = sourceFiles.filter(
      (file) => file.startsWith('primitives/') && /\.(?:ts|tsx)$/.test(file),
    )

    expect(primitiveFiles.length).toBeGreaterThan(0)
    const upwardImports = primitiveFiles.filter((file) => {
      const source = readFileSync(new URL(file, sourceRoot), 'utf8')
      return /from\s+['"](?:\.\.\/)+(?:components|compositions)(?:\/|$)/.test(source)
    })

    expect(upwardImports).toEqual([])
  })
})
